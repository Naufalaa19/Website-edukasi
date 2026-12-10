-- Jalankan SEKALI di Supabase Dashboard > SQL Editor > New query > Run
-- Proyek: https://pwozdanmbcfslefkdlpa.supabase.co

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default '',
  email text not null default '',
  institution text default '',
  city text default '',
  provider text default 'email',
  created_at timestamptz not null default now()
);

create table if not exists public.login_events (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text, email text, provider text,
  is_register boolean default false,
  at timestamptz not null default now()
);

create table if not exists public.results (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text, email text,
  type text not null check (type in ('pretest','posttest')),
  score int not null, total int not null default 40,
  answers jsonb default '{}'::jsonb,
  at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.login_events enable row level security;
alter table public.results enable row level security;

drop policy if exists "profil sendiri" on public.profiles;
create policy "profil sendiri" on public.profiles for select using (auth.uid() = id);
drop policy if exists "login sendiri" on public.login_events;
create policy "login sendiri" on public.login_events for insert with check (auth.uid() = user_id);
drop policy if exists "hasil sendiri baca" on public.results;
create policy "hasil sendiri baca" on public.results for select using (auth.uid() = user_id);
drop policy if exists "hasil sendiri tulis" on public.results;
create policy "hasil sendiri tulis" on public.results for insert with check (auth.uid() = user_id);

-- Profil otomatis dibuat saat akun baru (email maupun Google)
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name, email, institution, city, provider)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1)),
    coalesce(new.email,''),
    coalesce(new.raw_user_meta_data->>'institution',''),
    coalesce(new.raw_user_meta_data->>'city',''),
    coalesce(new.raw_app_meta_data->>'provider','email')
  ) on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Laporan dan moderasi berbasis peran: lanjutkan dengan admin-monitoring.sql.

-- ─── KOMENTAR (terlihat oleh semua pengunjung) ──────────────────────────────
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  avatar text default '😊',
  message text not null,
  category text default 'Pengalaman',
  likes int not null default 0,
  replies jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.comments enable row level security;
drop policy if exists "komentar dibaca semua" on public.comments;
create policy "komentar dibaca semua" on public.comments for select using (true);
drop policy if exists "komentar ditulis semua" on public.comments;
create policy "komentar ditulis semua" on public.comments for insert
  with check (length(trim(name)) > 0 and length(trim(message)) > 0 and likes = 0);

create or replace function public.like_comment(p_id uuid, p_delta int) returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  update comments set likes = greatest(0, likes + (case when p_delta < 0 then -1 else 1 end))
  where id = p_id returning likes into n;
  return n;
end $$;

create or replace function public.reply_comment(p_id uuid, p_name text, p_message text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r jsonb;
begin
  if length(trim(coalesce(p_name,''))) = 0 or length(trim(coalesce(p_message,''))) = 0 then
    raise exception 'Nama dan balasan wajib diisi.';
  end if;
  r := jsonb_build_object('id', gen_random_uuid()::text, 'name', trim(p_name), 'message', trim(p_message), 'createdAt', now());
  update comments set replies = replies || jsonb_build_array(r) where id = p_id;
  return r;
end $$;

grant execute on function public.like_comment(uuid,int), public.reply_comment(uuid,text,text) to anon, authenticated;
