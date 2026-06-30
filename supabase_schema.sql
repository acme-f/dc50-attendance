-- Run this in Supabase: Project > SQL Editor > New query > paste this > Run

create table sessions (
  id uuid primary key default gen_random_uuid(),
  week_label text not null,
  token text not null unique,
  is_open boolean not null default true,
  created_at timestamptz not null default now()
);

create table attendance (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references sessions(id) on delete cascade,
  sap_code text not null,
  timestamp timestamptz not null default now()
);

-- Speeds up lookups by SAP code and prevents exact duplicate rows per session
create index idx_attendance_sap on attendance(sap_code);
create unique index idx_attendance_unique on attendance(session_id, sap_code);

-- Row Level Security: block all direct public access.
-- Our Next.js API routes use the SERVICE ROLE key (which bypasses RLS),
-- so the app keeps working — but nobody can query the database directly
-- from a browser using the public key.
alter table sessions enable row level security;
alter table attendance enable row level security;
