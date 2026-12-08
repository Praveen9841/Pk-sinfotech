-- Run this SQL in your Supabase project's SQL Editor

create table if not exists public.page_visits (
  id bigint generated always as identity primary key,
  path text not null default '/',
  session_id text not null,
  referrer text,
  user_agent text,
  created_at timestamptz not null default now()
);

create index if not exists idx_page_visits_created_at on public.page_visits (created_at desc);
create index if not exists idx_page_visits_session_id on public.page_visits (session_id);

create table if not exists public.cart_events (
  id bigint generated always as identity primary key,
  session_id text not null,
  item_id text not null,
  item_name text not null,
  price_label text,
  action text not null check (action in ('add', 'remove', 'clear')),
  created_at timestamptz not null default now()
);

create index if not exists idx_cart_events_created_at on public.cart_events (created_at desc);
create index if not exists idx_cart_events_session_id on public.cart_events (session_id);

-- Lock down direct public access; only Vercel serverless functions with service_role key write/read
alter table public.page_visits enable row level security;
alter table public.cart_events enable row level security;
