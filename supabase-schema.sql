-- CONECTADOS — armazenamento privado dos dados de estudo por usuário.
create table if not exists public.user_study_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.user_study_data enable row level security;
revoke all on public.user_study_data from anon;
grant select, insert, update, delete on public.user_study_data to authenticated;
drop policy if exists "Users can read own study data" on public.user_study_data;
create policy "Users can read own study data" on public.user_study_data for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users can insert own study data" on public.user_study_data;
create policy "Users can insert own study data" on public.user_study_data for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Users can update own study data" on public.user_study_data;
create policy "Users can update own study data" on public.user_study_data for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users can delete own study data" on public.user_study_data;
create policy "Users can delete own study data" on public.user_study_data for delete to authenticated using (auth.uid() = user_id);
