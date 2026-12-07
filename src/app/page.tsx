import Link from "next/link";
import { instrument } from "@/lib/diagnostic/instrument";

export default function Home() {
  return (
    <>
      <div className="hero-band">
      <div className="container">
      <section className="hero">
        <span className="pill">Versi awal, instrumen masih draf</span>
        <h1>Tahu di mana organisasimu <span className="accent">lemah</span>, dan apa yang diperbaiki dulu.</h1>
        <p className="lead">
          Jawab {instrument.questions.length} pertanyaan tentang {instrument.dimensions.length} aspek
          organisasi mahasiswa. Kamu mendapat laporan kesehatan organisasi dan langkah perbaikan
          berurutan. Tanpa daftar akun.
        </p>
        <div className="row">
          <Link className="btn" href="/diagnostic">Cek Kesehatan Organisasi</Link>
          <a className="btn secondary" href="#cara-kerja">Cara kerjanya</a>
        </div>
      </section>
      </div>
      </div>

      <div className="container">
      <section id="cara-kerja" aria-labelledby="h-cara">
        <h2 id="h-cara">Cara kerja</h2>
        <div className="grid cols-3">
          <div className="card"><div className="step-no">1</div><h3>Jawab</h3><p className="muted">Nilai kondisi organisasi dari 0 (belum ada) sampai 4 (dievaluasi dan diperbaiki). Jawaban tersimpan otomatis dan bisa dilanjutkan.</p></div>
          <div className="card"><div className="step-no">2</div><h3>Lihat hasil</h3><p className="muted">Skor tiap aspek, kekuatan, kelemahan, dan seberapa lengkap jawaban serta buktinya.</p></div>
          <div className="card"><div className="step-no">3</div><h3>Perbaiki</h3><p className="muted">Rekomendasi langkah awal, topik belajar, dan dokumen tata kelola yang relevan, diurutkan dari aspek terlemah.</p></div>
        </div>
      </section>

      <section aria-labelledby="h-jujur">
        <h2 id="h-jujur">Yang perlu kamu tahu</h2>
        <div className="card sky">
          <ul>
            <li>Ini penilaian mandiri. Hasilnya bergantung pada kejujuran jawabanmu.</li>
            <li>Instrumen ini milik Reformasi Organisasi (versi {instrument.version}), bukan instrumen atau skor resmi kementerian, dan belum divalidasi ahli.</li>
            <li>Pada versi ini jawabanmu hanya tersimpan di peramban perangkat ini. Tidak ada data yang dikirim ke server.</li>
          </ul>
        </div>
      </section>
    </div>
    </>
  );
}
