# Mengaktifkan akun admin EduKesgi

1. Di proyek Supabase situs, buka **SQL Editor** dan jalankan `admin-monitoring.sql`. Jika proyek baru belum memiliki tabel dasar, jalankan `schema.sql` terlebih dahulu. Migrasi mempertahankan data yang sudah ada dan menonaktifkan dua fungsi dengan kata sandi bersama.
2. Di **Authentication → Users**, buat akun admin khusus dengan email yang Anda kuasai. Atur kata sandi unik di dashboard, atau gunakan undangan bila pengiriman email proyek sudah terkonfigurasi. Salin **User UID** akun tersebut.
3. Jalankan SQL berikut, mengganti `UUID-AKUN-ADMIN` dengan UID dari langkah 2:

   ```sql
   insert into public.site_admins (user_id)
   values ('UUID-AKUN-ADMIN'::uuid)
   on conflict (user_id) do nothing;
   ```

4. Deploy versi frontend ini dan buka `https://DOMAIN-ANDA/admin`. Pilih **Sudah Punya Akun**, lalu masuk. Akun tanpa peran admin tidak bisa mengambil laporan, termasuk lewat API. Jangan bagikan kata sandi atau kunci Supabase privat.
5. Jika Edge Function lama (`make-server-be29dd90`) pernah di-deploy, deploy ulang dari Make settings atau nonaktifkan fungsi lama jika tidak dipakai. Versi lama memiliki endpoint laporan terpisah yang tidak ikut ditutup oleh migrasi SQL.

Untuk mencabut akses, hapus baris UID tersebut dari `public.site_admins`. Laporkan penggunaan data kepada responden dan batasi akses ke CSV karena berisi identitas dan nilai. Status materi adalah konfirmasi mandiri melalui tombol **Tandai sudah dibaca**; aktivitas sebelum fitur ini aktif tidak bisa direkonstruksi. Riwayat login menampilkan hingga 300 kejadian yang terekam oleh aplikasi; login terakhir pada ringkasan bersumber dari Supabase Auth.

## Satu kali pengisian per akun

Setelah `admin-monitoring.sql`, jalankan juga `one-attempt-per-account.sql` di SQL Editor. Skrip ini menambahkan indeks unik agar Pretest dan Posttest masing-masing hanya tercatat satu kali per akun di tingkat database (aplikasi juga sudah membatasi di antarmuka). Jika sudah ada nilai ganda pada satu akun, skrip memberi tahu agar dirapikan lebih dahulu.

## Persetujuan responden dan syarat Posttest

- Akun yang belum menyetujui akan diminta persetujuan responden (informed consent) sebelum Pretest. Waktu persetujuan tersimpan di metadata akun (`consent_at`).
- Posttest baru terbuka setelah Pretest selesai dan seluruh materi ditandai "sudah dibaca".
