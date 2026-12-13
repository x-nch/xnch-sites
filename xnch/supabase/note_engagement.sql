-- Note engagement: likes + comments for research notes (/perspectives/*).
-- Run once in the Supabase dashboard (SQL editor) for the x-nch project.
-- The site uses the anon key client-side, so access is governed entirely by RLS.

create table if not exists public.note_likes (
  slug text not null,
  visitor_id uuid not null,
  created_at timestamptz not null default now(),
  primary key (slug, visitor_id)
);

create table if not exists public.note_comments (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  name text not null check (char_length(name) between 1 and 80),
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now(),
  approved boolean not null default true
);

create index if not exists note_comments_slug_idx on public.note_comments (slug, created_at desc);

alter table public.note_likes enable row level security;
alter table public.note_comments enable row level security;

-- Likes: readable (for counts), insertable once per visitor by primary key.
drop policy if exists "likes are readable" on public.note_likes;
create policy "likes are readable" on public.note_likes for select using (true);

drop policy if exists "anyone can like" on public.note_likes;
create policy "anyone can like" on public.note_likes for insert with check (true);

-- Comments: anon reads approved ones and can only insert approved rows.
drop policy if exists "approved comments are readable" on public.note_comments;
create policy "approved comments are readable" on public.note_comments
  for select using (approved = true);

drop policy if exists "anyone can comment" on public.note_comments;
create policy "anyone can comment" on public.note_comments
  for insert with check (approved = true);
