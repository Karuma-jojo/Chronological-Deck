-- A dedicated journal per signed-in learner. Apply once in the existing Supabase project.
create table public.spire_foundations (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null check(jsonb_typeof(state) = 'object'),
  archive jsonb not null check(jsonb_typeof(archive) = 'object'),
  version integer not null default 1 check(version > 0)
);
alter table public.spire_foundations enable row level security;
revoke all privileges on public.spire_foundations from public, anon, authenticated;
grant select, insert on public.spire_foundations to authenticated;
grant update(state,version) on public.spire_foundations to authenticated;
create policy read_own_foundations on public.spire_foundations for select to authenticated
  using ((select auth.uid())=user_id);
create policy create_own_foundations on public.spire_foundations for insert to authenticated
  with check ((select auth.uid())=user_id);
create policy update_own_foundations on public.spire_foundations for update to authenticated
  using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
