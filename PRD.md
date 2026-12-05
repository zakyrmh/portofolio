# PRD — Personal Portfolio Website

**Versi:** 1.0 | **Scope:** MVP | **Status:** Siap implementasi, dengan aset dan referensi visual menyusul

## 1. Product overview

Website portofolio pribadi untuk menampilkan profil, kemampuan, pengalaman, pendidikan, proyek, pencapaian, sertifikat, dan kontak dalam satu URL utama. Website dibangun sebagai situs statis menggunakan Astro, dengan konten lokal dan tanpa backend, database, atau CMS.

### Problem statement
Informasi profesional dan bukti kompetensi yang tersebar menyulitkan rekruter dan calon klien memahami profil pemilik portofolio. Website harus menyatukan informasi tersebut secara cepat, mudah dinavigasi, dan mudah diperbarui.

### Objectives
- Menyediakan profil profesional yang mudah dipahami dan dibagikan.
- Menampilkan karya dan bukti kompetensi secara kredibel.
- Memudahkan pengunjung menghubungi pemilik.
- Menyediakan pengalaman bilingual, responsif, dan ramah mesin pencari.
- Meminimalkan biaya operasional dan kompleksitas pemeliharaan.

## 2. Target pengguna

- **Pemilik:** mengelola konten melalui file lokal dan melakukan deployment ulang.
- **Rekruter:** meninjau profil, pengalaman, pendidikan, keterampilan, dan proyek.
- **Calon klien atau kolaborator:** mengevaluasi karya dan menemukan kanal kontak.

## 3. Scope

### In scope
Single-page portfolio dengan delapan section, bahasa Indonesia dan Inggris, light/dark/system theme, animasi minimal, navigasi anchor, sertifikat, metadata SEO, serta deployment Netlify.

### Out of scope
Backend, database, CMS, autentikasi, dashboard admin, blog, halaman detail proyek, formulir kontak, API pihak ketiga untuk pengiriman pesan, analytics, dan integrasi GitHub otomatis. Tidak ada fitur tambahan tanpa persetujuan pemilik.

## 4. User flow

1. Pengunjung membuka URL utama atau URL bahasa Inggris.
2. Hero memperkenalkan pemilik dan menyediakan CTA menuju Projects dan Contact.
3. Pengunjung menggulir atau menggunakan navigasi anchor untuk melihat section.
4. Pengunjung dapat mengganti bahasa atau tema kapan saja.
5. Pengunjung membuka tautan proyek, sertifikat, atau kanal kontak jika tersedia.
6. Kontak dilakukan melalui aplikasi email atau platform sosial eksternal.

## 5. Functional requirements

Seluruh requirement berikut wajib untuk MVP, kecuali field konten yang ditandai opsional.

| ID | Section / fitur | Requirement dan acceptance criteria |
|---|---|---|
| FR-01 | Hero | Nama, headline profesional, ringkasan singkat, CTA Projects dan Contact tampil; CTA menuju anchor yang benar. Foto opsional. |
| FR-02 | About | Menampilkan biografi, minat profesional, dan fokus keahlian dalam bahasa aktif. |
| FR-03 | Skills | Menampilkan keterampilan dalam kategori yang relevan; tidak menggunakan persentase kemampuan yang tidak terverifikasi. |
| FR-04 | Experience | Menampilkan peran, organisasi, periode, dan deskripsi kontribusi; urutan terbaru dahulu. |
| FR-05 | Education | Menampilkan institusi, program studi, periode, dan informasi relevan. |
| FR-06 | Projects | Menampilkan judul, ringkasan masalah/solusi, kontribusi, teknologi, serta hasil jika tersedia. Gambar, demo, dan repository bersifat opsional. Detail ringkas tetap berada pada halaman yang sama. |
| FR-07 | Achievements | Menampilkan pencapaian dan sertifikat dengan judul, penerbit/penyelenggara, tanggal jika tersedia, dan tautan verifikasi atau dokumen jika diizinkan. Tidak membuat halaman sertifikat terpisah. |
| FR-08 | Contact | Menampilkan alamat email publik dan tautan sosial yang diberikan pemilik. Email menggunakan mailto; tidak ada form atau layanan pengiriman pesan. |
| FR-09 | Navigation | Semua section memiliki ID unik dan anchor yang konsisten pada kedua bahasa. Navigasi dapat digunakan dengan keyboard dan perangkat mobile. |
| FR-10 | Language | Semua konten dan label UI tersedia dalam Indonesia dan Inggris. Pergantian bahasa menuju versi section yang sama bila anchor tersedia. Tidak ada campuran bahasa yang tidak disengaja. |
| FR-11 | Theme | Pengunjung dapat memilih Light, Dark, atau System. Default mengikuti sistem; pilihan eksplisit bertahan setelah reload dan pergantian bahasa. System merespons perubahan preferensi OS. |
| FR-12 | Content | Pemilik dapat memperbarui konten lokal tanpa mengubah komponen presentasi untuk setiap entri baru. Build memvalidasi struktur konten yang menggunakan schema. |

## 6. Content requirements

| Konten | Data utama |
|---|---|
| Profile | Nama, headline, bio, email publik, social links, foto opsional |
| Skills | Nama kategori, daftar skill |
| Experience | Organisasi, peran, tanggal mulai/akhir atau status aktif, deskripsi |
| Education | Institusi, program, periode, deskripsi opsional |
| Projects | ID stabil, judul, ringkasan, kontribusi, teknologi, hasil/gambar/tautan opsional |
| Achievements | ID stabil, jenis (achievement/certificate), judul, penerbit, tanggal dan tautan opsional |

Konten naratif tersedia dalam kedua bahasa; data faktual seperti tanggal, nama institusi, dan URL dapat digunakan bersama. Jangan mengarang pengalaman, sertifikat, metrik, atau tautan. Jangan memublikasikan informasi pribadi sensitif atau dokumen sertifikat tanpa izin. Field opsional yang kosong tidak menghasilkan tautan mati atau placeholder publik.

## 7. UI/UX requirements

- Arah visual: creative developer portfolio dengan identitas personal, tipografi kuat, hierarki jelas, dan ruang baca nyaman.
- Layout mobile-first, responsif, dan konsisten dalam kedua tema.
- Navigasi, language switcher, dan theme switcher mudah ditemukan.
- Animasi hanya untuk mendukung interaksi (misalnya transisi warna atau hover); tidak ada scroll hijacking, splash screen, atau animasi yang menghambat akses konten.
- Hormati prefers-reduced-motion. Konten inti tetap terlihat tanpa JavaScript.
- Referensi desain spesifik belum diberikan. Gunakan arah visual di atas untuk rancangan awal; konfirmasi sebelum menetapkan desain visual final. Jangan menyalin aset atau desain pihak lain tanpa izin.

## 8. Technical constraints

- Astro dengan static site generation, TypeScript, Tailwind CSS, pnpm.
- Netlify sebagai hosting statis; build menghasilkan direktori dist.
- Konten lokal; Astro Content Collections untuk data berulang yang membutuhkan validasi, dan modul data sederhana untuk profil/label UI.
- Gunakan komponen Astro dan JavaScript browser minimal. Tidak menggunakan React atau framework UI tambahan tanpa kebutuhan yang disetujui.
- **Interpretasi single-page bilingual:** satu halaman portofolio lengkap per bahasa, Indonesia di / dan Inggris di /en/. Tidak ada halaman konten lain. Pendekatan ini menjaga SEO bilingual tanpa client-side translation engine. Default bahasa Indonesia merupakan keputusan rancangan yang dapat dikonfirmasi pemilik.
- Tidak ada redirect otomatis berdasarkan bahasa browser. Kedua versi dapat diakses langsung.

## 9. Non-functional requirements

| ID | Aspek | Kriteria penerimaan |
|---|---|---|
| NFR-01 | Performance | Target Lighthouse mobile Performance ≥90 pada kedua versi production build, menggunakan kondisi audit yang dicatat. Target LCP ≤2,5 s dan CLS ≤0,1 pada audit lab; bukan klaim data pengguna nyata. |
| NFR-02 | SEO | Title dan description lokal, lang yang benar, canonical self-referencing, hreflang timbal balik id/en, Open Graph, sitemap dan robots.txt untuk domain produksi. Target Lighthouse SEO ≥95. |
| NFR-03 | Accessibility | Target WCAG 2.2 AA: semantic HTML, keyboard navigation, focus visible, kontras memadai, label kontrol, alt text relevan, reduced motion. Lighthouse Accessibility ≥95 sebagai pemeriksaan tambahan, bukan bukti kepatuhan penuh. |
| NFR-04 | Responsive | Tidak ada horizontal overflow atau kontrol terpotong pada viewport 360, 768, dan 1440 px. |
| NFR-05 | Compatibility | Fitur inti diuji pada browser modern berbasis Chromium dan Firefox; Safari diuji jika tersedia, keterbatasan dicatat. |
| NFR-06 | Security/privacy | HTTPS pada deployment, tanpa secret di client/repository, tanpa pengumpulan data pengunjung oleh aplikasi, tanpa script tracking tambahan. |
| NFR-07 | Maintainability | Build dan type checking lulus; struktur konten terdokumentasi; perubahan entri tidak membutuhkan duplikasi layout. |

## 10. Success criteria dan definition of done

MVP dinyatakan selesai apabila:

- [ ] FR-01 sampai FR-12 terpenuhi pada kedua bahasa.
- [ ] Konten faktual dan aset publik disetujui pemilik; tidak ada placeholder publik.
- [ ] Seluruh anchor, tautan proyek/sertifikat yang tersedia, email, dan social links diperiksa.
- [ ] Tema dan bahasa diuji termasuk reload, keyboard, dan mobile.
- [ ] NFR diperiksa dan hasil audit dicatat; kegagalan target tidak dinyatakan lulus tanpa perbaikan atau persetujuan pengecualian.
- [ ] pnpm check dan pnpm build berhasil.
- [ ] Situs dapat diakses melalui URL produksi Netlify dengan HTTPS.
- [ ] README menjelaskan setup, pembaruan konten, build, dan deployment.

Keberhasilan MVP diukur melalui kriteria penerimaan di atas, bukan jumlah pengunjung atau konversi yang belum memiliki baseline.

## 11. Dependencies dan keputusan terbuka

- Pemilik menyediakan profil, terjemahan, proyek, pengalaman, sertifikat, foto, dan tautan yang valid.
- Referensi visual dan identitas desain final menunggu pemilik.
- Domain produksi belum ditentukan; gunakan URL Netlify yang sah jika belum ada custom domain, lalu perbarui konfigurasi SEO saat domain berubah.
- Akses deployment Netlify diperlukan untuk verifikasi produksi.
- Rancangan URL bilingual dan default Indonesia perlu dikonfirmasi jika pemilik memaknai single-page sebagai tepat satu URL untuk kedua bahasa. Jangan menambah kompleksitas routing tanpa kebutuhan.
