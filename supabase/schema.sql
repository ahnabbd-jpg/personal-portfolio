-- Run this script in Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.projects (id uuid primary key default gen_random_uuid(), title text not null, description text not null default '', tags text[] not null default '{}', details text not null default '', demo_url text, repo_url text, featured boolean default false, created_at timestamptz default now());
create table if not exists public.posts (id uuid primary key default gen_random_uuid(), title text not null, slug text unique not null, excerpt text not null default '', content text not null default '', category text not null default 'Article', views integer not null default 0, created_at timestamptz default now());
create table if not exists public.skills (id uuid primary key default gen_random_uuid(), name text not null, level integer default 50, created_at timestamptz default now());
create table if not exists public.messages (id uuid primary key default gen_random_uuid(), name text not null, email text not null, message text not null, is_read boolean default false, created_at timestamptz default now());
alter table public.projects enable row level security; alter table public.posts enable row level security; alter table public.skills enable row level security; alter table public.messages enable row level security;
-- Public read access for portfolio content.
create policy "Public can read projects" on public.projects for select using (true);
create policy "Public can read posts" on public.posts for select using (true);
create policy "Public can read skills" on public.skills for select using (true);
-- Authenticated admins can manage content. Create admin users only from Supabase Auth dashboard.
create policy "Admins manage projects" on public.projects for all to authenticated using (true) with check (true);
create policy "Admins manage posts" on public.posts for all to authenticated using (true) with check (true);
create policy "Admins manage skills" on public.skills for all to authenticated using (true) with check (true);
create policy "Admins manage messages" on public.messages for all to authenticated using (true) with check (true);
-- Public inserts are intentionally performed by the server API using the service role key.
