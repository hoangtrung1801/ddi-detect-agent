import { normName } from '../util/norm.ts';

export interface PrescribedDrug {
  /** Prescribed medication name as written on the prescription (including strength if part of the title, without dispensed count/unit, bracketed generic annotations, or substitution notes). */
  name: string;
  /** Normalized English generic active ingredient(s), e.g. ["bisoprolol"], ["acetylsalicylic acid", "clopidogrel"]. */
  active_ingredients: string[];
  /** Stated strength when present, e.g. "30mg" or "5mg". */
  strength?: string;
  /** Earlier medication name replaced by this entry when a substitution note (e.g. "thay Omeprazole") is present. */
  replaces?: string;
}

export interface RawPrescribedDrugInput {
  name: string;
  active_ingredients?: string[] | undefined;
  strength?: string | undefined;
  replaces?: string | undefined;
}

/** Fold Vietnamese diacritics to ASCII lowercase for resilient section/header matching (including noisy OCR). */
export function foldAscii(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

const STRENGTH_TOKEN_RE = /\b(\d+(?:[.,]\d+)?)\s*(mg|mcg|µg|ug|g|ml|iu|ui|%)(?:\s*\/\s*(\d*(?:[.,]\d+)?)\s*(mg|mcg|µg|ug|g|ml))?\b/i;
const STRENGTH_GLOBAL_RE = /\b\d+(?:[.,]\d+)?\s*(?:mg|mcg|µg|ug|g|ml|iu|ui|%)(?:\s*\/\s*\d*(?:[.,]\d+)?\s*(?:mg|mcg|µg|ug|g|ml))?\b/gi;

const DOSAGE_UNITS =
  'viên|vien|gói|goi|ống|ong|lọ|lo|chai|tuýp|tuyp|hộp|hop|vỉ|vi|miếng|mieng|liều|lieu|bút|but|giọt|giot|tablets?|tabs?|capsules?|caps?|sachets?|ampoules?|vials?';

const UNIT_FORM_QUALIFIERS = '(?:\\s+(?:nén|nen|nang|sủi|sui|bao\\s+phim|bao\\s+tan|mềm|mem|cứng|cung))?';

/** Compact a simple strength like "30 mg" -> "30mg" while keeping ratios readable. */
function formatStrength(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed || /^\[?unclear\]?$/i.test(trimmed)) return undefined;
  const m = STRENGTH_TOKEN_RE.exec(trimmed);
  if (!m) return undefined;
  const [, amount, unit, denomAmount, denomUnit] = m;
  const left = `${amount}${unit!.toLowerCase()}`;
  if (!denomUnit) return left;
  return `${left}/${denomAmount ?? ''}${denomUnit.toLowerCase()}`;
}

/** Base substance/brand key used to match a replaced drug against an earlier prescription row ("Omeprazole 20mg" -> "omeprazole"). */
export function cleanDrugBase(s: string): string {
  return normName(
    s
      .replace(/\([^)]*\)|\[[^\]]*\]/g, ' ')
      .replace(STRENGTH_GLOBAL_RE, ' ')
      .replace(new RegExp(`\\b(?:${DOSAGE_UNITS})\\b`, 'gi'), ' ')
      .replace(/[^\p{L}\p{N}\s-]/gu, ' '),
  );
}

const SPECIMEN_OR_NON_DRUG_BRACKET_RE =
  /^(?:mau|huyet\s*tuong|huyet\s*thanh|nuoc\s*tieu|phan|dom|dich\b|uong\b|tiem\b|boi\b|nho\b|xit\b|truoc\s*an|sau\s*an|\d+(?:\s*\/\s*\d+)?\s*(?:vien|goi|ong|ml|lan)\b|[a-z0-9]\d{2}(?:\.\d+)?$)/i;

const UNIT_ONLY_RE = /^(?:mg|mcg|µg|ug|g|kg|ml|l|dl|iu|ui|%|mmol|umol|meq|lan|ngay|gio|phut|vien|goi|ong)$/i;

/** Normalize a single active ingredient name (e.g. "Acid acetylsalicylic" -> "acetylsalicylic acid", strip embedded strengths). */
export function normalizeIngredientName(raw: string): string {
  let s = raw
    .normalize('NFKC')
    .replace(/^\[|\]$/g, '')
    .replace(STRENGTH_GLOBAL_RE, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!s || /^\[?unclear\]?$/i.test(s)) return '';
  // Vietnamese/French "Acid <substance>" or "Axit <substance>" -> English "<substance> acid"
  const acidMatch = /^(?:acid|axit)\s+([\p{L}][\p{L}\p{N}\s-]*)$/iu.exec(s);
  if (acidMatch) s = `${acidMatch[1]!.trim()} acid`;
  return s.toLowerCase().replace(/\s+/g, ' ').trim();
}

/**
 * Split combination active-ingredient strings such as "Acetylsalicylic acid+ clopidogrel"
 * or "Amoxicillin / Clavulanic acid" without breaking dose ratios ("400mg/5ml") or chemical commas ("sodium phosphate, monobasic").
 */
export function splitComboIngredients(raw: string): string[] {
  const trimmed = raw.trim();
  if (!trimmed || /^\[?unclear\]?$/i.test(trimmed)) return [];
  const plusParts = trimmed.split(/\s*\+\s*|\s*;\s*/);
  const parts: string[] = [];
  for (const chunk of plusParts) {
    if (chunk.includes('/')) {
      const slashParts = chunk.split(/\s*\/\s*/);
      const allDrugWords =
        slashParts.length > 1 &&
        slashParts.every((p) => {
          const cleaned = p.replace(STRENGTH_GLOBAL_RE, '').trim();
          return cleaned.length >= 3 && /[\p{L}]/u.test(cleaned) && !UNIT_ONLY_RE.test(foldAscii(cleaned));
        });
      if (allDrugWords) {
        parts.push(...slashParts);
        continue;
      }
    }
    parts.push(chunk);
  }
  const seen = new Set<string>();
  const out: string[] = [];
  for (const p of parts) {
    const norm = normalizeIngredientName(p);
    if (!norm || SPECIMEN_OR_NON_DRUG_BRACKET_RE.test(foldAscii(norm)) || seen.has(norm)) continue;
    seen.add(norm);
    out.push(norm);
  }
  return out;
}

// Parenthetical or trailing substitution note on a replacement medication line:
// e.g. "(Thay Omeprazole)", "(thay thế Omeprazole 20mg)", "(thay cho Omeprazole)", "- thay Omeprazole", "(replaces Omeprazole)"
const PAREN_REPLACE_RE =
  /\(\s*(?:thay\s+thế(?:\s+cho)?|thay\s+the(?:\s+cho)?|thay\s+cho|thay\s+thuốc|thay\s+thuoc|thay|replaces?|replacing|instead\s+of|in\s+place\s+of)\s*:?\s*([^()[\]]+?)\s*\)/i;

const TRAILING_REPLACE_RE =
  /(?:[-–—,;]\s*|\s+\()\b(?:thay\s+thế(?:\s+cho)?|thay\s+the(?:\s+cho)?|thay\s+cho|thay\s+thuốc|thay\s+thuoc|thay|replaces?|replacing|instead\s+of|in\s+place\s+of)\s*:?\s*([^()[\]\n,;]+?)\s*\)?\s*$/i;

// Directive substitution line: "Thay Omeprazole bằng Lansoprazole 30mg", "Đổi Omeprazole sang Lansoprazole 30mg"
const DIRECTIVE_REPLACE_RE =
  /^(?:[-•*+]\s*)?(?:thay\s+thế|thay\s+the|thay|đổi|doi)\s+(.+?)\s+(?:bằng|bang|sang|thành|thanh)\s+(.+)$/i;

// Discontinuation line: "Ngừng Omeprazole", "Bỏ thuốc Omeprazole", "Không dùng Omeprazole"
const CANCEL_DRUG_RE =
  /^(?:[-•*+]\s*)?(?:ngừng|ngung|ngưng|bỏ|bo|hủy|huy|không\s+dùng|khong\s+dung|stop|discontinue)\s+(?:thuốc\s+|thuoc\s+)?(.+)$/i;

function cleanReplacedTarget(raw: string): string {
  return raw
    .replace(/\s+/g, ' ')
    .replace(/[.;,]+$/, '')
    .trim();
}

/** Extract substitution note, bracketed ingredients, strength, and clean prescribed name from a single raw drug string. */
function cleanRawDrugFields(raw: RawPrescribedDrugInput): PrescribedDrug | null {
  let text = raw.name.normalize('NFKC').replace(/\s+/g, ' ').trim();
  if (!text || /^\[?unclear\]?$/i.test(text)) return null;

  let replaces = raw.replaces?.trim() ? cleanReplacedTarget(raw.replaces) : undefined;

  const parenMatch = PAREN_REPLACE_RE.exec(text);
  if (parenMatch) {
    replaces = replaces || cleanReplacedTarget(parenMatch[1]!);
    text = `${text.slice(0, parenMatch.index)} ${text.slice(parenMatch.index + parenMatch[0].length)}`.replace(/\s+/g, ' ').trim();
  } else {
    const trailingMatch = TRAILING_REPLACE_RE.exec(text);
    if (trailingMatch) {
      replaces = replaces || cleanReplacedTarget(trailingMatch[1]!);
      text = text.slice(0, trailingMatch.index).trim();
    }
  }

  // Strip leading bullets or row numbers ("1 ", "2. ", "(1) ", "- ", "1 | ")
  text = text
    .replace(/^\s*(?:[-•*+]\s*|\(\d{1,2}\)\s*|\d{1,2}\s*[.|]\s*|\d{1,2}\s+(?=[\p{L}]))/u, '')
    .trim();

  // Extract bracketed active ingredients: "Duoridin [Acetylsalicylic acid+ clopidogrel]"
  const bracketIngredients: string[] = [];
  text = text.replace(/\[([^\]]+)\]/g, (full, inner: string) => {
    const folded = foldAscii(inner);
    if (SPECIMEN_OR_NON_DRUG_BRACKET_RE.test(folded)) return ' ';
    const parsed = splitComboIngredients(inner);
    if (parsed.length) {
      bracketIngredients.push(...parsed);
      return ' ';
    }
    return full;
  });

  // If pipe-separated table columns remain ("Omeprazole 20mg | 14 | Viên"), keep the drug title column.
  if (text.includes('|')) {
    const cols = text
      .split('|')
      .map((c) => c.trim())
      .filter(Boolean);
    const drugCol = cols.find((c) => /[\p{L}]{2,}/u.test(c) && !new RegExp(`^(?:${DOSAGE_UNITS})$`, 'i').test(c));
    text = drugCol ?? cols[0] ?? '';
  }

  // Strip dispensed quantity + dosage unit tails:
  // - "x 7 viên", "× 10 gói", "* 14 viên"
  // - "14 Viên", "10 Gói"
  // - "Viên 15", "Viên nén 30"
  text = text
    .replace(new RegExp(`\\s+[x×*]\\s*\\d+\\s*(?:${DOSAGE_UNITS})${UNIT_FORM_QUALIFIERS}\\b.*$`, 'iu'), '')
    .replace(new RegExp(`\\s+\\|\\s*\\d+\\s*(?:${DOSAGE_UNITS})?.*$`, 'iu'), '')
    .replace(new RegExp(`\\s+\\d+\\s+(?:${DOSAGE_UNITS})${UNIT_FORM_QUALIFIERS}\\s*$`, 'iu'), '')
    .replace(new RegExp(`\\s+(?:${DOSAGE_UNITS})${UNIT_FORM_QUALIFIERS}\\s+\\d+\\s*$`, 'iu'), '')
    .replace(/\s+/g, ' ')
    .replace(/^[-–—,:;.|]+|[-–—,:;.|]+$/g, '')
    .trim();

  if (!text || text.length < 2 || !/[\p{L}]/u.test(text)) return null;

  // Merge active ingredients from bracket notation and explicit active_ingredients array.
  const mergedIngredients: string[] = [];
  const seenIng = new Set<string>();
  for (const src of [...bracketIngredients, ...(raw.active_ingredients ?? [])]) {
    for (const ing of splitComboIngredients(src)) {
      if (!seenIng.has(ing)) {
        seenIng.add(ing);
        mergedIngredients.push(ing);
      }
    }
  }

  const inlineStrength = formatStrength(text);
  const statedStrength = inlineStrength ?? (raw.strength ? formatStrength(raw.strength) : undefined);

  // Preserve strength in the prescribed item title when one was explicitly stated for a non-numbered drug name
  // (e.g. VLM split { name: "Lansoprazole", strength: "30 mg" } -> "Lansoprazole 30mg"), without appending to
  // numbered brands like "Vaslor-40".
  if (!inlineStrength && statedStrength && !/\d/.test(text) && mergedIngredients.length <= 1) {
    const baseNorm = cleanDrugBase(text);
    const ingNorm = mergedIngredients[0] ? cleanDrugBase(mergedIngredients[0]) : baseNorm;
    if (baseNorm && baseNorm === ingNorm) {
      text = `${text} ${statedStrength}`;
    }
  }

  // If no active_ingredients were explicitly given and the drug title includes a standard pharmaceutical strength
  // on a single-word generic title (e.g. "Lansoprazole 30mg", "Omeprazole 20mg"), populate the base generic candidate
  // only when bracketed/explicit ingredients are absent? Keep active_ingredients accurate: only keep explicit/bracketed
  // or VLM-supplied active ingredients unless none were provided on a clear "<Substance> <strength>" generic line.
  return {
    name: text,
    active_ingredients: mergedIngredients,
    ...(statedStrength ? { strength: statedStrength } : {}),
    ...(replaces ? { replaces } : {}),
  };
}

/** True when `drug` is the medication referred to by a substitution target such as "Omeprazole" or "Omeprazole 20mg". */
export function matchesDrugTarget(drug: PrescribedDrug, targetRaw: string): boolean {
  const targetNorm = normName(targetRaw);
  const targetBase = cleanDrugBase(targetRaw);
  if (!targetBase && !targetNorm) return false;

  const nameNorm = normName(drug.name);
  const nameBase = cleanDrugBase(drug.name);
  if (targetNorm && nameNorm === targetNorm) return true;
  if (targetBase && nameBase === targetBase) return true;
  if (targetBase && targetBase.length >= 4 && nameBase.split(/\s+/)[0] === targetBase) return true;

  if (drug.active_ingredients.length === 1) {
    const ingBase = cleanDrugBase(drug.active_ingredients[0]!);
    if (targetBase && ingBase === targetBase) return true;
  }
  return false;
}

/**
 * Normalize a list of extracted prescription medications:
 * - cleans drug titles (strips quantities, units, bracketed generics, inline substitution notes),
 * - splits "+" combination active ingredients into individual normalized substances,
 * - resolves handwritten/printed substitutions ("thay", "thay thế", `replaces`) by removing the replaced medication,
 * - deduplicates entries while preserving prescription order.
 */
export function normalizePrescribedDrugs(
  items: RawPrescribedDrugInput[],
  reasoningSteps: string[] = [],
  cancelledTargets: string[] = [],
): PrescribedDrug[] {
  const cleaned = items.map(cleanRawDrugFields).filter((d): d is PrescribedDrug => d !== null);

  // Safety net: if reasoning_steps explicitly quotes a substitution note like "(thay X)" or "in place of X"
  // while the model left both X and the replacement drug in `items` without setting `replaces`, attach `replaces`.
  if (reasoningSteps.length > 0 && cleaned.length > 1) {
    for (const step of reasoningSteps) {
      const m =
        PAREN_REPLACE_RE.exec(step) ??
        /\b(?:replaces|replacing|in\s+place\s+of|instead\s+of)\s+[“"']?([A-Za-z][\w\s-]{2,30})[”"',.;)]/i.exec(step);
      if (!m) continue;
      const target = cleanReplacedTarget(m[1]!);
      if (!target || !cleaned.some((d) => matchesDrugTarget(d, target))) continue;
      const replacer = cleaned.find(
        (d) => !matchesDrugTarget(d, target) && !d.replaces && step.toLowerCase().includes(cleanDrugBase(d.name).toLowerCase()),
      );
      if (replacer) replacer.replaces = target;
    }
  }

  const active: PrescribedDrug[] = [];
  const replacedOrCancelled = [...cancelledTargets];

  for (const item of cleaned) {
    if (item.replaces) {
      replacedOrCancelled.push(item.replaces);
      const idx = active.findIndex((existing) => matchesDrugTarget(existing, item.replaces!));
      if (idx !== -1) {
        active[idx] = item;
        // Remove any additional duplicates of the replaced medication
        for (let k = active.length - 1; k >= 0; k--) {
          if (k !== idx && matchesDrugTarget(active[k]!, item.replaces!)) active.splice(k, 1);
        }
        continue;
      }
    }
    if (replacedOrCancelled.some((t) => matchesDrugTarget(item, t))) {
      continue;
    }
    active.push(item);
  }

  // Final pass ensuring no cancelled drug survived and deduplicating by normalized drug name.
  const seen = new Set<string>();
  const out: PrescribedDrug[] = [];
  for (const d of active) {
    if (cancelledTargets.some((t) => matchesDrugTarget(d, t))) continue;
    const key = normName(d.name);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(d);
  }
  return out;
}

// ---- Section & Line Parsers for OCR / Text-Only Prescriptions & Clinical Summaries ----

const RX_SECTION_HEADER_RE =
  /^(?:[ivxlcdm]+\s*[.)]\s*|\d+\s*[.)]\s*)?(?:don\s+thuoc|toa\s+thuoc|thuoc\s+dieu\s+tri|chi\s+dinh\s+thuoc|don\s+thuoc\s+dieu\s+tri|prescriptions?|medications?)\b/i;

const RX_TABLE_HEADER_RE = /\bten\s+thuoc\b.*\b(?:so\s+luong|don\s+vi|ham\s+luong)\b/i;

const RX_NOTES_HEADER_RE = /^(?:ghi\s+chu|loi\s+dan(?:\s+cua\s+bac\s+si)?)\s*:?\s*$/i;

const NON_RX_SECTION_HEADER_RE =
  /^(?:(?:[ivxlcdm]+\s*[.)]\s*|\d+\s*[.)]\s+)(?:ket\s+qua|xet\s+nghiem|can\s+lam\s+sang|ket\s+luan|chan\s+doan\s+hinh\s+anh|tham\s+do|tien\s+su|kham\s+benh|sinh\s+hoa|huyet\s+hoc)|(?:ket\s+qua\s+kham|ket\s+qua\s+can\s+lam\s+sang|ket\s+qua\s+xet\s+nghiem|ket\s+luan|xet\s+nghiem\s*:?$|sinh\s+hoa\s+mau|chan\s+doan\s+hinh\s+anh)\b)/i;

const METADATA_OR_LAB_LINE_RE =
  /^(?:cuc\s+hau\s+can|benh\s+vien|khoa\s+|phong\s+kham|phong\s+so|phieu\s+tom\s+tat|ho\s+(?:va\s+)?ten\b|ngay\s+sinh\b|nam\s+sinh\b|tuoi\s*:|gioi\s*(?:tinh)?\s*:|dia\s+chi\b|doi\s+tuong\b|so\s+the\b|bhyt\b|ma\s+bn\b|so\s+hs\b|noi\s+cong\s+tac\b|chan\s+doan\b|benh\s+kem\s+theo\b|tien\s+su\b|ban\s+than\s*:|gia\s+dinh\s*:|qua\s+trinh\s+benh|ket\s+qua\s+xet\s+nghiem|\+?\s*dien\s+tim\b|nhip\s+tim\b|huyet\s+ap\b|nhiet\s+do\b|nhip\s+tho\b|chieu\s+cao\b|can\s+nang\b|bac\s+si\b|bs\s*[:.]|bs\s+ck|[-•*]?\s*sdt\b|dien\s+thoai\b|tai\s+kham\b|stt\b.*\bten\s+(?:thuoc|xet\s+nghiem)\b|\*?\s*sinh\s+hoa\s+mau\b)/i;

const LAB_ASSAY_CONTENT_RE =
  /\b(?:dinh\s+luong|tong\s+phan\s+tich|mmol\s*\/\s*l|umol\s*\/\s*l|g\s*\/\s*l|u\s*\/\s*l|chi\s+so\s+bt)\b|\[(?:mau|huyet\s*tuong|huyet\s*thanh|nuoc\s*tieu)\]/i;

const USAGE_INSTRUCTION_LINE_RE =
  /^(?:[-•*+]\s*)?(?:uong\b|ngay\s+uong\b|sang\s+\d|chieu\s+\d|trua\s+\d|toi\s+\d|tiem\b|truyen\b|boi\b|thoa\b|nho\s+\d|xit\b|ngam\b|hit\b|dat\s+\d|pha\s+\d|dung\s+\d|moi\s+lan\b|truoc\s+an\b|sau\s+an\b)/i;

const DOSING_FORMULA_RE =
  /\b\d+(?:\s*\/\s*\d+)?\s*(?:vien|goi|ong|ml|giot|lieu|muong)\s*\/\s*(?:lan|ngay)\b|\b\d+\s*lan\s*\/\s*ngay\b|\[\s*(?:uong\b|tiem\b|boi\b|\d+(?:\s*\/\s*\d+)?\s*(?:vien|goi|ong)\s*\/\s*ngay)/i;

const DATE_LOCATION_LINE_RE = /\bngay\s+\d{1,2}\s+thang\s+\d{1,2}\s+nam\s+\d{4}\b/i;

const ICD_CODE_LINE_RE = /^\[[a-z0-9]\d{2}(?:\.\d+)?\]/i;

function isNonDrugLine(rawLine: string, folded: string): boolean {
  if (!folded || folded.length < 2) return true;
  if (RX_SECTION_HEADER_RE.test(folded) || RX_TABLE_HEADER_RE.test(folded) || RX_NOTES_HEADER_RE.test(folded)) return true;
  if (METADATA_OR_LAB_LINE_RE.test(folded)) return true;
  if (LAB_ASSAY_CONTENT_RE.test(folded)) return true;
  if (USAGE_INSTRUCTION_LINE_RE.test(folded)) return true;
  if (DOSING_FORMULA_RE.test(folded)) return true;
  if (DATE_LOCATION_LINE_RE.test(folded)) return true;
  if (ICD_CODE_LINE_RE.test(rawLine.trim())) return true;
  return false;
}

/**
 * Parse a Vietnamese/English prescription or multi-section clinical summary text into active prescribed medications.
 * - Isolates the `ĐƠN THUỐC` / prescription table & notes section when clinical summary sections exist,
 * - Excludes lab assays (`IV. KẾT QUẢ CẬN LÂM SÀNG`, `[Máu]`, `mmol/l`), vital signs, diagnoses, and usage sub-lines,
 * - Preserves `Brand [Generic]` and `Brand [Ingredient A + Ingredient B]` combinations,
 * - Applies `thay` / `thay thế` substitutions so replaced drugs do not remain in the active list.
 */
export function parsePrescriptionText(text: string): PrescribedDrug[] {
  const rawLines = text
    .normalize('NFKC')
    .split(/\r?\n/)
    .map((l) => l.replace(/^\s*\||\|\s*$/g, '').trim())
    .filter(Boolean);

  const hasExplicitRxSection = rawLines.some((l) => {
    const f = foldAscii(l);
    return RX_SECTION_HEADER_RE.test(f) || RX_TABLE_HEADER_RE.test(f);
  });

  const candidateLines: string[] = [];
  let inRx = !hasExplicitRxSection;

  for (const line of rawLines) {
    const folded = foldAscii(line);
    if (RX_SECTION_HEADER_RE.test(folded) || RX_TABLE_HEADER_RE.test(folded)) {
      inRx = true;
      continue;
    }
    if (NON_RX_SECTION_HEADER_RE.test(folded)) {
      if (hasExplicitRxSection) inRx = false;
      continue;
    }
    if (!inRx) continue;
    if (RX_NOTES_HEADER_RE.test(folded)) continue;
    candidateLines.push(line);
  }

  const rawDrugs: RawPrescribedDrugInput[] = [];
  const cancelledTargets: string[] = [];

  for (const line of candidateLines) {
    const folded = foldAscii(line);

    // Check directive replacement ("Thay Omeprazole bằng Lansoprazole 30mg") before generic skip filters.
    const directive = DIRECTIVE_REPLACE_RE.exec(line);
    if (directive) {
      rawDrugs.push({
        name: directive[2]!.trim(),
        replaces: cleanReplacedTarget(directive[1]!),
      });
      continue;
    }

    // Check discontinuation ("Ngừng Omeprazole", "Bỏ Omeprazole")
    const cancel = CANCEL_DRUG_RE.exec(line);
    if (cancel) {
      cancelledTargets.push(cleanReplacedTarget(cancel[1]!));
      continue;
    }

    if (isNonDrugLine(line, folded)) continue;

    rawDrugs.push({ name: line });
  }

  return normalizePrescribedDrugs(rawDrugs, [], cancelledTargets);
}
