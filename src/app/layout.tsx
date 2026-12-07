import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Reformasi Organisasi", template: "%s | Reformasi Organisasi" },
  description:
    "Cek kesehatan organisasi mahasiswa Anda: asesmen terstruktur sembilan dimensi, laporan, dan rekomendasi perbaikan.",
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b2639" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <a className="skip" href="#main">Lewati ke konten utama</a>
        <header className="site">
          <div className="container">
            <Link href="/" aria-label="Reformasi Organisasi, beranda"><img src="/brand/logo-color.png" alt="Reformasi Organisasi" width={176} height={44} /></Link>
            <nav style={{ display: "flex", gap: "1rem" }}><Link href="/diagnostic">Cek Kesehatan</Link><Link href="/masuk">Masuk</Link></nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site">
          <div className="container">
            <p><span className="handle">@reformasiorganisasi</span></p>
            <p>
              Versi pengembangan awal. Skor dan rekomendasi di sini bukan penilaian resmi pemerintah atau
              perguruan tinggi, dan tidak menjamin hasil program atau seleksi apa pun.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
