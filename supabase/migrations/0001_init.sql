-- Fondasi minimal: satu tabel hasil asesmen, milik pengguna masing-masing.
create table if not exists public.assessments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  org_name text not null default '' check (char_length(org_name) <= 200),
  instrument_id text not null,
  instrument_version text not null,
  responses jsonb not null,
  overall_score numeric,
  created_at timestamptz not null default now()
);
create index if not exists assessments_user_idx on public.assessments (user_id, created_at desc);

alter table public.assessments enable row level security;

create policy "baca milik sendiri" on public.assessments
  for select using (auth.uid() = user_id);
create policy "simpan milik sendiri" on public.assessments
  for insert with check (auth.uid() = user_id);
create policy "hapus milik sendiri" on public.assessments
  for delete using (auth.uid() = user_id);
-- Tidak ada policy update: hasil adalah catatan, bukan data yang diedit.
