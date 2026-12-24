# Jadwal Sholat Web Indonesia

Aplikasi HTML, CSS, dan JavaScript dari iOnline Studio. Pencarian kota, perhitungan jadwal, kalender Hijriah sipil, dan arah kiblat berjalan di peramban. Tidak ada panggilan API eksternal.

## Menjalankan aplikasi

Jalankan `python3 -m http.server 8000` dari direktori ini, lalu buka http://localhost:8000. Untuk publikasi gunakan HTTPS. Setelah service worker selesai menyimpan berkas utama, halaman dapat dimuat ulang tanpa koneksi selama cache masih tersedia.

## Memilih jadwal

Buka Pengaturan untuk mengubah metode. Pilihan disimpan di peramban. Arsip sekitar 3,5 MB hanya dimuat untuk kota pada mode auto atau static dan disimpan oleh service worker untuk penggunaan offline.

- **tiered** adalah metode bawaan. Perhitungan mengikuti algoritma [jadwal-sholat-api](https://github.com/wisya/jadwal-sholat-api) dengan koreksi elevasi dan profil kota.
- **static** menampilkan menit asli dari arsip SIHAT Kemenag untuk kota pilihan. Arsip lengkap untuk 2026–2029 dan Juni 2025. Bulan lain pada 2025 tersedia untuk 15 lokasi. Jika hari berikutnya belum tersedia, hitung mundur setelah Isya disembunyikan.
- **auto** memakai arsip jika ada dan menghitung secara lokal jika tidak tersedia.

Pilih ikon pin untuk mencari kabupaten atau kota. Tanggal dan hitung mundur mengikuti zona lokasi. Kalender Hijriah sipil dapat berbeda dari keputusan resmi.

Saat belum ada kota tersimpan, aplikasi menampilkan Jakarta sambil meminta lokasi. GPS memakai koordinat perangkat untuk perhitungan dan kiblat. Zona waktu serta estimasi elevasi berasal dari titik acuan terdekat, tanpa pemeriksaan batas administratif. Lokasi lebih dari 300 km dari semua titik diabaikan. Mode static memerlukan pilihan kota manual. Ketersediaan GPS dan sensor kompas bergantung pada perangkat dan izin pengguna.

## Memperbarui data dan menguji

Jalankan dari direktori web dengan salinan repo API di komputer yang sama.

```sh
python3 tools/sync.py ../jadwal-sholat-api
node compare.js
```

Skrip membaca data/cities.json dan data/sihat.zip tanpa jaringan. Naikkan versi CACHE di sw.js setiap merilis perubahan aset atau data. Repo API dan Node.js hanya diperlukan untuk sinkronisasi dan pengujian masing-masing.

Untuk membandingkan dengan ekspor tiered Go, jalankan `node compare.js /path/jadwal.csv`. Urutan kolom adalah id, lokasi, tanggal (YYYY-MM-DD), imsak, subuh, terbit, dhuha, dzuhur, ashar, maghrib, isya (HH:mm).

## Sumber

Koordinat dan arsip dari SIHAT Kemenag melalui jadwal-sholat-api. Kode wilayah dari [cahyadsn/wilayah](https://github.com/cahyadsn/wilayah) dengan [lisensi wilayah](data/LICENSE-wilayah.txt). Elevasi titik kota dari Copernicus DEM GLO-30.

> Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.

## Cloudflare Pages

Tempatkan index.html, privacy-policy.html, privacy-garmin.html, manifest.json, sw.js serta folder css, data, icons dan js di root deployment. Tidak perlu aturan pengalihan tambahan. PWA dibuka dari `/` dan pengaturan tersedia melalui ikon roda gigi. Tautan privasi di Pages menggunakan `/privacy-policy` dan `/privacy-garmin`.

Buka beranda saat online sampai service worker aktif. Setelah itu URL privasi dengan atau tanpa ekstensi .html juga tersedia offline. Arsip Kemenag tetap dimuat sesuai kebutuhan. Uji simulasi Pages dan server lokal dengan `python3 tools/pages.py` menggunakan Playwright dan Chromium.

## Pasang sebagai aplikasi

Gunakan HTTPS atau localhost. Browser yang mengirim `beforeinstallprompt` dapat membuka dialog pemasangan lewat tombol **Pasang Aplikasi**. Di iPhone dan iPad, tombol menampilkan panduan Bagikan → Tambah ke Layar Utama. Browser iOS biasa tidak selalu dapat mendeteksi ikon yang sudah ditambahkan. Saat aplikasi dibuka dari layar utama dalam mode standalone, pengingat disembunyikan.

Banner muncul setelah 10 detik jika instalasi tersedia. **Nanti Saja** menunda 7 hari dan tombol × menunda 30 hari pada browser tersebut. Selama jeda, tombol di pengaturan tetap tersedia jika didukung. Jalankan `python3 tools/install.py` untuk simulasi di Chromium dengan Playwright.
