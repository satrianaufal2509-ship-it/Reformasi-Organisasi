export type Level = 0 | 1 | 2 | 3 | 4;
export type AnswerValue = Level | "na";

export interface Question {
  id: string;
  dimensionId: string;
  indicator: string;
  text: string;
  explanation: string;
  /** Apakah jawaban idealnya didukung dokumen bukti. */
  evidenceRequired: boolean;
  evidenceHint?: string;
  /** Boleh dijawab "tidak relevan" (dikeluarkan dari pembilang dan penyebut). */
  allowNa: boolean;
}

export interface Dimension {
  id: string;
  name: string;
  short: string;
}

export interface Instrument {
  id: string;
  version: string;
  status: "draft-proprietary";
  title: string;
  provenance: string;
  levels: { value: Level; label: string; description: string }[];
  dimensions: Dimension[];
  questions: Question[];
}

export interface Answer {
  value: AnswerValue;
  /** Pengguna menyatakan dokumen bukti tersedia (belum diverifikasi). */
  evidence?: boolean;
}

export type Responses = Record<string, Answer | undefined>;

export type Maturity =
  | "Belum terbentuk"
  | "Informal"
  | "Terdokumentasi sebagian"
  | "Konsisten"
  | "Teruji dan berkelanjutan";

export interface DimensionResult {
  dimensionId: string;
  name: string;
  /** null bila dimensi belum memenuhi syarat kelengkapan. */
  score: number | null;
  maturity: Maturity | null;
  answered: number;
  applicable: number;
  total: number;
  eligible: boolean;
  evidenceCoverage: number | null;
}

export interface AssessmentResult {
  instrumentVersion: string;
  kind: "self-assessment";
  overall: number | null;
  overallMaturity: Maturity | null;
  completeness: number;
  evidenceCoverage: number | null;
  eligibleDimensions: number;
  dimensions: DimensionResult[];
  strengths: DimensionResult[];
  weaknesses: DimensionResult[];
}
