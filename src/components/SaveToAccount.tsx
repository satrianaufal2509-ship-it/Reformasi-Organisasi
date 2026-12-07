"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase/client";
import { instrument } from "@/lib/diagnostic/instrument";
import type { DiagnosticState } from "@/lib/diagnostic/storage";

export function SaveToAccount({ state, overall }: { state: DiagnosticState; overall: number | null }) {
  const supabase = getSupabase();
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSignedIn(!!data.session));
  }, [supabase]);

  if (!supabase) return null;

  async function save() {
    setStatus("saving");
    const { data } = await supabase!.auth.getUser();
    if (!data.user) return setStatus("error");
    const { error } = await supabase!.from("assessments").insert({
      user_id: data.user.id,
      org_name: state.orgName ?? "",
      instrument_id: instrument.id,
      instrument_version: instrument.version,
      responses: state.responses,
      overall_score: overall,
    });
    setStatus(error ? "error" : "saved");
  }

  return (
    <div className="card sky no-print">
      {signedIn ? (
        <>
          <button className="btn" onClick={save} disabled={status === "saving"}>Simpan ke akun</button>
          <p role="status" className="muted">
            {status === "saved" && "Tersimpan di akunmu."}
            {status === "error" && "Gagal menyimpan. Coba lagi."}
          </p>
        </>
      ) : (
        <p>Mau menyimpan hasil ini di akun? <Link href="/masuk">Masuk dengan email</Link>. Tanpa akun pun hasilmu tetap ada di perangkat ini.</p>
      )}
    </div>
  );
}
