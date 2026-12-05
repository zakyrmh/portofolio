# Portofolio Zaky Ramadhan

Portofolio statis Astro · [Indonesia](/) · [English](/en/)

## Pengembangan lokal

Gunakan Node `22.23.4` atau lebih baru dan pnpm `12.23.0`. Netlify menggunakan versi Node dari `.node-version` dan versi pnpm dari `package.json`. Pengujian lokal dilakukan dengan Node `26.13.1`.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm build
pnpm preview
```

Buka alamat yang dicetak oleh terminal. Kedua halaman menggunakan komponen portofolio yang sama.

## Konten

- Edit profil, label, email publik, dan media sosial di `src/data/profile.ts`.
- Edit entri keahlian, pengalaman, pendidikan, proyek, dan sertifikat di `src/content/`. Setiap entri memiliki `id` yang stabil. Isi teks lokal dalam `id` dan `en`, dan tulis tanggal sebagai `YYYY-MM`. `order` yang lebih kecil tampil lebih awal. Pengalaman dan pendidikan diurutkan berdasarkan tanggal mulai.
- Isi gambar proyek bila tersedia menggunakan `image.src` dengan path relatif ke file konten dan `image.alt` dalam kedua bahasa. Simpan gambar yang disetujui di `src/assets/`. Isi `verification` hanya untuk tautan sertifikat yang secara eksplisit disetujui. CV sumber berada di luar folder publik.
- Untuk mengatur proyek yang ditampilkan di Hero, ubah `featuredProject` agar cocok dengan ID proyek.

## Rilis Netlify

1. Setelah draf dan tampilan disetujui, isi email yang boleh ditampilkan dan set `approvedForRelease` ke `true` dalam profil.
2. Domain produksi default adalah `https://zakyr.my.id`. Jika variabel `PORTFOLIO_SITE_URL` di Netlify masih berisi alamat lama, hapus variabel itu untuk menggunakan default atau ubah nilainya ke domain produksi yang benar. Konfigurasi build adalah `pnpm build` dan direktori publikasinya `dist`.
3. Uji konfigurasi rilis lokal dengan `PORTFOLIO_RELEASE=1 pnpm build`. Build Netlify menerapkan pemeriksaan rilis secara otomatis.
4. Setelah deployment disetujui, periksa HTTPS, kedua locale, canonical, hreflang, sitemap, robots.txt, dan tautan publik. Jalankan audit Lighthouse kedua locale sesuai PRD.

Build lokal tetap dapat dibuat selama konten masih draf. Halaman draf mengirimkan metadata `noindex` dan `robots.txt` membatasi crawling. Preview draf ditujukan untuk peninjauan lokal.

## Audit simulasi rilis

Lighthouse 13.7.0 pada Chromium 158, mode mobile dengan throttling simulasi. Audit menggunakan output `pnpm build` dari salinan lokal dengan variabel Netlify, origin contoh, dan alamat email contoh.

| Locale | Performance | Accessibility | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| Indonesia | 99 | 100 | 100 | 0,91 dtk | 0,012 |
| English | 100 | 100 | 100 | 0,90 dtk | 0,021 |

Canonical, hreflang, sitemap, robots.txt, dan mailto diverifikasi pada kedua halaman. Ulangi audit pada domain produksi setelah deployment.
