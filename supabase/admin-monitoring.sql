-- Jalankan setelah schema.sql, di Supabase SQL Editor sebagai pemilik proyek.
begin;

create table if not exists public.site_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.site_admins enable row level security;
revoke all on public.site_admins from public, anon, authenticated;

create table if not exists public.material_reads (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  material_id text not null check (material_id in (
    'karies-gigi', 'gingivitis', 'periodontitis', 'sariawan', 'bau-mulut',
    'gigi-sensitif', 'teknik-sikat-gigi', 'nutrisi-gigi', 'fluorida-topikal',
    'fissure-sealant', 'periksa-dokter-gigi', 'perawatan-karies', 'perawatan-gusi',
    'perawatan-sariawan', 'perawatan-halitosis', 'perawatan-gigi-sensitif', 'tumbuh-gigi-anak'
  )),
  read_at timestamptz not null default now(),
  primary key (user_id, material_id)
);
alter table public.material_reads enable row level security;
revoke all on public.material_reads from public, anon, authenticated;
grant select, insert (material_id) on public.material_reads to authenticated;
drop policy if exists "baca kemajuan sendiri" on public.material_reads;
create policy "baca kemajuan sendiri" on public.material_reads for select to authenticated using (auth.uid() = user_id);
drop policy if exists "catat kemajuan sendiri" on public.material_reads;
create policy "catat kemajuan sendiri" on public.material_reads for insert to authenticated with check (auth.uid() = user_id);

create index if not exists login_events_user_at on public.login_events (user_id, at desc);
create index if not exists results_user_type_at on public.results (user_id, type, at);

drop function if exists public.admin_report(text);
drop function if exists public.delete_comment(uuid, text);

create or replace function public.is_site_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.site_admins a where a.user_id = auth.uid())
$$;
revoke all on function public.is_site_admin() from public, anon, authenticated;
grant execute on function public.is_site_admin() to authenticated;

create or replace function public.admin_report() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_site_admin() then
    raise exception 'Akses admin diperlukan.' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'rows', coalesce((
      select jsonb_agg(x order by x."lastLogin" desc nulls last, x."registeredAt" desc)
      from (
        select u.id, coalesce(nullif(p.name, ''), split_part(u.email, '@', 1), 'Tanpa nama') as name,
          coalesce(u.email, '') as email, p.institution, p.city, u.created_at as "registeredAt",
          u.last_sign_in_at as "lastLogin",
          (select count(*) from public.login_events l where l.user_id = u.id) as "loginCount",
          (select jsonb_build_object('score', r.score, 'total', r.total, 'at', r.at)
            from public.results r where r.user_id = u.id and r.type = 'pretest' order by r.at, r.id limit 1) as pretest,
          (select jsonb_build_object('score', r.score, 'total', r.total, 'at', r.at)
            from public.results r where r.user_id = u.id and r.type = 'posttest' order by r.at desc, r.id desc limit 1) as posttest,
          (select count(*) from public.results r where r.user_id = u.id and r.type = 'posttest') as "posttestAttempts",
          coalesce((select jsonb_agg(jsonb_build_object('id', m.material_id, 'at', m.read_at) order by m.read_at desc)
            from public.material_reads m where m.user_id = u.id), '[]'::jsonb) as "materialsRead"
        from auth.users u left join public.profiles p on p.id = u.id
        where not exists (select 1 from public.site_admins a where a.user_id = u.id)
      ) x
    ), '[]'::jsonb),
    'loginLog', coalesce((
      select jsonb_agg(y order by y.at desc) from (
        select coalesce(nullif(p.name, ''), split_part(u.email, '@', 1), 'Tanpa nama') as name,
          coalesce(u.email, '') as email, l.at, l.provider, l.is_register as "isRegister"
        from public.login_events l
        join auth.users u on u.id = l.user_id
        left join public.profiles p on p.id = l.user_id
        where not exists (select 1 from public.site_admins a where a.user_id = l.user_id)
        order by l.at desc, l.id desc limit 300
      ) y
    ), '[]'::jsonb)
  );
end $$;
revoke all on function public.admin_report() from public, anon, authenticated;
grant execute on function public.admin_report() to authenticated;

create or replace function public.delete_comment(p_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_site_admin() then
    raise exception 'Akses admin diperlukan.' using errcode = '42501';
  end if;
  delete from public.comments where id = p_id;
end $$;
revoke all on function public.delete_comment(uuid) from public, anon, authenticated;
grant execute on function public.delete_comment(uuid) to authenticated;

commit;
