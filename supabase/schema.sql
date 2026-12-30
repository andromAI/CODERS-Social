-- CODERS-SOCIAL initial schema (authentication intentionally deferred).
-- Run this once in Supabase SQL Editor. Public community access is temporary;
-- add Supabase Auth + stricter owner-based policies before opening to production.

create extension if not exists pgcrypto;

create table if not exists public.cs_posts (
  id uuid primary key default gen_random_uuid(),
  author_name text not null default 'Guest Developer',
  author_handle text not null default 'guest_dev',
  author_avatar text,
  body text not null check (char_length(body) between 1 and 5000),
  language text,
  code text,
  repository_url text,
  media_url text,
  tags text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.cs_projects (
  id uuid primary key default gen_random_uuid(),
  owner_name text not null default 'Guest Developer',
  owner_handle text not null default 'guest_dev',
  title text not null check (char_length(title) between 2 and 120),
  description text not null default '',
  repository_url text not null,
  website_url text,
  language text,
  topics text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.cs_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.cs_posts(id) on delete cascade,
  author_name text not null default 'Guest Developer',
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

create table if not exists public.cs_likes (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.cs_posts(id) on delete cascade,
  visitor_id text not null,
  created_at timestamptz not null default now(),
  unique(post_id, visitor_id)
);

create table if not exists public.cs_follows (
  id uuid primary key default gen_random_uuid(),
  follower_id text not null,
  followed_handle text not null,
  created_at timestamptz not null default now(),
  unique(follower_id, followed_handle)
);

create index if not exists cs_posts_created_at_idx on public.cs_posts(created_at desc);
create index if not exists cs_projects_created_at_idx on public.cs_projects(created_at desc);
create index if not exists cs_comments_post_id_idx on public.cs_comments(post_id, created_at);
create index if not exists cs_likes_post_id_idx on public.cs_likes(post_id);

alter table public.cs_posts enable row level security;
alter table public.cs_projects enable row level security;
alter table public.cs_comments enable row level security;
alter table public.cs_likes enable row level security;
alter table public.cs_follows enable row level security;

-- Temporary guest mode: public read and community writes.
-- This is NOT identity-secure. Replace with authenticated ownership policies later.
drop policy if exists "cs posts public read" on public.cs_posts;
create policy "cs posts public read" on public.cs_posts for select to anon, authenticated using (true);
drop policy if exists "cs posts guest create" on public.cs_posts;
create policy "cs posts guest create" on public.cs_posts for insert to anon, authenticated with check (true);

drop policy if exists "cs projects public read" on public.cs_projects;
create policy "cs projects public read" on public.cs_projects for select to anon, authenticated using (true);
drop policy if exists "cs projects guest create" on public.cs_projects;
create policy "cs projects guest create" on public.cs_projects for insert to anon, authenticated with check (true);

drop policy if exists "cs comments public read" on public.cs_comments;
create policy "cs comments public read" on public.cs_comments for select to anon, authenticated using (true);
drop policy if exists "cs comments guest create" on public.cs_comments;
create policy "cs comments guest create" on public.cs_comments for insert to anon, authenticated with check (true);

drop policy if exists "cs likes public read" on public.cs_likes;
create policy "cs likes public read" on public.cs_likes for select to anon, authenticated using (true);
drop policy if exists "cs likes guest create" on public.cs_likes;
create policy "cs likes guest create" on public.cs_likes for insert to anon, authenticated with check (true);
drop policy if exists "cs likes guest delete" on public.cs_likes;
create policy "cs likes guest delete" on public.cs_likes for delete to anon, authenticated using (true);

drop policy if exists "cs follows public read" on public.cs_follows;
create policy "cs follows public read" on public.cs_follows for select to anon, authenticated using (true);
drop policy if exists "cs follows guest create" on public.cs_follows;
create policy "cs follows guest create" on public.cs_follows for insert to anon, authenticated with check (true);
drop policy if exists "cs follows guest delete" on public.cs_follows;
create policy "cs follows guest delete" on public.cs_follows for delete to anon, authenticated using (true);

-- Public media bucket for post images. Do not upload private or sensitive files here.
insert into storage.buckets (id, name, public)
values ('cs-post-media', 'cs-post-media', true)
on conflict (id) do nothing;

drop policy if exists "cs media public read" on storage.objects;
create policy "cs media public read" on storage.objects for select to anon, authenticated
using (bucket_id = 'cs-post-media');
drop policy if exists "cs media guest upload" on storage.objects;
create policy "cs media guest upload" on storage.objects for insert to anon, authenticated
with check (bucket_id = 'cs-post-media');

-- Explicit table grants for the temporary guest mode policies above.
grant select, insert on public.cs_posts to anon, authenticated;
grant select, insert on public.cs_projects to anon, authenticated;
grant select, insert on public.cs_comments to anon, authenticated;
grant select, insert, delete on public.cs_likes to anon, authenticated;
grant select, insert, delete on public.cs_follows to anon, authenticated;
