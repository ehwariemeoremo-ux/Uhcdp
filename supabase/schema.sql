-- UTCDP (Uherevie Trust Community Development Project Platform)
-- Run this in the Supabase SQL editor once, after creating your project.

-- 1. PROFILES — one row per login, linked to Supabase's built-in auth.users.
-- role is one of: ADMIN, BOT_CHAIR, CMC, PMU, EMC_SEC, EMC_FIN, BOT_AUDIT
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null,
  role text not null check (role in ('ADMIN','BOT_CHAIR','CMC','PMU','EMC_SEC','EMC_FIN','BOT_AUDIT')),
  created_at timestamptz default now()
);

-- 2. PROJECTS
create table projects (
  id bigint generated always as identity primary key,
  title text not null,
  description text,
  community text,
  budget numeric not null default 0,
  allocated_budget numeric not null default 0,
  disbursed numeric not null default 0,
  status text not null default 'DRAFT' check (status in
    ('DRAFT','SUBMITTED','UNDER_REVIEW_FINANCE_LEGAL','UNDER_REVIEW_EMC_FINAL','APPROVED','REJECTED','IN_PROGRESS','COMPLETED')),
  originator_id uuid references profiles(id),
  created_at timestamptz default now()
);

-- 3. TECHNICAL DETAILS (one per project)
create table technical_details (
  project_id bigint primary key references projects(id) on delete cascade,
  scope text, summary text, timeline_months text, risks text, assumptions text
);

-- 4. MILESTONES
create table milestones (
  id bigint generated always as identity primary key,
  project_id bigint references projects(id) on delete cascade,
  title text not null,
  start_date date, end_date date,
  weight numeric not null,
  progress text not null default 'Not Started' check (progress in ('Not Started','In Progress','Completed')),
  created_at timestamptz default now()
);

create table milestone_updates (
  id bigint generated always as identity primary key,
  milestone_id bigint references milestones(id) on delete cascade,
  status text not null, note text, logged_at timestamptz default now()
);

-- 5. DOCUMENTS
create table documents (
  id bigint generated always as identity primary key,
  project_id bigint references projects(id) on delete cascade,
  name text not null, description text, uploaded_at timestamptz default now()
);

-- 6. COMPLIANCE RECORDS
create table compliance_records (
  id bigint generated always as identity primary key,
  project_id bigint references projects(id) on delete cascade,
  category text, title text, details text,
  status text default 'VERIFIED', date_verified date default current_date
);

-- 7. RED FLAGS
create table red_flags (
  id bigint generated always as identity primary key,
  project_id bigint references projects(id) on delete cascade,
  category text, severity text check (severity in ('Low','Medium','High')),
  reason text, flagged_at timestamptz default now()
);

-- 8. TRACEABILITY LOG — every action, on every project, by everyone
create table traceability_log (
  id bigint generated always as identity primary key,
  project_id bigint references projects(id) on delete cascade,
  actor_id uuid references profiles(id),
  actor_role text,
  action text,
  note text,
  logged_at timestamptz default now()
);

-- ============ ROW LEVEL SECURITY ============
alter table profiles enable row level security;
alter table projects enable row level security;
alter table technical_details enable row level security;
alter table milestones enable row level security;
alter table milestone_updates enable row level security;
alter table documents enable row level security;
alter table compliance_records enable row level security;
alter table red_flags enable row level security;
alter table traceability_log enable row level security;

-- Helper: read the caller's role
create or replace function my_role() returns text as $$
  select role from profiles where id = auth.uid();
$$ language sql stable security definer;

-- Everyone logged in can read their own profile; Admin can read all
create policy "read own profile" on profiles for select using (id = auth.uid() or my_role() = 'ADMIN');
create policy "admin manages profiles" on profiles for all using (my_role() = 'ADMIN');

-- All authenticated roles can read projects (dashboards filter client-side by status)
create policy "read projects" on projects for select using (auth.role() = 'authenticated');
-- CMC can create projects; every role can update projects relevant to their stage
-- (kept permissive at the DB layer — the UI enforces which buttons appear per role;
--  tighten with per-status policies once your workflow is finalised)
create policy "authenticated write projects" on projects for insert with check (auth.role() = 'authenticated');
create policy "authenticated update projects" on projects for update using (auth.role() = 'authenticated');

create policy "read child tables" on technical_details for select using (auth.role() = 'authenticated');
create policy "write child tables" on technical_details for all using (auth.role() = 'authenticated');

create policy "read milestones" on milestones for select using (auth.role() = 'authenticated');
create policy "write milestones" on milestones for all using (auth.role() = 'authenticated');

create policy "read milestone_updates" on milestone_updates for select using (auth.role() = 'authenticated');
create policy "write milestone_updates" on milestone_updates for all using (auth.role() = 'authenticated');

create policy "read documents" on documents for select using (auth.role() = 'authenticated');
create policy "write documents" on documents for all using (auth.role() = 'authenticated');

create policy "read compliance" on compliance_records for select using (auth.role() = 'authenticated');
create policy "write compliance" on compliance_records for all using (auth.role() = 'authenticated');

create policy "read flags" on red_flags for select using (auth.role() = 'authenticated');
create policy "write flags" on red_flags for all using (auth.role() = 'authenticated');

create policy "read log" on traceability_log for select using (auth.role() = 'authenticated');
create policy "write log" on traceability_log for all using (auth.role() = 'authenticated');
