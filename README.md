# Kantor AI

Visualisasi kantor 3D untuk melihat peran, status pekerjaan, dan alur serah terima dari runtime AI. Template ini menggunakan mode demo bawaan dan berfungsi sebagai dashboard baca saja.

## Jalankan

Gunakan Node.js 22 atau lebih baru. Jalankan npm start dan buka http://127.0.0.1:4173. Mode demo menghasilkan metadata contoh tanpa mengirim pesan ke agen.

## Sambungkan API

1. Salin .env.example ke .env dan isi OFFICE_STATE_URL dengan URL HTTPS endpoint telemetri milik Anda.
2. Jika endpoint butuh autentikasi, isi OFFICE_STATE_TOKEN pada .env. Token dibaca oleh server; browser hanya meminta /api/state.
3. Jalankan node --env-file=.env server.mjs.
4. Endpoint upstream perlu mengembalikan objek runtime dengan connected, observed_at (Unix detik), active_turns, workers, tasks, dan handoffs. Contoh bentuk respons dan pemetaan ada di server.mjs. Nilai phase seperti running, waiting, atau done bisa dipakai sesuai status.
5. Gunakan ID role yang ada di public/office.js dan hindari menyertakan prompt, nama pengguna, keluaran privat, atau token. Untuk penggunaan lintas jaringan, jalankan di belakang proxy autentikasi Anda.

Dashboard ini membaca status agen yang sudah berjalan. Endpoint tidak menjalankan pekerjaan baru atau mengubah konfigurasinya. Three.js disertakan dengan lisensi MIT.

## Pratinjau

![Pratinjau mode demo](preview.webp)
