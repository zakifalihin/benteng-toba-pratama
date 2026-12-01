"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/charcoal-data";

const NAV_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Produk", href: "/produk" },
  { label: "Alur Pasokan", href: "/pasokan" },
  { label: "Tentang Kami", href: "/tentang" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActivePath = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-neutral-200/70 text-[#111518]">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none"
          aria-label={COMPANY_INFO.name}
        >
          <Image
            src="/logo-btp.png"
            alt="Logo BTP — Benteng Toba Pratama"
            width={543}
            height={459}
            className="h-10 w-auto object-contain"
            priority
          />
          <span className="text-sm sm:text-base font-semibold tracking-tight text-[#111518]">
            {COMPANY_INFO.shortName}
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => {
            const active = isActivePath(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-[#007A00] font-semibold"
                    : "text-[#4B5563] hover:text-[#007A00]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/kontak"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#007A00] hover:bg-[#005E00] text-white px-5 py-2.5 text-sm font-medium transition-colors"
          >
            Minta Penawaran
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg border border-[#E5E7EB] text-[#111518] hover:bg-[#F6F7F6] transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E7EB] bg-white">
          <nav
            aria-label="Navigasi seluler"
            className="mx-auto max-w-6xl flex flex-col divide-y divide-[#E5E7EB] px-6"
          >
            {NAV_LINKS.map((item) => {
              const active = isActivePath(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3.5 text-sm font-medium ${
                    active
                      ? "text-[#007A00] font-semibold"
                      : "text-[#4B5563] hover:text-[#007A00]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="py-4">
              <Link
                href="/kontak"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#007A00] hover:bg-[#005E00] text-white px-5 py-3 text-sm font-medium transition-colors"
              >
                Minta Penawaran
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
