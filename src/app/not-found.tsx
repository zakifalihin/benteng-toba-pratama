import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="font-mono text-sm font-semibold text-[#007A00]">404</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#111518]">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
          Alamat halaman yang Anda buka tidak tersedia atau telah dipindahkan.
          Silakan kembali ke beranda atau lihat katalog komoditas kami.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#007A00] hover:bg-[#005E00] text-white px-6 py-3 text-sm font-semibold transition-colors shadow-sm"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            Kembali ke Beranda
          </Link>
          <Link
            href="/produk/"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white hover:border-[#007A00] hover:text-[#005E00] text-[#111518] px-6 py-3 text-sm font-medium transition-colors"
          >
            Lihat Produk &amp; Spesifikasi
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </section>
  );
}
