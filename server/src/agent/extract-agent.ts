import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';
import type { AgentTool } from '@earendil-works/pi-agent-core';
import { Type, type Static } from 'typebox';
import { cleanName } from '../domain/resolver.ts';
import type { Llm } from '../llm/models.ts';
import { assertVisionModel } from '../llm/models.ts';
import type { WebSearchFn } from '../llm/web-search.ts';
import { normName } from '../util/norm.ts';
import { EXTRACT_INSTRUCTIONS } from './prompts.ts';
import { runAgent, type ThinkingLevel } from './run.ts';
import { makeWebSearchTool } from './tools/web-search.ts';

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

export interface PrescribedDrug {
  name: string;
  active_ingredients: string[];
  strength?: string;
  replaces?: string;
}

// reasoning_steps comes first so the model writes its evidence before the conclusions.
const IngredientsParams = Type.Object({
  product_name: Type.Optional(
    Type.String({ description: 'The product (drug or supplement) as named on the packaging, brand and variant, e.g. "GH Creation EX+"' }),
  ),
  reasoning_steps: Type.Optional(
    Type.Array(Type.String(), { description: 'Step-by-step evidence from the image for each ingredient kept or discarded' }),
  ),
  active_ingredients: Type.Array(
    Type.Object({
      name: Type.String({ description: 'Ingredient (active, nutrient, amino acid, mineral, extract...), English generic name' }),
      strength: Type.Optional(Type.String({ description: 'Strength, e.g. 500 mg, or [unclear]' })),
    }),
    { description: 'Every ingredient of the product, in label order' },
  ),
});
type Ingredients = Static<typeof IngredientsParams>;

const PrescriptionParams = Type.Object({
  reasoning_steps: Type.Optional(
    Type.Array(Type.String(), {
      description:
        'Step-by-step evidence: which section is the prescription, which non-prescription sections/labs/usage lines were ignored, and any handwritten substitution notes resolved.',
    }),
  ),
  drugs: Type.Array(
    Type.Object({
      name: Type.String({
        description:
          'Prescribed medication title as written on the prescription (keep title strength if printed, strip row numbers, dispensed counts/units, bracketed generics, and substitution notes).',
      }),
      active_ingredients: Type.Optional(
        Type.Array(
          Type.String({
            description: 'Lowercase English generic active ingredient; split "+" combinations into separate entries.',
          }),
        ),
      ),
      strength: Type.Optional(Type.String({ description: 'Stated medication strength when printed, e.g. "30mg" or "5mg".' })),
      replaces: Type.Optional(
        Type.String({
          description: 'Earlier listed medication name replaced by this entry when a substitution note (e.g. "thay ...") is present.',
        }),
      ),
    }),
    { description: 'Active prescribed medications in prescription order after applying any substitutions or cancellations.' },
  ),
});
type PrescriptionSubmission = Static<typeof PrescriptionParams>;

function makeSubmitTool(onSubmit: (i: Ingredients) => void): AgentTool<typeof IngredientsParams, Ingredients> {
  return {
    name: 'submit_ingredients',
    label: 'Submit ingredients',
    description:
      'For a single-product packaging or supplement label: submit the product name and ALL its ingredients, from the label and any web search (empty list if none can be identified).',
    parameters: IngredientsParams,
    execute: async (_id, params) => {
      onSubmit(params);
      return { content: [{ type: 'text', text: 'Ingredients accepted.' }], details: params, terminate: true };
    },
  };
}

function makeSubmitPrescriptionTool(
  onSubmit: (rx: PrescriptionSubmission) => void,
): AgentTool<typeof PrescriptionParams, PrescriptionSubmission> {
  return {
    name: 'submit_prescription',
    label: 'Submit prescription medications',
    description:
      'For a prescription, clinical summary (e.g. Phiếu tóm tắt khám bệnh), or multi-drug medication list: submit only the active prescribed medications after filtering non-prescription sections/usage lines and resolving substitutions.',
    parameters: PrescriptionParams,
    execute: async (_id, params) => {
      onSubmit(params);
      return { content: [{ type: 'text', text: 'Prescription medications accepted.' }], details: params, terminate: true };
    },
  };
}

function normalizeSubmittedDrugs(raw: PrescriptionSubmission['drugs']): PrescribedDrug[] {
  const active: PrescribedDrug[] = [];
  const replaced = new Set<string>();
  for (const item of raw) {
    const name = item.name.replace(/\s*\[[^\]]*\]\s*/g, ' ').replace(/\s+/g, ' ').trim();
    if (!name || /^\[?unclear\]?$/i.test(name)) continue;
    const active_ingredients = [
      ...new Set(
        (item.active_ingredients ?? [])
          .flatMap((s) => s.split(/\s*\+\s*/))
          .map((s) => s.trim().toLowerCase())
          .filter((s) => s.length > 0 && !/^\[?unclear\]?$/i.test(s)),
      ),
    ];
    const strength = item.strength?.trim() && !/^\[?unclear\]?$/i.test(item.strength.trim()) ? item.strength.trim() : undefined;
    const replaces = item.replaces?.trim() || undefined;
    const entry: PrescribedDrug = {
      name,
      active_ingredients,
      ...(strength ? { strength } : {}),
      ...(replaces ? { replaces } : {}),
    };
    if (replaces) {
      const target = cleanName(replaces);
      if (target) {
        replaced.add(target);
        const idx = active.findIndex(
          (d) => cleanName(d.name) === target || (d.active_ingredients.length === 1 && cleanName(d.active_ingredients[0]!) === target),
        );
        if (idx !== -1) {
          active[idx] = entry;
          continue;
        }
      }
    }
    if (replaced.has(cleanName(name))) continue;
    active.push(entry);
  }
  const seen = new Set<string>();
  return active.filter((d) => {
    const k = normName(d.name);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

export class ImageError extends Error {
  readonly status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

export interface ImageData {
  data: string; // base64
  mimeType: string;
}

/** Accepts a data URL or an http(s) URL. Blocks private addresses and redirects (SSRF), caps size, checks the type. */
export async function loadImageFromUrl(url: string, fetchFn: typeof fetch = fetch): Promise<ImageData> {
  const m = /^data:([^;,]+);base64,(.*)$/s.exec(url);
  if (m) {
    const mimeType = m[1]!.toLowerCase();
    if (!ALLOWED_IMAGE_TYPES.includes(mimeType)) throw new ImageError(`Unsupported image type ${mimeType}`);
    const data = m[2]!.replace(/\s+/g, '');
    if (Math.floor((data.length * 3) / 4) > MAX_IMAGE_BYTES) throw new ImageError('Image too large (max 8 MB)', 413);
    return { data, mimeType };
  }
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    throw new ImageError('image_url must be an http(s) URL or a base64 data URL');
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new ImageError('image_url must be an http(s) URL or a base64 data URL');
  await assertPublicHost(u.hostname);
  const res = await fetchFn(u, { redirect: 'manual', signal: AbortSignal.timeout(10_000) });
  if (res.status >= 300 && res.status < 400) throw new ImageError('Redirects are not followed for image_url');
  if (!res.ok) throw new ImageError(`Could not fetch image (HTTP ${res.status})`);
  const mimeType = (res.headers.get('content-type') ?? '').split(';')[0]!.trim().toLowerCase();
  if (!ALLOWED_IMAGE_TYPES.includes(mimeType)) throw new ImageError(`Unsupported image type ${mimeType || 'unknown'}`);
  const len = Number(res.headers.get('content-length') ?? 0);
  if (len > MAX_IMAGE_BYTES) throw new ImageError('Image too large (max 8 MB)', 413);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.byteLength > MAX_IMAGE_BYTES) throw new ImageError('Image too large (max 8 MB)', 413);
  return { data: buf.toString('base64'), mimeType };
}

export function imageFromBytes(bytes: Uint8Array, mimeType: string): ImageData {
  const t = mimeType.toLowerCase();
  if (!ALLOWED_IMAGE_TYPES.includes(t)) throw new ImageError(`Unsupported image type ${mimeType || 'unknown'}`);
  if (bytes.byteLength > MAX_IMAGE_BYTES) throw new ImageError('Image too large (max 8 MB)', 413);
  if (bytes.byteLength === 0) throw new ImageError('Empty file');
  return { data: Buffer.from(bytes).toString('base64'), mimeType: t };
}

function isPrivateIp(ip: string): boolean {
  if (ip.includes(':')) {
    const l = ip.toLowerCase();
    return l === '::1' || l === '::' || l.startsWith('fc') || l.startsWith('fd') || l.startsWith('fe80') || l.startsWith('::ffff:');
  }
  const p = ip.split('.').map(Number);
  const [a, b] = [p[0]!, p[1]!];
  return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127);
}

async function assertPublicHost(host: string): Promise<void> {
  const h = host.replace(/^\[|\]$/g, '');
  const addrs = isIP(h) ? [h] : (await lookup(h, { all: true }).catch(() => [])).map((a) => a.address);
  if (addrs.length === 0) throw new ImageError('Could not resolve image host');
  if (addrs.some(isPrivateIp)) throw new ImageError('image_url must point to a public host');
}

/** A page the model found while searching, kept so the extracted ingredients can be traced back to it. */
export interface Evidence {
  url: string;
  title: string;
  query: string;
}

export interface ExtractResult {
  kind: 'packaging' | 'prescription';
  /** The packaged product as printed on the label, when readable (null for prescriptions). */
  product: string | null;
  names: string[];
  ingredients: Ingredients['active_ingredients'];
  /** Structured prescribed medications when kind === 'prescription'. */
  drugs: PrescribedDrug[];
  reasoning: string[];
  evidences: Evidence[];
}

export interface ExtractAgentDeps {
  llm: Llm;
  model: string;
  /** Lets the model look up the full composition when the label does not show it. */
  webSearch?: WebSearchFn;
  reasoningEffort?: ThinkingLevel;
  maxTurns?: number;
  timeoutMs?: number;
}

const EXTRACT_USER_PROMPT =
  'Inspect this input. If it is a prescription, clinical summary, or medication list, extract only the active prescribed medications via submit_prescription. If it is a single product package or supplement label, extract every ingredient via submit_ingredients.';

export function createExtractAgent(deps: ExtractAgentDeps) {
  const model = deps.llm.getModel(deps.model);
  assertVisionModel(model);
  const timeoutMs = deps.timeoutMs ?? 90_000;

  async function runExtraction(
    prompt: string,
    images?: [{ type: 'image'; data: string; mimeType: string }],
    signal?: AbortSignal,
  ): Promise<ExtractResult> {
    let submitted: Ingredients | undefined;
    let submittedRx: PrescriptionSubmission | undefined;
    // Every source returned by a search in this run, first query wins per URL.
    const found = new Map<string, Evidence>();
    const webSearch: WebSearchFn | undefined = deps.webSearch
      ? async (query, sig) => {
          const r = await deps.webSearch!(query, sig);
          for (const src of r.sources) if (!found.has(src.url)) found.set(src.url, { url: src.url, title: src.title, query });
          return r;
        }
      : undefined;
    const out = await runAgent(
      {
        llm: deps.llm,
        modelId: deps.model,
        systemPrompt: EXTRACT_INSTRUCTIONS,
        tools: [
          ...(webSearch ? [makeWebSearchTool(webSearch)] : []),
          makeSubmitPrescriptionTool((rx) => (submittedRx = rx)),
          makeSubmitTool((i) => (submitted = i)),
        ],
        thinking: deps.reasoningEffort ?? 'off',
        maxTurns: deps.maxTurns ?? 6,
        timeoutMs,
        ...(signal ? { signal } : {}),
      },
      prompt,
      images,
    );
    if (submittedRx) {
      const drugs = normalizeSubmittedDrugs(submittedRx.drugs);
      const seenIng = new Set<string>();
      const ingredients: Ingredients['active_ingredients'] = [];
      for (const d of drugs) {
        for (const ing of d.active_ingredients) {
          if (!seenIng.has(ing)) {
            seenIng.add(ing);
            ingredients.push({
              name: ing,
              ...(d.active_ingredients.length === 1 && d.strength ? { strength: d.strength } : {}),
            });
          }
        }
      }
      return {
        kind: 'prescription',
        product: null,
        names: drugs.map((d) => d.name),
        ingredients,
        drugs,
        reasoning: submittedRx.reasoning_steps ?? [],
        evidences: [...found.values()],
      };
    }
    if (!submitted) {
      if (out.stop === 'error') throw new Error(out.errorMessage ?? 'LLM call error');
      if (out.stop === 'timeout') throw new Error(`Extraction did not finish within ${timeoutMs} ms`);
      if (out.stop === 'aborted') throw new Error('Extraction aborted');
      throw new Error('Model did not return ingredients');
    }
    const seen = new Set<string>();
    const names: string[] = [];
    const ingredients: Ingredients['active_ingredients'] = [];
    for (const i of submitted.active_ingredients) {
      const n = i.name.trim();
      if (n && !/^\[?unclear\]?$/i.test(n) && !seen.has(n.toLowerCase())) {
        seen.add(n.toLowerCase());
        names.push(n);
        ingredients.push({ ...i, name: n });
      }
    }
    return {
      kind: 'packaging',
      product: submitted.product_name?.trim() || null,
      names,
      ingredients,
      drugs: [],
      reasoning: submitted.reasoning_steps ?? [],
      evidences: [...found.values()],
    };
  }

  return {
    /** Looks at the image (prescription or product packaging), optionally searches the web, then submits. */
    extract(image: ImageData, signal?: AbortSignal): Promise<ExtractResult> {
      return runExtraction(EXTRACT_USER_PROMPT, [{ type: 'image', data: image.data, mimeType: image.mimeType }], signal);
    },
    /** Runs the same LLM extraction agent on prescription or label text (e.g. redacted text fixtures). */
    extractText(text: string, signal?: AbortSignal): Promise<ExtractResult> {
      return runExtraction(`${EXTRACT_USER_PROMPT}\n\n<document>\n${text}\n</document>`, undefined, signal);
    },
  };
}

export type ExtractAgent = ReturnType<typeof createExtractAgent>;
