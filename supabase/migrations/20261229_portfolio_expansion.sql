-- Portfolio expansion migration (safe to run more than once).
alter table public.projects add column if not exists slug text;
alter table public.projects add column if not exists image_url text;
alter table public.projects add column if not exists architecture text not null default '';
alter table public.projects add column if not exists challenges text not null default '';
alter table public.projects add column if not exists views integer not null default 0;
alter table public.projects add column if not exists published boolean not null default true;
update public.projects set slug = trim(both '-' from regexp_replace(lower(title), '[^a-z0-9]+', '-', 'g')) where slug is null or slug = '';
create unique index if not exists projects_slug_unique on public.projects(slug);

alter table public.posts add column if not exists cover_url text;
alter table public.posts add column if not exists published boolean not null default true;
create index if not exists posts_published_created_idx on public.posts(published, created_at desc);

create table if not exists public.timeline (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('experience','education')),
  title text not null,
  organization text not null default '',
  start_date text not null default '',
  end_date text not null default '',
  details text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  person text not null,
  role text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.page_views (
  id bigint generated always as identity primary key,
  path text not null,
  visitor_hash text not null,
  viewed_on date not null default current_date,
  created_at timestamptz not null default now(),
  unique(path, visitor_hash, viewed_on)
);
create index if not exists page_views_viewed_on_idx on public.page_views(viewed_on desc);

alter table public.timeline enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;
alter table public.page_views enable row level security;

drop policy if exists "Public can read timeline" on public.timeline;
create policy "Public can read timeline" on public.timeline for select using (true);
drop policy if exists "Admins manage timeline" on public.timeline;
create policy "Admins manage timeline" on public.timeline for all to authenticated using (true) with check (true);
drop policy if exists "Public can read services" on public.services;
create policy "Public can read services" on public.services for select using (true);
drop policy if exists "Admins manage services" on public.services;
create policy "Admins manage services" on public.services for all to authenticated using (true) with check (true);
drop policy if exists "Public can read testimonials" on public.testimonials;
create policy "Public can read testimonials" on public.testimonials for select using (true);
drop policy if exists "Admins manage testimonials" on public.testimonials;
create policy "Admins manage testimonials" on public.testimonials for all to authenticated using (true) with check (true);
drop policy if exists "Admins read page views" on public.page_views;
create policy "Admins read page views" on public.page_views for select to authenticated using (true);

create or replace function public.increment_post_view(post_slug text)
returns void
language sql
security definer
set search_path = public
as $$
  update public.posts set views = views + 1
  where slug = post_slug and published = true;
$$;
grant execute on function public.increment_post_view(text) to anon, authenticated;
