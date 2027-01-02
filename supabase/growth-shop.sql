-- Braganda Growth Shop: orders and questionnaires.
-- Run once: Supabase dashboard > SQL Editor > New query > paste > Run. Safe to run again.

create table if not exists public.growth_shop_orders (
  id uuid primary key default gen_random_uuid(),
  stripe_session_id text not null unique,
  stripe_payment_intent text,
  service_slug text not null,
  email text not null,
  name text,
  phone text,
  business_name text,
  website text,
  amount_total integer not null,             -- pence paid at checkout
  balance_due integer not null default 0,    -- pence to invoice on completion
  mode text not null check (mode in ('test', 'live')),
  attribution jsonb not null default '{}',   -- utm_source, utm_campaign and so on
  terms_version text,
  -- Edit this one yourself as work progresses.
  status text not null default 'paid' check (status in ('paid', 'in_progress', 'delivered', 'refunded')),
  confirmation_sent_at timestamptz,
  owner_notified_at timestamptz,
  sheet_logged_at timestamptz,
  n8n_notified_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.growth_shop_orders add column if not exists phone text;

create table if not exists public.growth_shop_onboarding (
  stripe_session_id text primary key,
  service_slug text not null,
  answers jsonb not null,
  submitted_at timestamptz not null default now()
);

-- Row level security with no policies: only the server's service-role key can read or write.
alter table public.growth_shop_orders enable row level security;
alter table public.growth_shop_onboarding enable row level security;
