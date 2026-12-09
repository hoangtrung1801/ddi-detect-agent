import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createExtractAgent } from '../../src/agent/extract-agent.ts';
import { call } from '../helpers/agent-env.ts';
import { makeFauxLlm } from '../helpers/faux-llm.ts';

const fixture = (name: string) => readFileSync(new URL(`../fixtures/prescriptions/${name}`, import.meta.url), 'utf8');

describe('extract-agent (LLM prescription & packaging extraction)', () => {
  it('Case 1: resolves handwritten "thay Omeprazole" substitution so replaced drug never remains', async () => {
    const faux = makeFauxLlm();
    const agent = createExtractAgent({ llm: faux.llm, model: 'faux-1' });
    const text = fixture('quan-y-17-rx-handwritten-substitution.txt');

    let seenPrompt = '';
    faux.setResponses([
      (ctx: any) => {
        const user = ctx.messages.find((m: any) => m.role === 'user');
        seenPrompt = typeof user.content === 'string' ? user.content : user.content.map((p: any) => p.text ?? '').join('');
        return call('submit_prescription', {
          reasoning_steps: ['Printed table lists Omeprazole 20mg and Phosphalugel; handwritten note replaces Omeprazole with Lansoprazole 30mg.'],
          drugs: [
            { name: 'Omeprazole 20mg', active_ingredients: ['omeprazole'], strength: '20mg' },
            { name: 'Phosphalugel', active_ingredients: [] },
            { name: 'Lansoprazole 30mg', active_ingredients: ['Lansoprazole'], strength: '30mg', replaces: 'Omeprazole' },
          ],
        });
      },
    ]);

    const out = await agent.extractText(text);
    expect(seenPrompt).toContain('Lansoprazole 30mg x 7 viên (Thay Omeprazole)');
    expect(out.kind).toBe('prescription');
    expect(out.product).toBeNull();
    expect(out.names).toEqual(['Lansoprazole 30mg', 'Phosphalugel']);
    expect(out.names.some((n) => /omeprazole/i.test(n))).toBe(false);
    expect(out.drugs).toEqual([
      { name: 'Lansoprazole 30mg', active_ingredients: ['lansoprazole'], strength: '30mg', replaces: 'Omeprazole' },
      { name: 'Phosphalugel', active_ingredients: [] },
    ]);
  });

  it('Case 2: extracts III. ĐƠN THUỐC items and splits bracketed "+" combination active ingredients', async () => {
    const faux = makeFauxLlm();
    const agent = createExtractAgent({ llm: faux.llm, model: 'faux-1' });
    const text = fixture('quan-y-17-clinical-summary.txt');

    faux.setResponses([
      call('submit_prescription', {
        reasoning_steps: ['Clinical summary: keep only III. ĐƠN THUỐC and ignore section IV biochemistry labs.'],
        drugs: [
          { name: 'Bisoprolol 5mg [Bisoprolol]', active_ingredients: ['Bisoprolol'], strength: '5mg' },
          { name: 'Duoridin [Acetylsalicylic acid+ clopidogrel]', active_ingredients: ['Acetylsalicylic acid + Clopidogrel'] },
          { name: 'Vaslor-40 [Atorvastatin]', active_ingredients: ['Atorvastatin'] },
        ],
      }),
    ]);

    const out = await agent.extractText(text);
    expect(out.kind).toBe('prescription');
    expect(out.product).toBeNull();
    expect(out.names).toEqual(['Bisoprolol 5mg', 'Duoridin', 'Vaslor-40']);
    expect(out.drugs).toEqual([
      { name: 'Bisoprolol 5mg', active_ingredients: ['bisoprolol'], strength: '5mg' },
      { name: 'Duoridin', active_ingredients: ['acetylsalicylic acid', 'clopidogrel'] },
      { name: 'Vaslor-40', active_ingredients: ['atorvastatin'] },
    ]);
  });
});
