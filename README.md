Company Profile — B2B Charcoal Supplier (Next.js Static)

Website company profile statis (B2B) untuk suplier arang yang melayani kebutuhan eksportir dan pabrik industri. Dibangun menggunakan Next.js (App Router + Static Export) dengan pendekatan desain Industrial Editorial (Anti-AI-Slop).

1. Informasi Bisnis

Bidang Usaha: Suplier arang curah & industri untuk eksportir dan pabrik.

Target Audiens: Procurement pabrik, eksportir komoditas, dan buyer B2B.

Alamat Kantor:

Tambasa II No. 6, RT 001 / RW 006,

Kel. Tamalanrea Jaya, Kec. Tamalanrea,

Kota Makassar, Sulawesi Selatan, Indonesia.

Nama Perusahaan: PT Benteng Toba Pratama

Kontak (Email): info@bentengtobapratama.com

2. Tech Stack

Framework: Next.js (App Router) dengan output: 'export'

Language: TypeScript

Styling: Tailwind CSS

Typography: Sans-serif industrial (Inter / Plus Jakarta Sans / Space Grotesk) + Monospace (JetBrains Mono / IBM Plex Mono) untuk data teknis.

Icons: lucide-react (stroke tipis, konsisten, tanpa ikon 3D atau warna-warni).

3. Aturan Desain Corporate B2B (Clean & Authoritative)

Aturan ini dibuat agar tampilan website terlihat seperti pemasok komoditas & industri B2B yang mapan, terpercaya, rapi, dan tidak terlihat seperti template wireframe kaku maupun hasil generate AI generik.

❌ DILARANG KERAS (AI Slop & Wireframe Patterns)

Tidak ada gradien neon / ungu / biru ala startup SaaS.

Tidak ada floating blobs, glow berlebihan di belakang kartu, atau animasi berlebihan (bounce, spin, float).

Tidak ada kotak border kaku berlebihan (hindari membungkus setiap blok teks atau langkah dengan garis kotak tebal `rounded-none`).

Tidak ada copywriting klise, seperti:

"Solusi Inovatif untuk Masa Depan"

"Memberdayakan Bisnis Anda ke Level Berikutnya"

"Kualitas Terbaik dengan Harga Terjangkau"

Tidak ada gambar stok generik yang tidak relevan (seperti orang bersalaman memakai jas di kantor kaca).

✅ STANDAR VISUAL (Corporate B2B Komoditas)

Palet Warna (Selaras Logo Resmi BTP):

Primary Brand Green: #007A00 (hanya untuk CTA utama, indikator tab aktif, aksen section eyebrow, focus ring, dan tautan penting)

Primary Green Hover / Deep: #005E00 (state hover tombol dan aksen teks kontras tinggi pada latar terang)

Soft Green Tint: #F0F7F0 / #EDF5ED (sangat hemat untuk latar ikon lembut, highlight baris tabel terpilih, atau pill status halus)

Brand Charcoal / Near-Black: #111518 (judul utama, overlay Hero gelap, mid-page parallax banner, dan Footer)

Clean Light Surfaces: #FFFFFF (Crisp White) bergantian dengan #F6F7F6 (Neutral Soft Gray)

Body Text & Borders: #4B5563 untuk body copy dan #E5E7EB untuk garis pemisah tipis (hairline borders)

Borders & Elevation: Garis pemisah tipis (#E5E7EB) dan elevasi halus (shadow-sm) pada tabel serta panel form.

Geometri & Layout:

Gunakan kurva korporat yang halus dan modern: `rounded-xl` atau `rounded-2xl` (dengan `overflow-hidden`) untuk media/gambar/panel form/tabel, dan `rounded-lg` untuk tombol, input, serta kontrol interaktif.

Manfaatkan whitespace yang lega (`py-20` hingga `py-28`), alignment grid yang konsisten (`max-w-6xl mx-auto px-6`), dan pembatas horizontal tipis (`divide-y divide-neutral-200`) daripada menumpuk border kotak di setiap elemen.

Tipografi:

Sans-serif korporat (`Plus Jakarta Sans` / `Inter`) dengan hierarki tegas dan body copy `leading-relaxed`.

Gunakan `font-mono` (`tabular-nums`) secara ketat hanya untuk angka teknis di dalam tabel spesifikasi produk, bukan untuk heading atau label dekoratif.

Copywriting:

Langsung pada inti (direct), faktual, dan berbasis data (kapasitas ton/bulan, standar kadar air, opsi kemasan, kesiapan pasokan Makassar & Sulawesi).

4. Struktur Halaman (Multi-Page Static App Router)

Navbar (Sticky Clean Header)

Header lengket bersih (`bg-white/95 backdrop-blur-md border-b border-neutral-200/70 h-20`), logo `/logo-btp.png` dan nama `Benteng Toba Pratama` di kiri, navigasi tengah (`Beranda` `/`, `Produk` `/produk`, `Alur Pasokan` `/pasokan`, `Tentang Kami` `/tentang`) dengan state aktif `#007A00`, serta CTA kanan `Minta Penawaran` (`/kontak`).

Beranda (`/`)

1. Hero Section: Latar gelap (`#111518`) full-bleed statis dengan overlay gradient bersih, eyebrow `SUPLIER KOMODITAS KELAPA • MAKASSAR`, headline rata kiri, 2 CTA, dan trust bar di bagian bawah.
2. Ringkasan Komoditas (`#FFFFFF`): 3 kolom di desktop (`md:grid-cols-3`) dan swipe carousel 1-per-1 dengan CSS Scroll Snap + indikator titik `#007A00` di mobile (`< md`) untuk Arang Batok Kelapa, Kelapa Industri, dan Kopra, dilengkapi foto `rounded-xl aspect-[4/3]` dan tautan ke `/produk`.
3. Mid-Page Banner (`#111518`): Banner horizontal penuh statis dengan pernyataan komitmen pasokan pabrik lokal.
4. Ringkasan Alur Kerja & Closing CTA (`#F6F7F6`): Ringkasan 4 langkah menuju `/pasokan` dan blok CTA ke `/kontak`.

Sub-Halaman (`/produk`, `/pasokan`, `/tentang`, `/kontak`)

Seluruh sub-halaman menggunakan `PageHeader` statis (`py-20 lg:py-24`) dengan foto komoditas relevan dan overlay gelap bersih, dilanjutkan konten terang (`#FFFFFF` / `#F6F7F6`).

Produk & Spesifikasi (`/produk`)

Tab filter interaktif (`Semua Komoditas`, `Arang Batok Kelapa`, `Kelapa`, `Kopra`), layout split foto & tabel teknis `rounded-xl` (`font-mono` khusus angka teknis), serta callout permintaan sampel.

Alur Pasokan & QC (`/pasokan`)

Layout editorial 4 kolom terbuka (`01`–`04`) tanpa kotak berat, standar pengemasan & logistik (`#F6F7F6`), dan CTA penawaran.

Tentang Kami (`/tentang`)

Profil operasional Makassar (`rounded-2xl`), 3 prinsip kemitraan pabrik, dan ringkasan alamat kantor.

Kontak & Permintaan Penawaran (`/kontak`)

Layout 2 kolom: alamat kantor Makassar, jam operasional (`Senin – Sabtu, 08.00 – 17.00 WITA`), email `info@bentengtobapratama.com`, serta peta Tamalanrea Jaya (`Tambasa II No. 6, RT 001 / RW 006`) di kiri; panel form RFQ putih bersih (`bg-white rounded-xl p-8 shadow-sm border border-neutral-200/80`) di kanan.

Footer

Minimalis dengan background `#111518`, logo `/logo-btp.png` dalam badge putih `bg-white px-3 py-1.5 rounded-lg inline-flex`, alamat lengkap, navigasi cepat, kontak operasional, dan hak cipta.

5. Konfigurasi Next.js Static Export

Pastikan next.config.ts / next.config.mjs sudah diset untuk static export:

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;


6. Perintah Pengembangan

# Install dependencies
npm install

# Jalankan development server
npm run dev

# Build static site (output ke folder /out)
npm run build
