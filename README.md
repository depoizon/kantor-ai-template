# Kantor AI

Dashboard kantor 3D untuk melihat peran agen, status pengerjaan, dan serah terima tugas. Dashboard membaca telemetri dari runtime AI yang sudah berjalan.

![Tampilan kantor 3D dengan ruangan dan panel peran dalam mode demo](preview.webp)

## Coba mode demo

1. Gunakan Node.js 22 atau lebih baru, lalu buka terminal di folder repo.
2. Jalankan `npm start` dan buka `http://127.0.0.1:4173`.
3. Di panel peran, cari Designer berstatus berjalan dan Manager berstatus selesai. Untuk memeriksa data di balik tampilan, buka `http://127.0.0.1:4173/api/state`.

Mode demo memakai metadata contoh. Ketika siap memakai telemetri sendiri, isi konfigurasi berikut.

## Hubungkan telemetri milik Anda

1. Salin `.env.example` menjadi `.env`.
2. Isi `OFFICE_STATE_URL` dengan alamat HTTPS dari endpoint telemetri Anda. Isi `OFFICE_STATE_TOKEN` jika endpoint memakai autentikasi Bearer. Simpan token di server.
3. Jalankan `node --env-file=.env server.mjs`. Periksa `/api/state` terlebih dahulu, lalu buka dashboard.
4. Jika `/api/state` mengembalikan HTTP 502, periksa alamat, token, koneksi, dan struktur respons upstream.

Contoh respons yang dibaca server.

```json
{
  "runtime": {
    "connected": true,
    "observed_at": 1780000000,
    "active_turns": 1,
    "workers": [{ "to": "designer", "phase": "running" }],
    "tasks": [{ "role": "manager", "phase": "done" }],
    "handoffs": []
  }
}
```

Isi `observed_at` dengan waktu pembacaan dalam Unix detik. Daftar ID peran dan status yang diterima ada di `server.mjs`. Kirim metadata peran dan status saja. Untuk membuka dashboard lintas jaringan, gunakan proxy dengan autentikasi. Three.js disertakan dengan lisensi MIT.
