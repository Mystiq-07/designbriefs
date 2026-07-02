-- ================================================================
-- Designbriefs — run this entire file in Supabase SQL Editor
-- ================================================================

-- 1. PROFILES (auto-created on sign up)
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  created_at timestamptz default now()
);

alter table profiles enable row level security;
create policy "owner can view" on profiles for select using (auth.uid() = id);
create policy "owner can update" on profiles for update using (auth.uid() = id);
create policy "owner can insert" on profiles for insert with check (auth.uid() = id);

-- Auto-create profile row when a user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- 2. BRIEFS
create table if not exists briefs (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  company_name text not null,
  company_logo_url text,
  estimated_time text,
  reference_url text,
  -- 8-section brief structure (all locked behind payment)
  the_company text,
  the_user text,
  the_problem text,
  why_it_matters text,
  your_task text,
  constraints text,
  what_good_looks_like text,
  out_of_scope text,
  -- media
  screens jsonb default '[]',    -- array of {label, url}
  resources jsonb default '[]',  -- array of {name, type, url}
  -- metadata
  brief_type text check (brief_type in ('replicate', 'one-pager', 'full-app')) not null,
  difficulty text check (difficulty in ('beginner', 'intermediate', 'advanced')) not null,
  category text not null,
  color text default '#FF6B6B',
  is_published boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table briefs enable row level security;
create policy "published briefs are public" on briefs for select using (is_published = true);
-- Admin writes handled server-side via service role (API routes)


-- 3. PURCHASES (per-brief unlock, ₹699)
create table if not exists purchases (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  brief_id uuid references briefs on delete cascade not null,
  amount integer not null default 69900,  -- in paise
  razorpay_order_id text,
  razorpay_payment_id text,
  status text check (status in ('pending', 'completed', 'failed')) default 'pending',
  created_at timestamptz default now(),
  unique(user_id, brief_id)
);

alter table purchases enable row level security;
create policy "users see own purchases" on purchases for select using (auth.uid() = user_id);
create policy "users insert own purchases" on purchases for insert with check (auth.uid() = user_id);
create policy "users update own purchases" on purchases for update using (auth.uid() = user_id);


-- 4. SUBSCRIPTIONS (monthly, ₹399 — unlocks showcase + resources)
create table if not exists subscriptions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null unique,
  plan text default 'monthly',
  amount integer not null default 39900,
  razorpay_subscription_id text,
  status text check (status in ('active', 'cancelled', 'expired')) default 'active',
  start_date timestamptz default now(),
  end_date timestamptz,
  created_at timestamptz default now()
);

alter table subscriptions enable row level security;
create policy "users see own sub" on subscriptions for select using (auth.uid() = user_id);
create policy "users insert own sub" on subscriptions for insert with check (auth.uid() = user_id);
create policy "users update own sub" on subscriptions for update using (auth.uid() = user_id);


-- 5. HELPER FUNCTIONS
create or replace function public.user_has_purchased(p_brief_id uuid)
returns boolean as $$
begin
  return exists (
    select 1 from purchases
    where user_id = auth.uid()
      and brief_id = p_brief_id
      and status = 'completed'
  );
end;
$$ language plpgsql security definer;

create or replace function public.user_has_subscription()
returns boolean as $$
begin
  return exists (
    select 1 from subscriptions
    where user_id = auth.uid()
      and status = 'active'
      and (end_date is null or end_date > now())
  );
end;
$$ language plpgsql security definer;
