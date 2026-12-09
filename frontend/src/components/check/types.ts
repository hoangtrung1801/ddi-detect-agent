import type { IngredientPair, PairAnalysis, PairKind, PairStatus, Severity, SourceInteractionRecord } from "@/lib/report";

/** A pair as the results UI shows it: a finished report pair, or a live one still waiting for the report. */
export interface DisplayPair {
  id: string;
  a: string;
  b: string;
  status: PairStatus;
  severity?: Severity;
  kind: PairKind;
  explanation?: string;
  dbCondition?: string;
  severitySource?: "DDInter 2.0" | "model";
  sourceRecords?: SourceInteractionRecord[];
  /** Interacting ingredient pairs when a drug is a multi-ingredient product. */
  ingredientPairs?: IngredientPair[];
  /** AI pharmacology analysis of why the pair is harmful. */
  analysis?: PairAnalysis;
  /** True while the run is still going and severity/explanation are not known yet. */
  pending: boolean;
}

export interface DisplayDrug {
  label: string;
  input: string;
  resolved: boolean;
}

export type KindFilter = "all" | PairKind;

export const MAX_DRUGS = 10;

/** What the user added: a single drug, a product of several ingredients, or a supplement (thực phẩm chức năng). */
export type ProductKind = "drug" | "multi" | "supplement";

export interface DrugEntry {
  id: string;
  name: string;
  /** File name of the photo the name was read from, if any. */
  source?: string;
  /** Known generic active ingredient for a single-ingredient brand read from a prescription (e.g. Vaslor-40 -> atorvastatin). */
  generic?: string;
  /** Ingredients of a product: the entry is then ONE product made of these, checked ingredient by ingredient. */
  ingredients?: string[];
  kind?: ProductKind;
}

export interface PhotoEntry {
  id: string;
  file: File;
  preview: string;
  status: "loading" | "done" | "error";
  /** Vietnamese reason shown when status is "error". */
  error?: string;
  /** Whether the photo is a single product package or a multi-drug prescription. */
  kind?: "packaging" | "prescription";
  /** Product name read from the photo, if legible. */
  product?: string;
  names: string[];
}
