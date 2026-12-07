import { describe, expect, it } from "vitest";
import { instrument } from "./instrument";
import { maturityOf, scoreAssessment } from "./scoring";
import { recommend } from "./recommendations";
import type { Responses } from "./types";

function fill(value: 0 | 1 | 2 | 3 | 4, evidence = false): Responses {
  const r: Responses = {};
  for (const q of instrument.questions) r[q.id] = { value, evidence };
  return r;
}

describe("instrumen", () => {
  it("memiliki 36 pertanyaan, 9 dimensi, ID unik", () => {
    expect(instrument.questions).toHaveLength(36);
    expect(instrument.dimensions).toHaveLength(9);
    expect(new Set(instrument.questions.map((q) => q.id)).size).toBe(36);
    for (const d of instrument.dimensions) {
      expect(instrument.questions.filter((q) => q.dimensionId === d.id)).toHaveLength(4);
    }
  });
});

describe("scoreAssessment", () => {
  it("semua 4 -> 100, semua 0 -> 0", () => {
    expect(scoreAssessment(instrument, fill(4)).overall).toBe(100);
    expect(scoreAssessment(instrument, fill(0)).overall).toBe(0);
  });

  it("deterministik untuk input yang sama", () => {
    const r = fill(3);
    expect(scoreAssessment(instrument, r)).toEqual(scoreAssessment(instrument, r));
  });

  it("semua 2 -> 50", () => {
    expect(scoreAssessment(instrument, fill(2)).overall).toBe(50);
  });

  it("jawaban kosong tidak dihitung nol; hanya menurunkan kelengkapan", () => {
    const r = fill(4);
    delete r["VIS-01"]; // 3 dari 4 terjawab, semuanya 4
    const res = scoreAssessment(instrument, r);
    const visi = res.dimensions.find((d) => d.dimensionId === "visi")!;
    expect(visi.score).toBe(100);
    expect(visi.answered).toBe(3);
    expect(res.completeness).toBeCloseTo((35 / 36) * 100, 1);
  });

  it("dimensi di bawah 50% kelengkapan tidak memiliki skor", () => {
    const r = fill(4);
    for (const id of ["VIS-01", "VIS-02", "VIS-03"]) delete r[id];
    const visi = scoreAssessment(instrument, r).dimensions.find((d) => d.dimensionId === "visi")!;
    expect(visi.eligible).toBe(false);
    expect(visi.score).toBeNull();
  });

  it("skor keseluruhan null bila dimensi memenuhi syarat < 5", () => {
    const r: Responses = {};
    for (const q of instrument.questions.filter((x) => ["visi", "monev", "keuangan", "sarpras"].includes(x.dimensionId))) {
      r[q.id] = { value: 3 };
    }
    const res = scoreAssessment(instrument, r);
    expect(res.eligibleDimensions).toBe(4);
    expect(res.overall).toBeNull();
  });

  it("'tidak relevan' dikeluarkan dari pembilang dan penyebut hanya jika diizinkan", () => {
    const r = fill(4);
    r["KOM-04"] = { value: "na" }; // allowNa = true
    const kom = scoreAssessment(instrument, r).dimensions.find((d) => d.dimensionId === "kompetensi")!;
    expect(kom.applicable).toBe(3);
    expect(kom.score).toBe(100);

    r["VIS-01"] = { value: "na" }; // allowNa = false -> dianggap belum dijawab
    const visi = scoreAssessment(instrument, r).dimensions.find((d) => d.dimensionId === "visi")!;
    expect(visi.applicable).toBe(4);
    expect(visi.answered).toBe(3);
  });

  it("evidence coverage terpisah dari skor kapasitas", () => {
    const noEv = scoreAssessment(instrument, fill(3, false));
    const ev = scoreAssessment(instrument, fill(3, true));
    expect(noEv.overall).toBe(ev.overall);
    expect(noEv.evidenceCoverage).toBe(0);
    expect(ev.evidenceCoverage).toBe(100);
  });

  it("label kematangan pada batas skor", () => {
    expect(maturityOf(24.9)).toBe("Belum terbentuk");
    expect(maturityOf(25)).toBe("Informal");
    expect(maturityOf(70)).toBe("Konsisten");
    expect(maturityOf(85)).toBe("Teruji dan berkelanjutan");
  });
});

describe("recommend", () => {
  it("hanya dimensi < 70, urut dari terendah", () => {
    const r = fill(4);
    for (const q of instrument.questions.filter((x) => x.dimensionId === "keuangan")) r[q.id] = { value: 1 };
    for (const q of instrument.questions.filter((x) => x.dimensionId === "monev")) r[q.id] = { value: 2 };
    const recs = recommend(scoreAssessment(instrument, r).dimensions);
    expect(recs.map((x) => x.dimensionId)).toEqual(["keuangan", "monev"]);
    expect(recs[0].academyTrack).toBe("Financial Management");
  });
});
