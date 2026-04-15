-- ============================================================
-- THE BESPOKE EDITORIAL — Supabase Database Schema
-- Run this in: Supabase Dashboard > SQL Editor
-- ============================================================

-- ─── Enable UUID extension ──────────────────────────────────
create extension if not exists "uuid-ossp";

-- ─── Order status enum ──────────────────────────────────────
create type order_status as enum (
  'pending',
  'processing',
  'shipped',
  'delivered',
  'cancelled'
);

-- ─── Profiles (extends auth.users) ──────────────────────────
create table if not exists profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null,
  full_name   text,
  phone       text,
  default_address text,
  default_city    text,
  created_at  timestamptz default now() not null,
  updated_at  timestamptz default now() not null
);

-- Auto-create profile on signup
create or replace function handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- ─── Orders ─────────────────────────────────────────────────
create table if not exists orders (
  id              uuid primary key default uuid_generate_v4(),
  user_id         uuid references auth.users(id) on delete set null,
  items           jsonb not null default '[]',
  total_price     numeric(10,2) not null,
  status          order_status not null default 'pending',
  payment_method  text not null default 'COD',
  shipping_name   text not null,
  shipping_phone  text not null,
  shipping_address text not null,
  shipping_city   text not null,
  notes           text,
  created_at      timestamptz default now() not null,
  updated_at      timestamptz default now() not null
);

-- Auto-update updated_at
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger orders_updated_at
  before update on orders
  for each row execute procedure update_updated_at();

-- ─── Cart Items (for authenticated users) ───────────────────
create table if not exists cart_items (
  id              uuid primary key default uuid_generate_v4(),
  user_id         uuid not null references auth.users(id) on delete cascade,
  product_id      text not null,
  product_slug    text not null,
  product_name    text not null,
  product_image   text not null,
  price           numeric(10,2) not null,
  quantity        int not null default 1 check (quantity > 0),
  selected_color  text,
  selected_size   text,
  personalization jsonb,
  created_at      timestamptz default now() not null
);

-- ─── Row Level Security (RLS) ────────────────────────────────

-- Profiles: users can only read/update their own
alter table profiles enable row level security;

create policy "profiles_select_own"
  on profiles for select
  using (auth.uid() = id);

create policy "profiles_update_own"
  on profiles for update
  using (auth.uid() = id);

-- Orders: users can only see their own orders
alter table orders enable row level security;

create policy "orders_select_own"
  on orders for select
  using (auth.uid() = user_id);

create policy "orders_insert_own"
  on orders for insert
  with check (
    auth.uid() = user_id
    or user_id is null  -- allow guest orders
  );

-- Cart items: users can only manage their own
alter table cart_items enable row level security;

create policy "cart_items_select_own"
  on cart_items for select
  using (auth.uid() = user_id);

create policy "cart_items_insert_own"
  on cart_items for insert
  with check (auth.uid() = user_id);

create policy "cart_items_update_own"
  on cart_items for update
  using (auth.uid() = user_id);

create policy "cart_items_delete_own"
  on cart_items for delete
  using (auth.uid() = user_id);

-- ─── Indexes ─────────────────────────────────────────────────
create index if not exists orders_user_id_idx on orders(user_id);
create index if not exists orders_status_idx on orders(status);
create index if not exists orders_created_at_idx on orders(created_at desc);
create index if not exists cart_items_user_id_idx on cart_items(user_id);
