-- EcoYard Planner — Initial Schema
-- Run this in your Supabase SQL editor or via `supabase db push`

-- ============================================================
-- users (extends auth.users)
-- ============================================================
create table public.users (
  id         uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

-- Create a user row automatically when someone signs up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.users (id, display_name)
  values (new.id, new.raw_user_meta_data ->> 'display_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- yards
-- ============================================================
create table public.yards (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.users(id) on delete cascade,
  name           text not null,
  location_json  jsonb not null default '{}',  -- { lat, lng, address }
  zone           text,
  size_json      jsonb not null default '{}',  -- { width, height, unit }
  conditions_json jsonb not null default '{}', -- { sunExposure, soilType, moisture }
  goals          text[] not null default '{}',
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create index yards_user_id_idx on public.yards(user_id);

-- Auto-update updated_at
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger yards_updated_at
  before update on public.yards
  for each row execute procedure public.set_updated_at();

-- ============================================================
-- plant_placements
-- ============================================================
create table public.plant_placements (
  id         uuid primary key default gen_random_uuid(),
  yard_id    uuid not null references public.yards(id) on delete cascade,
  plant_id   text not null,  -- references plants.json id
  x_pct      real not null default 0,   -- 0–100 % of yard width
  y_pct      real not null default 0,   -- 0–100 % of yard height
  notes      text,
  date_added date not null default current_date
);

create index plant_placements_yard_id_idx on public.plant_placements(yard_id);

-- ============================================================
-- saved_plans
-- ============================================================
create table public.saved_plans (
  id           uuid primary key default gen_random_uuid(),
  yard_id      uuid not null references public.yards(id) on delete cascade,
  plan_json    jsonb not null,
  generated_at timestamptz not null default now()
);

create index saved_plans_yard_id_idx on public.saved_plans(yard_id);

-- ============================================================
-- Row Level Security
-- ============================================================
alter table public.users enable row level security;
alter table public.yards enable row level security;
alter table public.plant_placements enable row level security;
alter table public.saved_plans enable row level security;

-- users: only the owner can read/update their own row
create policy "users: own row" on public.users
  for all using (auth.uid() = id);

-- yards: only the owner
create policy "yards: own yards" on public.yards
  for all using (auth.uid() = user_id);

-- plant_placements: via yard ownership
create policy "placements: own yard" on public.plant_placements
  for all using (
    exists (
      select 1 from public.yards where id = yard_id and user_id = auth.uid()
    )
  );

-- saved_plans: via yard ownership
create policy "plans: own yard" on public.saved_plans
  for all using (
    exists (
      select 1 from public.yards where id = yard_id and user_id = auth.uid()
    )
  );
