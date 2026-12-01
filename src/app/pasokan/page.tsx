import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Package, Truck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SupplyStepsGrid } from "@/components/SupplyStepsGrid";
import { COMPANY_INFO, PACKAGING_LOGISTICS } from "@/data/charcoal-data";

export const metadata: Metadata = {
  title: "Alur Pasokan & QC",
  description:
    "Alur pengadaan komoditas hasil kelapa mulai dari sumber kebun Sulawesi Selatan, pengarangan, uji kadar air (QC), pengemasan, hingga pengiriman terjadwal ke pabrik.",
  alternates: {
    canonical: "/pasokan/",
  },
  openGraph: {
    title: `Alur Pasokan & Standar Kontrol Mutu | ${COMPANY_INFO.name}`,
    description:
      "Proses 4 tahap kendali mutu dan distribusi rutin arang batok kelapa, kelapa, dan kopra ke pabrik di Makassar.",
    url: `${COMPANY_INFO.siteUrl}/pasokan/`,
  },
};

export default function PasokanPage() {
  return (
    <>
      <PageHeader
        breadcrumbLabel="Alur Pasokan"
        breadcrumbPath="/pasokan/"
        eyebrow="Operasional & Pengawasan Mutu"
        title="Alur Pasokan & Standar Kontrol Mutu"
        description="Proses pengadaan yang terstruktur dari sentra kebun kelapa Sulawesi Selatan hingga pengiriman langsung ke fasilitas pabrik mitra di Makassar dan sekitarnya."
        imageSrc="/images/warehouse-qc.jpg"
      />

      {/* 4-Step Editorial Supply Process (#FFFFFF) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-semibold text-[#007A00]">
              4 Tahap Kendali Mutu
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#111518]">
              Tahapan Pengolahan hingga Distribusi Pabrik
            </h2>
          </div>

          <SupplyStepsGrid />
        </div>
      </section>

      {/* Standar Pengemasan & Logistik (#F6F7F6) */}
      <section className="bg-[#F6F7F6] py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#007A00]">
              Pengemasan &amp; Distribusi
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#111518]">
              Standar Pengemasan &amp; Jadwal Pengiriman
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
            {PACKAGING_LOGISTICS.map((group, idx) => {
              const Icon = idx === 0 ? Package : Truck;
              return (
                <div
                  key={group.title}
                  className="bg-white rounded-xl p-8 shadow-sm border border-neutral-200/80"
                >
                  <div className="flex items-center gap-3 pb-5 border-b border-[#E5E7EB]">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F0F7F0] text-[#005E00]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="text-lg font-semibold text-[#111518]">
                      {group.title}
                    </h3>
                  </div>

                  <dl className="mt-6 divide-y divide-[#E5E7EB]">
                    {group.items.map((item) => (
                      <div key={item.label} className="py-4 first:pt-0 last:pb-0">
                        <dt className="text-sm font-semibold text-[#111518]">
                          {item.label}
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                          {item.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA (#FFFFFF) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-t border-[#E5E7EB] pt-14">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#111518]">
              Jadwalkan Pengiriman Rutin untuk Pabrik Anda
            </h2>
            <p className="mt-2 text-base text-[#4B5563] leading-relaxed">
              Diskusikan kebutuhan kemasan, frekuensi pengiriman mingguan atau
              bulanan, dan titik bongkar pabrik dengan tim kami.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/kontak"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#007A00] hover:bg-[#005E00] text-white px-6 py-3.5 text-sm font-semibold transition-colors shadow-sm"
            >
              Minta Penawaran
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
