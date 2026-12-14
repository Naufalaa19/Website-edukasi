-- Menjamin Pretest dan Posttest masing-masing hanya tercatat satu kali per akun.
-- Jalankan di Supabase SQL Editor. Aman dijalankan ulang.
do $$
begin
  if exists (select 1 from public.results group by user_id, type having count(*) > 1) then
    raise notice 'Ada akun dengan nilai ganda pada tipe yang sama. Rapikan dahulu (simpan satu baris per user_id dan type), lalu jalankan ulang skrip ini.';
  else
    create unique index if not exists results_one_per_type on public.results (user_id, type);
  end if;
end $$;
