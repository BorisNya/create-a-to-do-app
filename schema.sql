-- Schéma PostgreSQL / Supabase pour MédiGest SaaS
-- Copiez et exécutez ce script dans Supabase > SQL Editor

create table if not exists public.hospitals (
  id text primary key,
  name text not null,
  finess text,
  siret text,
  city text,
  address text,
  phone text,
  plan text default 'Pro',
  monthly_fee integer default 1290,
  status text default 'Actif',
  total_beds integer default 100,
  created_at text
);

create table if not exists public.users (
  id text primary key,
  name text not null,
  email text not null unique,
  password text not null,
  role text not null,
  hospital_id text,
  service_id text,
  staff_id text,
  phone text,
  active boolean default true
);

create table if not exists public.services (
  id text primary key,
  hospital_id text not null,
  name text not null,
  code text not null,
  building text,
  beds_capacity integer default 20,
  head_staff_id text,
  status text default 'Opérationnel',
  description text
);

create table if not exists public.staff (
  id text primary key,
  hospital_id text not null,
  service_id text,
  name text not null,
  role text not null,
  specialty text,
  phone text,
  email text,
  availability text default 'En service',
  is_service_head boolean default false,
  user_id text
);

create table if not exists public.patients (
  id text primary key,
  hospital_id text not null,
  service_id text,
  doctor_id text,
  dossier text not null,
  name text not null,
  age integer default 0,
  gender text,
  blood_group text,
  phone text,
  status text default 'En consultation',
  admission_date text,
  diagnosis text
);

create table if not exists public.appointments (
  id text primary key,
  hospital_id text not null,
  service_id text,
  patient_id text not null,
  doctor_id text,
  date text not null,
  time text not null,
  reason text,
  status text default 'Planifié'
);

create table if not exists public.beds (
  id text primary key,
  hospital_id text not null,
  service_id text,
  code text not null,
  status text default 'Disponible',
  patient_id text
);

-- Politiques d'accès API REST (Anon Key) pour démarrage immédiat.
-- Pour une mise en production stricte, activez Supabase Auth et restreignez les politiques RLS par hospital_id.
alter table public.hospitals enable row level security;
alter table public.users enable row level security;
alter table public.services enable row level security;
alter table public.staff enable row level security;
alter table public.patients enable row level security;
alter table public.appointments enable row level security;
alter table public.beds enable row level security;

drop policy if exists "Accès API MédiGest hospitals" on public.hospitals;
create policy "Accès API MédiGest hospitals" on public.hospitals for all using (true) with check (true);

drop policy if exists "Accès API MédiGest users" on public.users;
create policy "Accès API MédiGest users" on public.users for all using (true) with check (true);

drop policy if exists "Accès API MédiGest services" on public.services;
create policy "Accès API MédiGest services" on public.services for all using (true) with check (true);

drop policy if exists "Accès API MédiGest staff" on public.staff;
create policy "Accès API MédiGest staff" on public.staff for all using (true) with check (true);

drop policy if exists "Accès API MédiGest patients" on public.patients;
create policy "Accès API MédiGest patients" on public.patients for all using (true) with check (true);

drop policy if exists "Accès API MédiGest appointments" on public.appointments;
create policy "Accès API MédiGest appointments" on public.appointments for all using (true) with check (true);

drop policy if exists "Accès API MédiGest beds" on public.beds;
create policy "Accès API MédiGest beds" on public.beds for all using (true) with check (true);
