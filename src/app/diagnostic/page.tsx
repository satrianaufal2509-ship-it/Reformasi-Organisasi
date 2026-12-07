"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { instrument } from "@/lib/diagnostic/instrument";
import { clearState, loadState, saveState } from "@/lib/diagnostic/storage";
import type { Answer, Responses } from "@/lib/diagnostic/types";

export default function DiagnosticPage() {
  const [ready, setReady] = useState(false);
  const [orgName, setOrgName] = useState("");
  const [responses, setResponses] = useState<Responses>({});
  const [step, setStep] = useState(0);
  const [saveOk, setSaveOk] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const s = loadState();
    setOrgName(s.orgName);
    setResponses(s.responses);
    // lanjutkan dari dimensi pertama yang belum lengkap
    const firstIncomplete = instrument.dimensions.findIndex((d) =>
      instrument.questions.some((q) => q.dimensionId === d.id && !s.responses[q.id]),
    );
    setStep(firstIncomplete === -1 ? 0 : firstIncomplete);
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) setSaveOk(saveState({ orgName, responses }));
  }, [ready, orgName, responses]);

  const dim = instrument.dimensions[step];
  const questions = useMemo(() => instrument.questions.filter((q) => q.dimensionId === dim.id), [dim.id]);
  const answeredTotal = instrument.questions.filter((q) => responses[q.id]).length;
  const pct = Math.round((answeredTotal / instrument.questions.length) * 100);

  const setAnswer = (id: string, patch: Partial<Answer>) =>
    setResponses((prev) => {
      const cur = prev[id];
      const value = patch.value ?? cur?.value;
      if (value === undefined) return prev;
      return { ...prev, [id]: { value, evidence: patch.evidence ?? cur?.evidence ?? false } };
    });

  if (!ready) {
    return <div className="container" role="status" aria-live="polite"><p className="muted" style={{ padding: "2rem 0" }}>Memuat asesmen…</p></div>;
  }

  return (
    <div className="container" style={{ paddingTop: "1.5rem" }}>
      <h1 style={{ fontSize: "1.7rem" }}>{instrument.title}</h1>
      <p className="muted small">Instrumen {instrument.version}. Penilaian mandiri, bukan skor resmi.</p>

      {!saveOk && (
        <div className="notice" role="alert">Penyimpanan otomatis tidak tersedia di peramban ini (mode pribadi atau penyimpanan penuh). Jawabanmu akan hilang bila halaman ditutup.</div>
      )}

      <div className="card">
        <label htmlFor="org"><strong>Nama organisasi</strong> <span className="muted small">(opsional, hanya tampil di laporanmu)</span></label>
        <input id="org" value={orgName} maxLength={120} onChange={(e) => setOrgName(e.target.value)}
          style={{ display: "block", width: "100%", minHeight: 44, marginTop: 6, padding: "0 .75rem", font: "inherit", border: "1px solid var(--color-border)", borderRadius: 10 }} />
        <div style={{ marginTop: "1rem" }}>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <span className="small">{answeredTotal} dari {instrument.questions.length} pertanyaan terjawab</span>
            <span className="small">{pct}%</span>
          </div>
          <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Kemajuan asesmen"><span style={{ width: `${pct}%` }} /></div>
        </div>
      </div>

      <nav className="tabs" aria-label="Dimensi asesmen">
        {instrument.dimensions.map((d, i) => {
          const done = instrument.questions.filter((q) => q.dimensionId === d.id && responses[q.id]).length;
          return (
            <button key={d.id} className="tab" aria-current={i === step} onClick={() => setStep(i)}>
              {d.short} ({done}/4)
            </button>
          );
        })}
      </nav>

      <h2>{step + 1}. {dim.name}</h2>

      {questions.map((q) => {
        const a = responses[q.id];
        return (
          <div className="card" key={q.id}>
            <fieldset>
              <legend>{q.text}</legend>
              <p className="muted small">{q.explanation}</p>
              <div className="options" role="radiogroup">
                {instrument.levels.map((lv) => (
                  <label className="option" key={lv.value}>
                    <input type="radio" name={q.id} checked={a?.value === lv.value} onChange={() => setAnswer(q.id, { value: lv.value })} />
                    <span><strong>{lv.value}. {lv.label}</strong><br /><span className="muted small">{lv.description}</span></span>
                  </label>
                ))}
                {q.allowNa && (
                  <label className="option">
                    <input type="radio" name={q.id} checked={a?.value === "na"} onChange={() => setAnswer(q.id, { value: "na" })} />
                    <span><strong>Tidak relevan</strong><br /><span className="muted small">Tidak berlaku untuk organisasi kami. Dikeluarkan dari perhitungan.</span></span>
                  </label>
                )}
              </div>
              {q.evidenceRequired && (
                <label className="option" style={{ marginTop: ".6rem" }}>
                  <input type="checkbox" disabled={!a} checked={!!a?.evidence} onChange={(e) => setAnswer(q.id, { evidence: e.target.checked })} />
                  <span>Dokumen bukti tersedia{q.evidenceHint ? ` (${q.evidenceHint})` : ""}<br /><span className="muted small">Hanya pernyataanmu; belum diverifikasi siapa pun. Tidak mengubah skor.</span></span>
                </label>
              )}
            </fieldset>
          </div>
        );
      })}

      <div className="row" style={{ justifyContent: "space-between", margin: "1rem 0" }}>
        <button className="btn secondary" disabled={step === 0} onClick={() => setStep(step - 1)}>Sebelumnya</button>
        {step < instrument.dimensions.length - 1 ? (
          <button className="btn" onClick={() => setStep(step + 1)}>Berikutnya</button>
        ) : (
          <Link className="btn" href="/diagnostic/hasil">Lihat hasil</Link>
        )}
      </div>

      <div className="row small" style={{ marginBottom: "1rem" }}>
        <Link href="/diagnostic/hasil">Lihat hasil sementara</Link>
        {!confirmReset ? (
          <button className="btn secondary" onClick={() => setConfirmReset(true)}>Mulai ulang</button>
        ) : (
          <span role="alertdialog" aria-label="Konfirmasi mulai ulang" className="row">
            <span>Hapus semua jawaban di perangkat ini?</span>
            <button className="btn" onClick={() => { clearState(); setResponses({}); setOrgName(""); setStep(0); setConfirmReset(false); }}>Ya, hapus</button>
            <button className="btn secondary" onClick={() => setConfirmReset(false)}>Batal</button>
          </span>
        )}
      </div>
    </div>
  );
}
