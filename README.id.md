# Antarmuka GitHub dalam Bahasa Tionghoa Tradisional (Taiwan)

[English / All languages](README.md)

Pasang skrip pengguna ini di peramban agar navigasi, tombol, pengaturan, tanggal, dan waktu di GitHub tampil dalam bahasa Tionghoa tradisional. Skrip memakai istilah umum di Taiwan: “儲存庫” (repositori), “議題” (isu), “提取要求” (pull request), dan “工作流程” (alur kerja).

## Pemasangan dan pembaruan

1. Pasang pengelola skrip seperti [Tampermonkey][tampermonkey] atau [Violentmonkey][violentmonkey]. Pilih yang mendukung peramban Anda.
2. Buka [Pasang GitHub Tionghoa Tradisional (Taiwan)][install] dan konfirmasikan pemasangan di pengelola.
3. Muat ulang GitHub. Jika ada skrip terjemahan GitHub ke bahasa Tionghoa lain, nonaktifkan dahulu agar keduanya tidak mengubah halaman bersama-sama.

Jika skrip tidak berjalan di Chrome, Edge, atau peramban Chromium lain, periksa “Izinkan skrip pengguna” atau “Mode pengembang” di pengelolaan ekstensi. Letaknya bergantung pada peramban dan versinya.

[Pemecahan masalah pemasangan Tampermonkey][tampermonkey-help]

Repositori ini menyediakan skrip dan kamus. Jika versi Taiwan sudah terpasang, periksa pembaruan di pengelola skrip.

[Riwayat rilis][releases]

## Cakupan terjemahan

- Mendukung GitHub.com dan sebagian antarmuka Gist, GitHub Skills, GitHub Education, dan GitHub Status.
- Mencakup repositori, pencarian, isu, pull request, dan pengaturan. Teks di luar kamus tetap dalam bahasa aslinya.
- Kamus antarmuka diterapkan di peramban. Deskripsi repositori dan Gist punya tombol “Terjemahkan” sendiri. Menekannya akan mengirim deskripsi ke iFlytek Tingjian dan mengembalikan terjemahan mesin dalam bahasa Tionghoa sederhana. Fitur ini dapat dimatikan di menu skrip.

## Pelaporan dan kontribusi

Jika terjemahan janggal atau tidak ada, atau tata letak bermasalah, sertakan URL halaman, teks bahasa Inggris asli, dan usulan terjemahan. Samarkan akun dan data repositori privat pada tangkapan layar.

[Buat isu][issues]

Kamus Tionghoa tradisional dihasilkan dari [kamus sumber Tionghoa sederhana](locals.js), pengaturan istilah Taiwan di OpenCC, dan [aturan istilah proyek](t2s_rules.conf). Untuk mengubah terjemahan, sunting sumber atau aturan yang sesuai, buat ulang kamus, lalu jalankan pengujian. Diperlukan OpenCC yang mendukung kosakata Taiwan, Perl, dan Node.js.

```sh
opencc -i locals.js -o locals_zh-TW.js -c s2twp.json
perl ./script/t2s-convert.pl locals_zh-TW.js
npm ci
npm test
```

Teks menu dan notifikasi skrip ada di [main_zh-TW.user.js](main_zh-TW.user.js).

## Lisensi dan sumber

Proyek ini berasal dari [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) dan [52cik/github-hans](https://github.com/52cik/github-hans) dan menggunakan [GNU GPL v3](LICENSE.md). Dokumentasi dan sebagian penyesuaian istilah Taiwan mencakup konten buatan AI yang disiapkan oleh ap2332 dan Codex.

[tampermonkey]: https://www.tampermonkey.net/
[violentmonkey]: https://violentmonkey.github.io/
[tampermonkey-help]: https://www.tampermonkey.net/faq.php#Q209
[install]: https://github.com/ap2332/github-chinese-tc-tw/releases/latest/download/main_zh-TW.user.js
[releases]: https://github.com/ap2332/github-chinese-tc-tw/releases
[issues]: https://github.com/ap2332/github-chinese-tc-tw/issues/new/choose
