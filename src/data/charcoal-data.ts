export interface SpecRow {
  parameter: string;
  value: string;
  note?: string;
  isNumeric?: boolean;
}

export interface CommodityItem {
  id: "arang-batok-kelapa" | "kelapa" | "kopra";
  name: string;
  shortTitle: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: [string, string];
  industrialNotes: string;
  specs: SpecRow[];
}

export interface SupplyStep {
  step: string;
  title: string;
  summary: string;
  checkpoint: string;
}

export const COMPANY_INFO = {
  name: "PT Benteng Toba Pratama",
  shortName: "Benteng Toba Pratama",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://bentengtobapratama.com",
  tagline: "Suplier Komoditas Hasil Kelapa untuk Pabrik Lokal — Makassar",
  addressLines: [
    "Tambasa II No. 6, RT 001 / RW 006",
    "Kel. Tamalanrea Jaya, Kec. Tamalanrea",
    "Kota Makassar, Sulawesi Selatan 90245",
    "Indonesia",
  ],
  addressSingleLine:
    "Tambasa II No. 6, RT 001/RW 006, Kel. Tamalanrea Jaya, Kec. Tamalanrea, Kota Makassar, Sulawesi Selatan",
  emailDisplay: "info@bentengtobapratama.com",
  emailHref: "mailto:info@bentengtobapratama.com",
  operatingHours: "Senin – Sabtu, 08.00 – 17.00 WITA",
  copyrightYear: 2026,
} as const;

export const HERO_TRUST_ITEMS = [
  {
    value: "3 Komoditas Utama",
    detail: "Arang Batok Kelapa, Kelapa Industri, dan Kopra",
  },
  {
    value: "Basis Pasokan Sulawesi Selatan",
    detail: "Pengadaan langsung dari sentra produksi kelapa daerah",
  },
  {
    value: "Fokus Pabrik & Industri Lokal",
    detail: "Pengiriman terjadwal untuk pabrik di Makassar & sekitarnya",
  },
] as const;

export const COMMODITIES: CommodityItem[] = [
  {
    id: "arang-batok-kelapa",
    name: "Arang Batok Kelapa",
    shortTitle: "Arang Batok Kelapa",
    subtitle: "Coconut Shell Charcoal — Grade Industri",
    image: "/images/hero-charcoal.jpg",
    imageAlt:
      "Tumpukan arang batok kelapa mutu industri milik PT Benteng Toba Pratama di Makassar",
    summary:
      "Arang batok kelapa tua hasil karbonisasi terkontrol untuk kebutuhan bahan baku karbon aktif, filtrasi, dan energi industri.",
    highlights: ["Moisture ≤ 8% – 10%", "Fixed Carbon ≥ 75% – 80%"],
    industrialNotes:
      "Disortir dari batok kelapa tua berkepadatan tinggi, didinginkan secara kering, dan diayak mekanis untuk meminimalkan kadar debu dan pengotor asing sebelum masuk ke gudang pabrik.",
    specs: [
      {
        parameter: "Kadar Air (Moisture)",
        value: "≤ 8.0% – 10.0%",
        note: "Diuji per batch pra-pengiriman",
        isNumeric: true,
      },
      {
        parameter: "Kadar Abu (Ash Content)",
        value: "≤ 2.5% – 3.0%",
        note: "Bebas campuran tanah & pasir",
        isNumeric: true,
      },
      {
        parameter: "Fixed Carbon",
        value: "≥ 75.0% – 80.0%",
        note: "Karbonisasi tungku terkontrol",
        isNumeric: true,
      },
      {
        parameter: "Ukuran / Ayakan",
        value: "Natural Lump / Mesh 4×8 / 8×30",
        note: "Dapat disesuaikan standar pabrik",
        isNumeric: true,
      },
      {
        parameter: "Kemasan",
        value: "Karung PP 25 kg / Jumbo Bag 500 kg",
        note: "Lapisan dalam (inner) opsional",
        isNumeric: false,
      },
    ],
  },
  {
    id: "kelapa",
    name: "Kelapa",
    shortTitle: "Kelapa Industri",
    subtitle: "Kelapa Tua Kupas & Bulat — Industri Pengolahan",
    image: "/images/kelapa-industri.jpg",
    imageAlt:
      "Kelapa tua industri tersortir dalam karung jaring di gudang komoditas Makassar",
    summary:
      "Pasokan kelapa tua matang penuh dengan ketebalan daging buah seragam untuk pabrik santan, minyak kelapa, dan tepung kelapa.",
    highlights: ["Matang Penuh (11–12 Bulan)", "Berat Rata-rata 0.9 – 1.3 kg"],
    industrialNotes:
      "Dipanen dan disortir berdasarkan tingkat kematangan serta ukuran butir di sentra kebun Sulawesi Selatan untuk menjaga rendemen pengolahan daging kelapa di fasilitas pabrik.",
    specs: [
      {
        parameter: "Jenis Komoditas",
        value: "Kelapa Tua Kupas / Kelapa Bulat",
        note: "Sesuai lini produksi pabrik",
        isNumeric: false,
      },
      {
        parameter: "Tingkat Kematangan",
        value: "Matang Penuh (11 – 12 Bulan)",
        note: "Daging buah tebal & padat",
        isNumeric: true,
      },
      {
        parameter: "Berat Rata-Rata",
        value: "0.9 – 1.3 kg / Butir",
        note: "Sortir Grade A & Grade B",
        isNumeric: true,
      },
      {
        parameter: "Pengiriman",
        value: "Muatan Curah Truk / Karung Jaring",
        note: "Kapasitas armada 5 – 15 Ton per rit",
        isNumeric: false,
      },
    ],
  },
  {
    id: "kopra",
    name: "Kopra",
    shortTitle: "Kopra",
    subtitle: "Kopra Putih & Reguler — Pabrik Minyak Kelapa",
    image: "/images/kopra-kering.jpg",
    imageAlt:
      "Kopra kering putih dan reguler tersortir di gudang pengolahan Sulawesi Selatan",
    summary:
      "Kopra kering hasil pengeringan terukur dengan kadar minyak optimal dan bebas jamur berlebih untuk kebutuhan pabrik minyak goreng dan oleokimia.",
    highlights: ["Moisture ≤ 6% – 8%", "Estimasi Kadar Minyak ≥ 62%"],
    industrialNotes:
      "Melalui tahapan pengeringan terkontrol dan pemilahan manual untuk menyingkirkan kopra berjamur atau terlalu gosong sehingga kualitas ekstraksi minyak pabrik tetap stabil.",
    specs: [
      {
        parameter: "Grade Kopra",
        value: "Kopra Putih / Kopra Reguler",
        note: "Pengeringan oven atau penjemuran bersih",
        isNumeric: false,
      },
      {
        parameter: "Kadar Air (Moisture)",
        value: "≤ 6.0% – 8.0%",
        note: "Terkontrol mencegah tengik & jamur",
        isNumeric: true,
      },
      {
        parameter: "Estimasi Kadar Minyak",
        value: "≥ 62.0% – 65.0%",
        note: "Optimal untuk pengepresan minyak",
        isNumeric: true,
      },
      {
        parameter: "Kemasan",
        value: "Karung PP 50 kg / Muatan Curah",
        note: "Penimbangan ulang di gudang tujuan",
        isNumeric: false,
      },
    ],
  },
];

export const SUPPLY_STEPS: SupplyStep[] = [
  {
    step: "01",
    title: "Sumber Bahan Baku",
    summary:
      "Pengadaan langsung dari sentra kebun kelapa terkurasi di Sulawesi Selatan dan jaringan pengumpul daerah guna menjaga ketersediaan stok sepanjang tahun.",
    checkpoint: "Sentra kebun kelapa Sulawesi Selatan",
  },
  {
    step: "02",
    title: "Pengolahan & Sortir",
    summary:
      "Proses pengarangan batok pada tungku tertutup, pengeringan kopra secara merata, serta pemilahan kelapa tua berdasarkan ukuran dan kematangan.",
    checkpoint: "Pemisahan grade & kebersihan fisik",
  },
  {
    step: "03",
    title: "Pemeriksaan Mutu (QC)",
    summary:
      "Pengecekan kadar air menggunakan alat uji terkalibrasi, pemeriksaan kebersihan dari benda asing, serta keseragaman ukuran atau ayakan mesh.",
    checkpoint: "Uji kadar air, pengotor & ukuran",
  },
  {
    step: "04",
    title: "Pengiriman ke Pabrik",
    summary:
      "Pemuatan terjadwal menggunakan karung PP, jumbo bag, atau armada truk curah langsung ke gudang pabrik lokal di Makassar dan Sulawesi.",
    checkpoint: "Distribusi terjadwal tepat waktu",
  },
];

export const PACKAGING_LOGISTICS = [
  {
    title: "Opsi Pengemasan Industri",
    items: [
      {
        label: "Karung PP (25 kg / 50 kg)",
        detail:
          "Cocok untuk arang batok tersaring maupun kopra kering guna memudahkan penataan palet dan penghitungan karung di gudang pabrik.",
      },
      {
        label: "Jumbo Bag (500 kg)",
        detail:
          "Efisien untuk kebutuhan pabrik karbon aktif atau lini produksi berkapasitas besar yang menggunakan forklift.",
      },
      {
        label: "Muatan Curah / Karung Jaring",
        detail:
          "Khusus pengadaan kelapa tua industri dalam tonase rutin untuk menekan biaya pengemasan dan mempercepat bongkar muat.",
      },
    ],
  },
  {
    title: "Penjadwalan & Distribusi Lokal",
    items: [
      {
        label: "Kontrak Pasokan Mingguan & Bulanan",
        detail:
          "Jadwal pengiriman dapat dikunci secara mingguan atau bulanan mengikuti kebutuhan bahan baku harian pabrik.",
      },
      {
        label: "Jangkauan Makassar & Sulawesi Selatan",
        detail:
          "Pengiriman langsung dari hub operasional Tamalanrea ke kawasan industri Makassar (KIMA) serta pabrik pengolahan di Sulawesi.",
      },
      {
        label: "Verifikasi Timbang & Sampel Pra-Kontrak",
        detail:
          "Penimbangan resmi di jembatan timbang atau timbangan gudang penerima disertai penyediaan sampel uji sebelum PO berjalan.",
      },
    ],
  },
] as const;

export const PARTNERSHIP_PRINCIPLES = [
  {
    title: "Konsistensi Pasokan",
    description:
      "Mengelola jaringan pengadaan di sentra kelapa Sulawesi Selatan agar pabrik mitra memperoleh kontinuitas bahan baku di berbagai musim panen.",
  },
  {
    title: "Transparansi Mutu",
    description:
      "Parameter kadar air, tingkat kebersihan, dan ukuran komoditas disampaikan secara faktual sejak penawaran awal dan diverifikasi melalui sampel fisik.",
  },
  {
    title: "Ketepatan Distribusi",
    description:
      "Beroperasi dari kawasan Tamalanrea, Makassar dengan koordinasi pengiriman yang terstruktur untuk mendukung kelancaran jadwal produksi pabrik lokal.",
  },
] as const;
