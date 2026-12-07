import type {
  AssessmentResult,
  DimensionResult,
  Instrument,
  Maturity,
  Responses,
} from "./types";

/** Dimensi dihitung hanya bila minimal separuh pertanyaan yang berlaku sudah dijawab. */
export const MIN_DIMENSION_COMPLETENESS = 0.5;
/** Skor keseluruhan hanya ditampilkan bila minimal 5 dari 9 dimensi memenuhi syarat. */
export const MIN_ELIGIBLE_DIMENSIONS = 5;
export const MAX_LEVEL = 4;

export function maturityOf(score: number): Maturity {
  if (score < 25) return "Belum terbentuk";
  if (score < 50) return "Informal";
  if (score < 70) return "Terdokumentasi sebagian";
  if (score < 85) return "Konsisten";
  return "Teruji dan berkelanjutan";
}

const round1 = (n: number) => Math.round(n * 10) / 10;

/**
 * Skor deterministik:
 *  - dimensi = jumlah skor valid / (jumlah pertanyaan berlaku x 4) x 100
 *  - pertanyaan "na" dikeluarkan dari pembilang dan penyebut
 *  - pertanyaan belum dijawab TIDAK dihitung nol; hanya menurunkan kelengkapan
 *  - skor keseluruhan = rata-rata sederhana dimensi yang memenuhi syarat
 *  - evidence coverage dan kelengkapan dilaporkan terpisah dan tidak masuk skor
 */
export function scoreAssessment(instrument: Instrument, responses: Responses): AssessmentResult {
  const dimensions: DimensionResult[] = instrument.dimensions.map((dim) => {
    const qs = instrument.questions.filter((x) => x.dimensionId === dim.id);
    let sum = 0;
    let answered = 0;
    let applicable = 0;
    let evidenceNeeded = 0;
    let evidenceGiven = 0;

    for (const question of qs) {
      const a = responses[question.id];
      const isNa = a?.value === "na" && question.allowNa;
      if (isNa) continue;
      applicable += 1;
      if (a === undefined || a.value === "na") continue; // belum dijawab / na tidak sah
      answered += 1;
      sum += a.value;
      if (question.evidenceRequired) {
        evidenceNeeded += 1;
        if (a.evidence) evidenceGiven += 1;
      }
    }

    const eligible = applicable > 0 && answered / applicable >= MIN_DIMENSION_COMPLETENESS;
    const score = eligible && answered > 0 ? round1((sum / (answered * MAX_LEVEL)) * 100) : null;
    return {
      dimensionId: dim.id,
      name: dim.name,
      score,
      maturity: score === null ? null : maturityOf(score),
      answered,
      applicable,
      total: qs.length,
      eligible,
      evidenceCoverage: evidenceNeeded === 0 ? null : round1((evidenceGiven / evidenceNeeded) * 100),
    };
  });

  const eligible = dimensions.filter((d) => d.score !== null);
  const overall =
    eligible.length >= MIN_ELIGIBLE_DIMENSIONS
      ? round1(eligible.reduce((s, d) => s + (d.score as number), 0) / eligible.length)
      : null;

  const totalApplicable = dimensions.reduce((s, d) => s + d.applicable, 0);
  const totalAnswered = dimensions.reduce((s, d) => s + d.answered, 0);
  const completeness = totalApplicable === 0 ? 0 : round1((totalAnswered / totalApplicable) * 100);

  const evNeeded = dimensions.filter((d) => d.evidenceCoverage !== null);
  const evidenceCoverage =
    evNeeded.length === 0
      ? null
      : round1(evNeeded.reduce((s, d) => s + (d.evidenceCoverage as number), 0) / evNeeded.length);

  const ranked = [...eligible].sort((a, b) => (b.score as number) - (a.score as number));
  return {
    instrumentVersion: instrument.version,
    kind: "self-assessment",
    overall,
    overallMaturity: overall === null ? null : maturityOf(overall),
    completeness,
    evidenceCoverage,
    eligibleDimensions: eligible.length,
    dimensions,
    strengths: ranked.slice(0, 3),
    weaknesses: [...ranked].reverse().slice(0, 3),
  };
}
