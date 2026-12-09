import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  normalizePrescribedDrugs,
  parsePrescriptionText,
  splitComboIngredients,
} from '../../src/domain/prescription.ts';

const fixture = (name: string) =>
  readFileSync(new URL(`../fixtures/prescriptions/${name}`, import.meta.url), 'utf8');

describe('Vietnamese hospital prescription & clinical summary extraction', () => {
  it('Case 1: printed prescription table + handwritten "(Thay Omeprazole)" replaces Omeprazole in-place', () => {
    const text = fixture('quan-y-17-rx-handwritten-substitution.txt');
    const drugs = parsePrescriptionText(text);

    expect(drugs.map((d) => d.name)).toEqual(['Lansoprazole 30mg', 'Phosphalugel']);
    expect(drugs.some((d) => /omeprazole/i.test(d.name))).toBe(false);
    expect(drugs[0]).toMatchObject({
      name: 'Lansoprazole 30mg',
      strength: '30mg',
      replaces: 'Omeprazole',
    });
    expect(drugs[1]).toEqual({
      name: 'Phosphalugel',
      active_ingredients: [],
    });
  });

  it('Case 2: clinical summary "Phiếu tóm tắt khám bệnh" extracts only III. ĐƠN THUỐC and preserves bracketed generics & "+" combos', () => {
    const text = fixture('quan-y-17-clinical-summary.txt');
    const drugs = parsePrescriptionText(text);

    expect(drugs).toEqual([
      {
        name: 'Bisoprolol 5mg',
        active_ingredients: ['bisoprolol'],
        strength: '5mg',
      },
      {
        name: 'Duoridin',
        active_ingredients: ['acetylsalicylic acid', 'clopidogrel'],
      },
      {
        name: 'Vaslor-40',
        active_ingredients: ['atorvastatin'],
      },
    ]);

    // Ensure non-prescription clinical sections, labs, and usage sub-lines never leak into extracted drugs
    const flat = JSON.stringify(drugs);
    for (const forbidden of ['Glucose', 'Cholesterol', 'Triglycerid', 'HDL-C', 'Điện tim', 'I20.9', 'Uống sáng', 'viên/lần']) {
      expect(flat).not.toContain(forbidden);
    }
  });

  it('handles general substitution and cancellation forms ("thay thế", "đổi ... sang", "ngừng ...")', () => {
    const text = [
      'ĐƠN THUỐC',
      '1. Metoprolol 25mg | 30 | Viên',
      '   Uống sáng 1 viên',
      '2. Rosuvastatin 10mg [Rosuvastatin] | 30 | Viên',
      '   Uống tối 1 viên',
      '3. Amlodipine 5mg | 30 | Viên',
      'Ghi chú:',
      '- Nebivolol 5mg x 30 viên (thay thế Metoprolol 25mg)',
      '- Ngừng Amlodipine',
    ].join('\n');

    const drugs = parsePrescriptionText(text);
    expect(drugs.map((d) => d.name)).toEqual(['Nebivolol 5mg', 'Rosuvastatin 10mg']);
    expect(drugs[1]?.active_ingredients).toEqual(['rosuvastatin']);
  });

  it('handles directive replacement syntax ("Đổi <Old> sang <New>")', () => {
    const text = [
      'ĐƠN THUỐC',
      '1 | Pantoprazole 40mg | 14 | Viên',
      '2 | Gaviscon | 10 | Gói',
      'Lời dặn',
      '- Đổi Pantoprazole sang Esomeprazole 40mg x 14 viên',
    ].join('\n');

    const drugs = parsePrescriptionText(text);
    expect(drugs.map((d) => d.name)).toEqual(['Esomeprazole 40mg', 'Gaviscon']);
  });

  it('normalizePrescribedDrugs cleans VLM outputs when replaced drugs, unsplit "+" combos, or raw quantities remain', () => {
    const normalized = normalizePrescribedDrugs([
      { name: 'Omeprazole 20mg', active_ingredients: ['Omeprazole'], strength: '20 mg' },
      { name: 'Phosphalugel 10 Gói', active_ingredients: [] },
      {
        name: 'Lansoprazole 30mg x 7 viên (thay Omeprazole)',
        active_ingredients: ['Lansoprazole'],
        strength: '30 mg',
      },
    ]);

    expect(normalized).toEqual([
      {
        name: 'Lansoprazole 30mg',
        active_ingredients: ['lansoprazole'],
        strength: '30mg',
        replaces: 'Omeprazole',
      },
      {
        name: 'Phosphalugel',
        active_ingredients: [],
      },
    ]);

    const comboNormalized = normalizePrescribedDrugs([
      { name: '1 Bisoprolol', strength: '5 mg', active_ingredients: ['Bisoprolol'] },
      { name: '2 Duoridin [Acetylsalicylic acid+ clopidogrel] Viên 30', active_ingredients: ['Acetylsalicylic acid + Clopidogrel'] },
      { name: '3 Vaslor-40 [Atorvastatin] Viên 30', active_ingredients: ['Atorvastatin'], strength: '40 mg' },
    ]);

    expect(comboNormalized).toEqual([
      { name: 'Bisoprolol 5mg', active_ingredients: ['bisoprolol'], strength: '5mg' },
      { name: 'Duoridin', active_ingredients: ['acetylsalicylic acid', 'clopidogrel'] },
      { name: 'Vaslor-40', active_ingredients: ['atorvastatin'], strength: '40mg' },
    ]);
  });

  it('splitComboIngredients splits "+" and alphabetic "/" combos and normalizes Vietnamese "Acid <name>"', () => {
    expect(splitComboIngredients('Acetylsalicylic acid+ clopidogrel')).toEqual(['acetylsalicylic acid', 'clopidogrel']);
    expect(splitComboIngredients('Amoxicillin 875mg + Acid clavulanic 125mg')).toEqual(['amoxicillin', 'clavulanic acid']);
    expect(splitComboIngredients('Ibuprofen 400mg/5ml')).toEqual(['ibuprofen']);
  });
});
