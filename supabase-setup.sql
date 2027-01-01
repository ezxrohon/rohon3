create table if not exists public.page_views (
  id bigint generated always as identity primary key,
  path text not null default '/',
  referrer text,
  created_at timestamptz not null default now()
);
alter table public.page_views enable row level security;
-- Visitors may insert a minimal page-view event; they cannot read analytics.
drop policy if exists "public can record page views" on public.page_views;
create policy "public can record page views" on public.page_views for insert to anon, authenticated with check (length(path) <= 500 and (referrer is null or length(referrer) <= 2000));
-- Only authenticated users can read. Restrict dashboard access further by creating only your admin user in Supabase Auth.
drop policy if exists "authenticated admins can read page views" on public.page_views;
create policy "authenticated admins can read page views" on public.page_views for select to authenticated using (auth.uid() is not null);
