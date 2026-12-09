import Tesseract from "tesseract.js";

export interface ExtractedOcrDrug {
  name: string;
  activeIngredients: string[];
  replaces?: string;
}

export interface OCRResult {
  text: string;
  confidence: number;
  drugNames: string[];
  drugs: ExtractedOcrDrug[];
}

function foldAscii(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

const STRENGTH_GLOBAL_RE = /\b\d+(?:[.,]\d+)?\s*(?:mg|mcg|µg|ug|g|ml|iu|ui|%)(?:\s*\/\s*\d*(?:[.,]\d+)?\s*(?:mg|mcg|µg|ug|g|ml))?\b/gi;
const DOSAGE_UNITS =
  "viên|vien|gói|goi|ống|ong|lọ|lo|chai|tuýp|tuyp|hộp|hop|vỉ|vi|miếng|mieng|liều|lieu|bút|but|giọt|giot|tablets?|tabs?|capsules?|caps?|sachets?";

const RX_SECTION_RE =
  /^(?:[ivxlcdm]+\s*[.)]\s*|\d+\s*[.)]\s*)?(?:don\s+thuoc|toa\s+thuoc|thuoc\s+dieu\s+tri|chi\s+dinh\s+thuoc|prescriptions?|medications?)\b/i;
const RX_TABLE_RE = /\bten\s+thuoc\b.*\b(?:so\s+luong|don\s+vi|ham\s+luong)\b/i;
const RX_NOTES_RE = /^(?:ghi\s+chu|loi\s+dan(?:\s+cua\s+bac\s+si)?)\s*:?\s*$/i;
const NON_RX_SECTION_RE =
  /^(?:(?:[ivxlcdm]+\s*[.)]\s*|\d+\s*[.)]\s+)(?:ket\s+qua|xet\s+nghiem|can\s+lam\s+sang|ket\s+luan|chan\s+doan\s+hinh\s+anh|tham\s+do|tien\s+su|sinh\s+hoa)|(?:ket\s+qua\s+kham|ket\s+qua\s+can\s+lam\s+sang|ket\s+qua\s+xet\s+nghiem|ket\s+luan|sinh\s+hoa\s+mau)\b)/i;

const NON_DRUG_LINE_RE =
  /^(?:cuc\s+hau\s+can|benh\s+vien|khoa\s+|phong\s+kham|phong\s+so|phieu\s+tom\s+tat|ho\s+(?:va\s+)?ten\b|ngay\s+sinh\b|tuoi\s*:|dia\s+chi\b|doi\s+tuong\b|bhyt\b|noi\s+cong\s+tac\b|chan\s+doan\b|benh\s+kem\s+theo\b|tien\s+su\b|ban\s+than\s*:|gia\s+dinh\s*:|qua\s+trinh\s+benh|ket\s+qua\s+xet\s+nghiem|\+?\s*dien\s+tim\b|nhip\s+tim\b|huyet\s+ap\b|bac\s+si\b|bs\s*[:.]|bs\s+ck|[-•*]?\s*sdt\b|stt\b.*\bten\s+(?:thuoc|xet\s+nghiem)\b|\*?\s*sinh\s+hoa\s+mau\b)/i;
const LAB_CONTENT_RE =
  /\b(?:dinh\s+luong|tong\s+phan\s+tich|mmol\s*\/\s*l|umol\s*\/\s*l|chi\s+so\s+bt)\b|\[(?:mau|huyet\s*tuong|huyet\s*thanh|nuoc\s*tieu)\]/i;
const USAGE_LINE_RE =
  /^(?:[-•*+]\s*)?(?:uong\b|ngay\s+uong\b|sang\s+\d|chieu\s+\d|toi\s+\d|tiem\b|boi\b|thoa\b|nho\s+\d|xit\b|ngam\b|truoc\s+an\b|sau\s+an\b)/i;
const DOSING_FORMULA_RE =
  /\b\d+(?:\s*\/\s*\d+)?\s*(?:vien|goi|ong|ml|giot)\s*\/\s*(?:lan|ngay)\b|\b\d+\s*lan\s*\/\s*ngay\b|\[\s*(?:uong\b|\d+(?:\s*\/\s*\d+)?\s*(?:vien|goi)\s*\/\s*ngay)/i;

const PAREN_REPLACE_RE =
  /\(\s*(?:thay\s+thế(?:\s+cho)?|thay\s+the(?:\s+cho)?|thay\s+cho|thay\s+thuốc|thay\s+thuoc|thay|replaces?|instead\s+of)\s*:?\s*([^()[\]]+?)\s*\)/i;

function cleanBase(s: string): string {
  return s
    .normalize("NFKC")
    .replace(/\([^)]*\)|\[[^\]]*\]/g, " ")
    .replace(STRENGTH_GLOBAL_RE, " ")
    .replace(new RegExp(`\\b(?:${DOSAGE_UNITS})\\b`, "gi"), " ")
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function splitCombo(raw: string): string[] {
  return raw
    .split(/\s*\+\s*|\s*;\s*/)
    .map((p) =>
      p
        .replace(STRENGTH_GLOBAL_RE, " ")
        .replace(/^(?:acid|axit)\s+([\p{L}][\p{L}\p{N}\s-]*)$/iu, "$1 acid")
        .toLowerCase()
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter((p) => p.length >= 2 && !/^(?:mau|huyet\s*tuong|nuoc\s*tieu)$/i.test(foldAscii(p)));
}

/**
 * Extract structured prescription medications from OCR text, filtering non-prescription clinical sections,
 * lab tables, usage sub-lines, and applying handwritten substitutions ("thay" / "thay thế").
 */
export function extractPrescriptionDrugsFromText(text: string): ExtractedOcrDrug[] {
  const lines = text
    .normalize("NFKC")
    .split(/\r?\n/)
    .map((l) => l.replace(/^\s*\||\|\s*$/g, "").trim())
    .filter(Boolean);

  const hasRxHeader = lines.some((l) => {
    const f = foldAscii(l);
    return RX_SECTION_RE.test(f) || RX_TABLE_RE.test(f);
  });

  let inRx = !hasRxHeader;
  const active: ExtractedOcrDrug[] = [];

  for (const rawLine of lines) {
    const folded = foldAscii(rawLine);
    if (RX_SECTION_RE.test(folded) || RX_TABLE_RE.test(folded)) {
      inRx = true;
      continue;
    }
    if (NON_RX_SECTION_RE.test(folded)) {
      if (hasRxHeader) inRx = false;
      continue;
    }
    if (!inRx || RX_NOTES_RE.test(folded)) continue;
    if (
      NON_DRUG_LINE_RE.test(folded) ||
      LAB_CONTENT_RE.test(folded) ||
      USAGE_LINE_RE.test(folded) ||
      DOSING_FORMULA_RE.test(folded) ||
      /\bngay\s+\d{1,2}\s+thang\s+\d{1,2}\s+nam\s+\d{4}\b/i.test(folded) ||
      /^\[[a-z0-9]\d{2}(?:\.\d+)?\]/i.test(rawLine)
    ) {
      continue;
    }

    let line = rawLine;
    let replaces: string | undefined;
    const rep = PAREN_REPLACE_RE.exec(line);
    if (rep) {
      replaces = rep[1]!.trim();
      line = `${line.slice(0, rep.index)} ${line.slice(rep.index + rep[0].length)}`.trim();
    }

    line = line.replace(/^\s*(?:[-•*+]\s*|\(\d{1,2}\)\s*|\d{1,2}\s*[.|]\s*|\d{1,2}\s+(?=[\p{L}]))/u, "").trim();

    const activeIngredients: string[] = [];
    line = line.replace(/\[([^\]]+)\]/g, (_m, inner: string) => {
      activeIngredients.push(...splitCombo(inner));
      return " ";
    });

    if (line.includes("|")) {
      const cols = line
        .split("|")
        .map((c) => c.trim())
        .filter(Boolean);
      line = cols.find((c) => /[\p{L}]{2,}/u.test(c) && !new RegExp(`^(?:${DOSAGE_UNITS})$`, "i").test(c)) ?? cols[0] ?? "";
    }

    line = line
      .replace(new RegExp(`\\s+[x×*]\\s*\\d+\\s*(?:${DOSAGE_UNITS})\\b.*$`, "iu"), "")
      .replace(new RegExp(`\\s+\\d+\\s+(?:${DOSAGE_UNITS})\\s*$`, "iu"), "")
      .replace(new RegExp(`\\s+(?:${DOSAGE_UNITS})\\s+\\d+\\s*$`, "iu"), "")
      .replace(/\s+/g, " ")
      .replace(/^[-–—,:;.|]+|[-–—,:;.|]+$/g, "")
      .trim();

    if (!line || line.length < 2 || !/[\p{L}]/u.test(line)) continue;

    const entry: ExtractedOcrDrug = {
      name: line,
      activeIngredients: [...new Set(activeIngredients)],
      ...(replaces ? { replaces } : {}),
    };

    if (replaces) {
      const targetBase = cleanBase(replaces);
      const idx = active.findIndex((d) => cleanBase(d.name) === targetBase || d.activeIngredients[0] === targetBase);
      if (idx !== -1) {
        active[idx] = entry;
        continue;
      }
    }
    if (!active.some((d) => d.name.toLowerCase() === entry.name.toLowerCase())) {
      active.push(entry);
    }
  }

  return active;
}

export function extractDrugNames(text: string): string[] {
  return extractPrescriptionDrugsFromText(text).map((d) => d.name);
}

/**
 * Extract text and prescription drug names from an image using Tesseract.js ("vie+eng").
 */
export async function extractTextFromImage(imageFile: File, onProgress?: (progress: number) => void): Promise<OCRResult> {
  try {
    const result = await Tesseract.recognize(imageFile, "vie+eng", {
      logger: (m) => {
        if (m.status === "recognizing text" && onProgress) {
          onProgress(Math.round(m.progress * 100));
        }
      },
    });

    const text = result.data.text;
    const confidence = result.data.confidence;
    const drugs = extractPrescriptionDrugsFromText(text);

    return {
      text,
      confidence,
      drugNames: drugs.map((d) => d.name),
      drugs,
    };
  } catch (error) {
    console.error("OCR Error:", error);
    throw new Error("Failed to extract text from image");
  }
}
