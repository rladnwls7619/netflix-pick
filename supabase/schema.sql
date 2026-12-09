-- netflix-pick · Supabase schema
-- Applied 2026-12-09 to project einouywkjyiiodjwnnat (ap-northeast-2, free tier).
-- Re-runnable: everything is IF NOT EXISTS / DROP POLICY IF EXISTS guarded.

create extension if not exists pgcrypto;

-- ── tables ────────────────────────────────────────────────────────────────
create table if not exists public.title_likes (
  id         uuid primary key default gen_random_uuid(),
  title_id   text not null check (char_length(title_id) between 1 and 40),
  user_id    uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (title_id, user_id)
);

create table if not exists public.title_comments (
  id          uuid primary key default gen_random_uuid(),
  title_id    text not null check (char_length(title_id) between 1 and 40),
  user_id     uuid not null references auth.users (id) on delete cascade,
  author_name text not null default '익명' check (char_length(author_name) between 1 and 40),
  body        text not null check (char_length(body) between 1 and 200),
  created_at  timestamptz not null default now()
);

create index if not exists title_likes_title_idx    on public.title_likes (title_id);
create index if not exists title_likes_user_idx     on public.title_likes (user_id, created_at desc);
create index if not exists title_comments_title_idx on public.title_comments (title_id, created_at desc);
create index if not exists title_comments_user_idx  on public.title_comments (user_id, created_at desc);

-- ── row level security ────────────────────────────────────────────────────
alter table public.title_likes    enable row level security;
alter table public.title_comments enable row level security;

drop policy if exists "likes read all"   on public.title_likes;
drop policy if exists "likes insert own" on public.title_likes;
drop policy if exists "likes delete own" on public.title_likes;
create policy "likes read all"   on public.title_likes for select using (true);
create policy "likes insert own" on public.title_likes for insert to authenticated with check (auth.uid() = user_id);
create policy "likes delete own" on public.title_likes for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "comments read all"   on public.title_comments;
drop policy if exists "comments insert own" on public.title_comments;
drop policy if exists "comments delete own" on public.title_comments;
create policy "comments read all"   on public.title_comments for select using (true);
create policy "comments insert own" on public.title_comments for insert to authenticated
  with check (auth.uid() = user_id and char_length(body) between 1 and 200);
create policy "comments delete own" on public.title_comments for delete to authenticated using (auth.uid() = user_id);

-- ── Data API grants ───────────────────────────────────────────────────────
grant usage on schema public to anon, authenticated;
grant select on public.title_likes    to anon, authenticated;
grant select on public.title_comments to anon, authenticated;
grant insert, delete on public.title_likes    to authenticated;
grant insert, delete on public.title_comments to authenticated;
grant all on public.title_likes    to service_role;
grant all on public.title_comments to service_role;

-- ── realtime (live counts / new comments) ─────────────────────────────────
do $$
begin
  begin
    alter publication supabase_realtime add table public.title_likes;
  exception when duplicate_object then null;
  end;
  begin
    alter publication supabase_realtime add table public.title_comments;
  exception when duplicate_object then null;
  end;
end $$;
