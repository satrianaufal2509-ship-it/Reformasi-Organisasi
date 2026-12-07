import type { DimensionResult } from "./types";

export interface Recommendation {
  dimensionId: string;
  academyTrack: string;
  templates: string[];
  action: string;
}

/** Pemetaan rule-based dimensi -> track Academy, template Governance Builder, dan langkah awal. */
export const RECOMMENDATION_MAP: Record<string, Omit<Recommendation, "dimensionId">> = {
  visi: {
    academyTrack: "Leadership",
    templates: ["Grand design", "OKR"],
    action: "Rumuskan ulang visi, misi, dan tiga tujuan tahunan yang terukur bersama seluruh pengurus.",
  },
  "tata-kelola": {
    academyTrack: "Organizational Management",
    templates: ["Struktur organisasi", "Job description", "SOP", "Notulensi rapat"],
    action: "Tulis uraian tugas tiap jabatan dan tetapkan jadwal rapat rutin dengan notulensi.",
  },
  kompetensi: {
    academyTrack: "Human Resources",
    templates: ["Member development plan", "Onboarding checklist"],
    action: "Petakan kebutuhan pengembangan pengurus dan jadwalkan satu pembekalan per bulan.",
  },
  program: {
    academyTrack: "Project Management",
    templates: ["TOR", "Project charter", "Laporan evaluasi"],
    action: "Gunakan TOR standar untuk setiap program dan catat dampak ke sasaran.",
  },
  sarpras: {
    academyTrack: "Digital Productivity",
    templates: ["Inventaris aset", "Organizational archive"],
    action: "Buat inventaris aset dan pindahkan dokumen organisasi ke penyimpanan bersama.",
  },
  kolaborasi: {
    academyTrack: "Stakeholder Management",
    templates: ["Partnership proposal", "Stakeholder register"],
    action: "Susun register pemangku kepentingan dan tunjuk satu penanggung jawab per mitra.",
  },
  monev: {
    academyTrack: "Monitoring and Evaluation",
    templates: ["KPI", "Laporan evaluasi", "Decision log"],
    action: "Tetapkan indikator di setiap TOR dan tutup tiap program dengan evaluasi tertulis.",
  },
  keuangan: {
    academyTrack: "Financial Management",
    templates: ["RAB", "Cash flow", "Financial ledger"],
    action: "Wajibkan RAB tersetujui sebelum kegiatan dan mulai pembukuan kas rutin.",
  },
  akuntabilitas: {
    academyTrack: "Financial Management",
    templates: ["LPJ", "Approval workflow", "Internal accountability report"],
    action: "Tetapkan tenggat LPJ, lengkapi bukti transaksi, dan minta pembina memeriksa pembukuan.",
  },
};

export const PRIORITY_THRESHOLD = 70;

/** Rekomendasi hanya untuk dimensi di bawah ambang, diurutkan dari skor terendah. */
export function recommend(dimensions: DimensionResult[]): Recommendation[] {
  return dimensions
    .filter((d) => d.score !== null && d.score < PRIORITY_THRESHOLD)
    .sort((a, b) => (a.score as number) - (b.score as number))
    .map((d) => ({ dimensionId: d.dimensionId, ...RECOMMENDATION_MAP[d.dimensionId] }));
}
