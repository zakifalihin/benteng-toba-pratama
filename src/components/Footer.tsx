import Link from "next/link";
import Image from "next/image";
import { COMPANY_INFO } from "@/data/charcoal-data";

const QUICK_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Produk & Spesifikasi", href: "/produk" },
  { label: "Alur Pasokan & QC", href: "/pasokan" },
  { label: "Tentang Kami", href: "/tentang" },
  { label: "Kontak & RFQ", href: "/kontak" },
];

export function Footer() {
  return (
    <footer className="bg-[#111518] text-neutral-300">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Company Summary & Makassar Office Address */}
          <div className="md:col-span-5">
            <div className="flex flex-wrap items-center gap-3.5">
              <div className="bg-white px-3 py-1.5 rounded-lg inline-flex items-center">
                <Image
                  src="/logo-btp.png"
                  alt="Logo BTP"
                  width={543}
                  height={459}
                  className="h-7 w-auto object-contain"
                />
              </div>
              <span className="text-sm font-semibold tracking-tight text-white">
                {COMPANY_INFO.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              Suplier komoditas hasil kelapa asal Makassar yang melayani pasokan
              arang batok kelapa, kelapa industri, dan kopra untuk pabrik-pabrik
              lokal.
            </p>
            <address className="mt-4 not-italic text-sm leading-relaxed text-neutral-300">
              {COMPANY_INFO.addressLines.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </address>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Navigasi
            </div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-neutral-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Operational Contact */}
          <div className="md:col-span-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Kontak Operasional
            </div>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-neutral-400">Email Resmi</dt>
                <dd className="mt-0.5">
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="text-white hover:underline"
                  >
                    {COMPANY_INFO.emailDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-neutral-400">Jam Operasional</dt>
                <dd className="mt-0.5 text-neutral-300">
                  {COMPANY_INFO.operatingHours}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-neutral-400">
          <span>
            &copy; {COMPANY_INFO.copyrightYear} {COMPANY_INFO.name}. Seluruh hak
            cipta dilindungi.
          </span>
          <span>Makassar, Sulawesi Selatan, Indonesia</span>
        </div>
      </div>
    </footer>
  );
}
