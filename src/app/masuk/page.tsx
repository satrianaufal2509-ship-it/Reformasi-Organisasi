"use client";

import { useState } from "react";
import { getSupabase } from "@/lib/supabase/client";

export default function Masuk() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const supabase = getSupabase();

  if (!supabase) {
    return (
      <div className="container">
        <h1>Masuk</h1>
        <div className="card sky">
          <p>Akun belum diaktifkan di versi ini. Kamu tetap bisa memakai Cek Kesehatan tanpa akun; jawaban tersimpan di perangkat ini.</p>
        </div>
      </div>
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const { error } = await supabase!.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/diagnostic/hasil` },
    });
    setStatus(error ? "error" : "sent");
  }

  return (
    <div className="container">
      <h1>Masuk</h1>
      <p className="lead">Kami kirim tautan masuk ke email kamu. Tanpa kata sandi.</p>
      <form onSubmit={submit} className="card">
        <label htmlFor="email"><strong>Email</strong></label>
        <input id="email" type="email" required autoComplete="email" value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", width: "100%", minHeight: 48, margin: ".5rem 0 1rem", padding: ".6rem 1rem", borderRadius: 999, border: "2px solid var(--color-border)", font: "inherit" }} />
        <button className="btn" type="submit" disabled={status === "sending"}>Kirim tautan masuk</button>
        <p role="status" className="muted">
          {status === "sent" && "Tautan terkirim. Cek email kamu."}
          {status === "error" && "Gagal mengirim tautan. Periksa email lalu coba lagi."}
        </p>
      </form>
    </div>
  );
}
