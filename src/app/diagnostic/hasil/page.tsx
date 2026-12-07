"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Radar } from "@/components/Radar";
import { SaveToAccount } from "@/components/SaveToAccount";
import { instrument } from "@/lib/diagnostic/instrument";
import { recommend } from "@/lib/diagnostic/recommendations";
import { scoreAssessment } from "@/lib/diagnostic/scoring";
import { loadState, type DiagnosticState } from "@/lib/diagnostic/storage";

const labels = Object.fromEntries(instrument.dimensions.map((d) => [d.id, d.short]));
const fmt = (n: number | null) => (n === null ? "belum lengkap" : `${n.toLocaleString("id-ID")}`);

export default function Hasil() {
  const [state, setState] = useState<DiagnosticState | null>(null);
  useEffect(() => setState(loadState()), []);

  const result = useMemo(() => (state ? scoreAssessment(instrument, state.responses) : null), [state]);

  if (!state || !result) {
    return <div className="container" role="status"><p className="muted" style={{ padding: "2rem 0" }}>Menghitung hasil…</p></div>;
  }

  if (result.completeness === 0) {
    return (
      <div className="container" style={{ padding: "2rem 1rem" }}>
        <h1 style={{ fontSize: "1.7rem" }}>Belum ada jawaban</h1>
        <p className="muted">Isi asesmen terlebih dahulu untuk melihat laporan.</p>
        <Link className="btn" href="/diagnostic">Mulai asesmen</Link>
      </div>
    );
  }

  const recs = recommend(result.dimensions);
  const today = new Date().toLocaleDateString("id-ID", { dateStyle: "long" });

  return (
    <div className="container" style={{ paddingTop: "1.5rem" }}>
      <div className="no-print row" style={{ justifyContent: "space-between" }}>
        <Link href="/diagnostic">← Kembali ke asesmen</Link>
        <button className="btn" onClick={() => window.print()}>Simpan sebagai PDF</button>
      </div>
      <SaveToAccount state={state} overall={result.overall} />

      <h1 style={{ fontSize: "1.9rem" }}>Laporan Kesehatan Organisasi</h1>
      <p className="muted small">
        {state.orgName ? <strong>{state.orgName} · </strong> : null}Dibuat {today} · Instrumen {result.instrumentVersion} · Penilaian mandiri (belum diverifikasi)
      </p>

      {result.completeness < 100 && (
        <div className="notice">Baru {fmt(result.completeness)}% pertanyaan terjawab. Hasil bisa berubah setelah semua terisi.</div>
      )}

      <div className="grid cols-2">
        <div className="card">
          <p className="muted small" style={{ margin: 0 }}>Skor keseluruhan (0–100)</p>
          <div className="score">{result.overall === null ? "—" : fmt(result.overall)}</div>
          <p style={{ margin: ".4rem 0 0" }}>
            {result.overall === null
              ? `Belum bisa dihitung: baru ${result.eligibleDimensions} dari 9 aspek memenuhi syarat (minimal 5, tiap aspek minimal separuh pertanyaan terjawab).`
              : <>Tingkat: <strong>{result.overallMaturity}</strong></>}
          </p>
        </div>
        <div className="card">
          <p className="muted small" style={{ margin: 0 }}>Dilaporkan terpisah dari skor</p>
          <p style={{ margin: ".4rem 0" }}>Kelengkapan jawaban: <strong>{fmt(result.completeness)}%</strong></p>
          <p style={{ margin: 0 }}>Bukti dinyatakan tersedia: <strong>{result.evidenceCoverage === null ? "—" : `${fmt(result.evidenceCoverage)}%`}</strong> <span className="muted small">(klaim sendiri)</span></p>
        </div>
      </div>

      <div className="card" style={{ textAlign: "center" }}>
        <Radar dims={result.dimensions} labels={labels} />
      </div>

      <div className="card">
        <h2>Rincian per aspek</h2>
        <div style={{ overflowX: "auto" }}>
        <table>
          <thead><tr><th>Aspek</th><th>Skor</th><th>Tingkat</th><th>Terjawab</th></tr></thead>
          <tbody>
            {result.dimensions.map((d) => (
              <tr key={d.dimensionId}>
                <td>{d.name}</td>
                <td style={{ minWidth: 110 }}>
                  {fmt(d.score)}
                  <div className="bar" aria-hidden><span style={{ width: `${d.score ?? 0}%` }} /></div>
                </td>
                <td>{d.maturity ?? "belum lengkap"}</td>
                <td>{d.answered}/{d.applicable}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>

      <div className="grid cols-2">
        <div className="card">
          <h2>Kekuatan utama</h2>
          {result.strengths.length === 0 ? <p className="muted">Belum ada aspek yang lengkap.</p> : (
            <ol>{result.strengths.map((d) => <li key={d.dimensionId}>{d.name} ({fmt(d.score)})</li>)}</ol>
          )}
        </div>
        <div className="card">
          <h2>Kelemahan utama</h2>
          {result.weaknesses.length === 0 ? <p className="muted">Belum ada aspek yang lengkap.</p> : (
            <ol>{result.weaknesses.map((d) => <li key={d.dimensionId}>{d.name} ({fmt(d.score)})</li>)}</ol>
          )}
        </div>
      </div>

      <div className="card">
        <h2>Rencana perbaikan prioritas</h2>
        {recs.length === 0 ? (
          <p className="muted">Tidak ada aspek berskor di bawah 70. Pertahankan dan jadwalkan asesmen ulang.</p>
        ) : (
          <ol>
            {recs.map((r) => (
              <li key={r.dimensionId} style={{ marginBottom: ".9rem" }}>
                <strong>{instrument.dimensions.find((d) => d.id === r.dimensionId)?.name}</strong>
                <br />{r.action}
                <br /><span className="small muted">Topik belajar: {r.academyTrack} · Dokumen: {r.templates.join(", ")}</span>
              </li>
            ))}
          </ol>
        )}
        <p className="small muted">Modul Academy dan Governance Builder belum tersedia pada versi ini; nama topik dan dokumen di atas adalah rujukan untuk fase berikutnya.</p>
      </div>

      <div className="card">
        <h2>Metodologi dan batasan</h2>
        <ul className="small">
          <li>Skor aspek = jumlah nilai (0–4) dibagi nilai maksimum pertanyaan yang berlaku, dikali 100. Pertanyaan “tidak relevan” dikeluarkan; pertanyaan kosong tidak dihitung nol.</li>
          <li>Skor keseluruhan = rata-rata biasa dari aspek yang memenuhi syarat. Bobot sama; belum ada dasar validasi untuk bobot lain.</li>
          <li>Instrumen ini draf proprietary Reformasi Organisasi. Ini bukan skor resmi kementerian dan tidak menjamin pemenuhan IKU, SIMKATMAWA, atau syarat PPK Ormawa.</li>
          <li>Hasil adalah penilaian mandiri. Belum ada verifikasi oleh dosen pembina atau pihak lain.</li>
        </ul>
      </div>
    </div>
  );
}
