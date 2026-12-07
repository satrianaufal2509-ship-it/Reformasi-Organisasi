import type { Instrument, Question } from "./types";

type Q = Omit<Question, "dimensionId" | "allowNa"> & { allowNa?: boolean };

const q = (dimensionId: string, items: Q[]): Question[] =>
  items.map((i) => ({ allowNa: false, ...i, dimensionId }));

/**
 * Instrumen proprietary Reformasi Organisasi v0.1 (DRAFT).
 * Disusun mengikuti sembilan dimensi kapasitas Ormawa, tetapi BUKAN instrumen resmi
 * kementerian dan belum diverifikasi terhadap panduan PPK Ormawa terbaru.
 * Wajib ditinjau ahli sebelum dipakai di luar uji coba.
 */
export const instrument: Instrument = {
  id: "ormawa-capacity",
  version: "0.1.0-draft",
  status: "draft-proprietary",
  title: "Asesmen Kesehatan Organisasi Mahasiswa",
  provenance:
    "Instrumen proprietary Reformasi Organisasi, diadaptasi secara longgar dari sembilan dimensi kapasitas Ormawa. Bukan instrumen atau skor resmi pemerintah. Belum divalidasi.",
  levels: [
    { value: 0, label: "Belum ada", description: "Belum tersedia sama sekali." },
    { value: 1, label: "Informal", description: "Ada, tetapi tidak tertulis dan bergantung pada individu." },
    { value: 2, label: "Sebagian terdokumentasi", description: "Sudah ada dokumen atau aturan, tetapi belum lengkap atau belum dipakai rutin." },
    { value: 3, label: "Konsisten", description: "Dijalankan secara konsisten oleh pengurus." },
    { value: 4, label: "Dievaluasi dan diperbaiki", description: "Dijalankan, dievaluasi berkala, dan diperbaiki berdasarkan hasil evaluasi." },
  ],
  dimensions: [
    { id: "visi", name: "Visi, misi dan tujuan", short: "Visi & tujuan" },
    { id: "tata-kelola", name: "Tata kelola organisasi", short: "Tata kelola" },
    { id: "kompetensi", name: "Kompetensi dan motivasi pengurus", short: "Kompetensi" },
    { id: "program", name: "Relevansi dan pengalaman program", short: "Program" },
    { id: "sarpras", name: "Sarana dan prasarana", short: "Sarpras" },
    { id: "kolaborasi", name: "Kolaborasi", short: "Kolaborasi" },
    { id: "monev", name: "Monitoring dan evaluasi", short: "Monev" },
    { id: "keuangan", name: "Pengelolaan keuangan dan pendanaan", short: "Keuangan" },
    { id: "akuntabilitas", name: "Akuntabilitas keuangan", short: "Akuntabilitas" },
  ],
  questions: [
    ...q("visi", [
      { id: "VIS-01", indicator: "Kejelasan visi dan misi", text: "Organisasi memiliki visi dan misi tertulis yang dipahami pengurus.", explanation: "Tanyakan pada tiga pengurus berbeda; apakah jawabannya sama?", evidenceRequired: true, evidenceHint: "AD/ART atau dokumen visi-misi" },
      { id: "VIS-02", indicator: "Tujuan terukur", text: "Tujuan tahunan organisasi dirumuskan dengan target yang dapat diukur.", explanation: "Contoh: 'menambah 30 anggota aktif', bukan 'meningkatkan keaktifan'.", evidenceRequired: true, evidenceHint: "Dokumen rencana kerja tahunan" },
      { id: "VIS-03", indicator: "Keselarasan program dengan tujuan", text: "Program kerja ditelusuri kembali ke tujuan organisasi.", explanation: "Setiap program mestinya menjawab minimal satu tujuan.", evidenceRequired: false },
      { id: "VIS-04", indicator: "Sosialisasi arah organisasi", text: "Visi, misi, dan tujuan disosialisasikan kepada anggota baru.", explanation: "Misalnya melalui orientasi atau materi pengenalan organisasi.", evidenceRequired: false },
    ]),
    ...q("tata-kelola", [
      { id: "TKO-01", indicator: "Struktur dan pembagian peran", text: "Struktur kepengurusan dan uraian tugas tiap jabatan tertulis dan terbagi jelas.", explanation: "Uraian tugas mencegah tumpang tindih tanggung jawab.", evidenceRequired: true, evidenceHint: "Bagan struktur dan job description" },
      { id: "TKO-02", indicator: "Aturan internal", text: "Organisasi memiliki aturan internal (AD/ART, SOP, atau pedoman) yang dipakai dalam pengambilan keputusan.", explanation: "Dokumen yang ada tetapi tidak pernah dipakai dihitung rendah.", evidenceRequired: true, evidenceHint: "AD/ART, SOP" },
      { id: "TKO-03", indicator: "Rapat dan pencatatan keputusan", text: "Rapat pengurus berlangsung rutin dan keputusan dicatat.", explanation: "Notulensi dan daftar keputusan dapat ditelusuri kembali.", evidenceRequired: true, evidenceHint: "Notulensi tiga rapat terakhir" },
      { id: "TKO-04", indicator: "Regenerasi", text: "Terdapat mekanisme pergantian kepengurusan dan serah terima yang terencana.", explanation: "Mencakup seleksi, pelantikan, dan transfer pengetahuan.", evidenceRequired: true, evidenceHint: "Dokumen serah terima periode lalu" },
    ]),
    ...q("kompetensi", [
      { id: "KOM-01", indicator: "Pemetaan kompetensi", text: "Kompetensi dan kebutuhan pengembangan pengurus dipetakan.", explanation: "Misalnya melalui formulir kebutuhan pelatihan.", evidenceRequired: false },
      { id: "KOM-02", indicator: "Pelatihan pengurus", text: "Pengurus mengikuti pelatihan atau pembekalan sesuai perannya selama periode berjalan.", explanation: "Hitung pelatihan internal maupun eksternal.", evidenceRequired: true, evidenceHint: "Daftar hadir atau dokumentasi pelatihan" },
      { id: "KOM-03", indicator: "Motivasi dan keaktifan", text: "Sebagian besar pengurus aktif menjalankan perannya.", explanation: "Ukuran: kehadiran rapat dan penyelesaian tugas.", evidenceRequired: false },
      { id: "KOM-04", indicator: "Pembinaan oleh dosen pembina", text: "Dosen pembina terlibat dalam bimbingan terjadwal.", explanation: "Bukan sekadar tanda tangan persetujuan.", evidenceRequired: true, evidenceHint: "Catatan atau jadwal pembinaan", allowNa: true },
    ]),
    ...q("program", [
      { id: "PRG-01", indicator: "Kebutuhan sasaran", text: "Program disusun berdasarkan kebutuhan anggota atau sasaran yang diidentifikasi.", explanation: "Ada survei, diskusi, atau data pendukung.", evidenceRequired: true, evidenceHint: "Hasil survei atau kajian kebutuhan" },
      { id: "PRG-02", indicator: "Pengalaman pelaksanaan", text: "Organisasi telah melaksanakan program berskala nyata dalam dua periode terakhir.", explanation: "Program yang dilaksanakan dan didokumentasikan.", evidenceRequired: true, evidenceHint: "Laporan kegiatan" },
      { id: "PRG-03", indicator: "Keberlanjutan program", text: "Program unggulan dilanjutkan atau ditingkatkan lintas periode.", explanation: "Tidak mulai dari nol setiap pergantian pengurus.", evidenceRequired: false },
      { id: "PRG-04", indicator: "Dampak bagi sasaran", text: "Dampak program bagi peserta atau masyarakat dicatat.", explanation: "Contoh: umpan balik peserta, jumlah penerima manfaat.", evidenceRequired: true, evidenceHint: "Rekap umpan balik atau data penerima manfaat" },
    ]),
    ...q("sarpras", [
      { id: "SAR-01", indicator: "Ruang dan perlengkapan", text: "Organisasi memiliki akses memadai ke ruang kegiatan dan perlengkapan.", explanation: "Termasuk sekretariat atau ruang rapat yang bisa dipakai rutin.", evidenceRequired: false },
      { id: "SAR-02", indicator: "Inventaris", text: "Aset dan perlengkapan organisasi tercatat dalam inventaris.", explanation: "Inventaris diperbarui saat serah terima.", evidenceRequired: true, evidenceHint: "Daftar inventaris" },
      { id: "SAR-03", indicator: "Sarana digital", text: "Organisasi memiliki sarana digital untuk koordinasi dan dokumentasi (penyimpanan bersama, kanal komunikasi resmi).", explanation: "Dokumen tidak hanya tersimpan di perangkat pribadi.", evidenceRequired: false },
      { id: "SAR-04", indicator: "Pemeliharaan dan keselamatan", text: "Ada aturan penggunaan dan pemeliharaan sarana serta perhatian pada keselamatan kegiatan.", explanation: "Contoh: peminjaman alat, prosedur keselamatan acara.", evidenceRequired: false, allowNa: true },
    ]),
    ...q("kolaborasi", [
      { id: "KOL-01", indicator: "Kemitraan internal kampus", text: "Organisasi bekerja sama dengan unit kampus atau organisasi lain.", explanation: "Contoh: kegiatan bersama, dukungan fakultas.", evidenceRequired: true, evidenceHint: "Surat kerja sama atau dokumentasi kegiatan bersama" },
      { id: "KOL-02", indicator: "Kemitraan eksternal", text: "Organisasi memiliki mitra eksternal (komunitas, pemerintah daerah, lembaga, usaha).", explanation: "Kemitraan yang benar-benar berjalan, bukan sekadar kenalan.", evidenceRequired: true, evidenceHint: "MoU atau bukti kegiatan bersama", allowNa: true },
      { id: "KOL-03", indicator: "Pengelolaan mitra", text: "Daftar pemangku kepentingan dan penanggung jawab hubungan dicatat.", explanation: "Hubungan tidak hilang saat pengurus berganti.", evidenceRequired: true, evidenceHint: "Register pemangku kepentingan" },
      { id: "KOL-04", indicator: "Manfaat kolaborasi", text: "Hasil kolaborasi dievaluasi bersama mitra.", explanation: "Ada pembahasan hasil dan tindak lanjut.", evidenceRequired: false, allowNa: true },
    ]),
    ...q("monev", [
      { id: "MNV-01", indicator: "Indikator keberhasilan", text: "Setiap program memiliki indikator keberhasilan sebelum dilaksanakan.", explanation: "Ditetapkan di tahap perencanaan.", evidenceRequired: true, evidenceHint: "TOR atau proposal kegiatan" },
      { id: "MNV-02", indicator: "Pemantauan berkala", text: "Kemajuan program dipantau berkala selama pelaksanaan.", explanation: "Contoh: rapat progres mingguan.", evidenceRequired: false },
      { id: "MNV-03", indicator: "Evaluasi akhir", text: "Setiap program ditutup dengan evaluasi tertulis.", explanation: "Mencakup capaian, kendala, dan pelajaran.", evidenceRequired: true, evidenceHint: "Laporan evaluasi" },
      { id: "MNV-04", indicator: "Tindak lanjut evaluasi", text: "Hasil evaluasi dipakai untuk memperbaiki program atau keputusan berikutnya.", explanation: "Ada perubahan nyata sebagai akibat evaluasi.", evidenceRequired: false },
    ]),
    ...q("keuangan", [
      { id: "KEU-01", indicator: "Perencanaan anggaran", text: "Setiap kegiatan memiliki rencana anggaran biaya yang disetujui sebelum berjalan.", explanation: "RAB disetujui pihak yang berwenang.", evidenceRequired: true, evidenceHint: "RAB kegiatan" },
      { id: "KEU-02", indicator: "Sumber pendanaan", text: "Organisasi memiliki sumber pendanaan yang jelas dan tidak bergantung pada satu sumber saja.", explanation: "Contoh: dana kampus, iuran, sponsor, usaha.", evidenceRequired: false },
      { id: "KEU-03", indicator: "Pencatatan kas", text: "Pemasukan dan pengeluaran dicatat pada buku kas atau sistem yang rutin diperbarui.", explanation: "Catatan dibuat saat transaksi, bukan di akhir periode.", evidenceRequired: true, evidenceHint: "Buku kas" },
      { id: "KEU-04", indicator: "Pemisahan kewenangan", text: "Pengajuan, persetujuan, dan pencairan dana dipegang pihak yang berbeda.", explanation: "Mencegah satu orang menguasai seluruh alur dana.", evidenceRequired: false },
    ]),
    ...q("akuntabilitas", [
      { id: "AKU-01", indicator: "Laporan pertanggungjawaban", text: "Setiap kegiatan berdana memiliki laporan pertanggungjawaban keuangan.", explanation: "Dilengkapi bukti transaksi.", evidenceRequired: true, evidenceHint: "LPJ dan bukti transaksi" },
      { id: "AKU-02", indicator: "Ketepatan waktu pelaporan", text: "LPJ diserahkan sesuai batas waktu yang ditetapkan.", explanation: "Ukuran: proporsi LPJ tepat waktu.", evidenceRequired: true, evidenceHint: "Tanggal penyerahan LPJ" },
      { id: "AKU-03", indicator: "Transparansi kepada anggota", text: "Ringkasan keuangan disampaikan kepada anggota secara berkala.", explanation: "Contoh: laporan akhir periode dalam rapat anggota.", evidenceRequired: false },
      { id: "AKU-04", indicator: "Pemeriksaan", text: "Ada pemeriksaan atau verifikasi independen atas pembukuan (misalnya oleh pembina atau pihak kampus).", explanation: "Pemeriksa bukan bendahara itu sendiri.", evidenceRequired: true, evidenceHint: "Catatan hasil pemeriksaan", allowNa: true },
    ]),
  ],
};
