"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMMODITIES, type CommodityItem } from "@/data/charcoal-data";

type FilterValue = "all" | CommodityItem["id"];

const TABS: Array<{ id: FilterValue; label: string }> = [
  { id: "all", label: "Semua Komoditas" },
  { id: "arang-batok-kelapa", label: "Arang Batok Kelapa" },
  { id: "kelapa", label: "Kelapa" },
  { id: "kopra", label: "Kopra" },
];

export function ProdukSpecsClient() {
  const [activeTab, setActiveTab] = useState<FilterValue>("all");

  const visibleCommodities =
    activeTab === "all"
      ? COMMODITIES
      : COMMODITIES.filter((item) => item.id === activeTab);

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Interactive Commodity Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter spesifikasi komoditas"
          className="flex flex-wrap items-center gap-2.5 pb-12 border-b border-[#E5E7EB]"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#007A00] text-white shadow-sm"
                    : "bg-[#F6F7F6] text-[#4B5563] hover:text-[#111518] hover:bg-[#E5E7EB]/60"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Split Layout per Commodity */}
        <div className="divide-y divide-[#E5E7EB]">
          {visibleCommodities.map((item) => (
            <div
              key={item.id}
              id={item.id}
              className="py-16 first:pt-12 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
            >
              {/* Left: Photo & Industrial Usage Notes */}
              <div className="lg:col-span-5">
                <div className="rounded-xl overflow-hidden bg-[#F6F7F6] shadow-sm">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    width={1200}
                    height={900}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <p className="mt-5 text-sm font-semibold text-[#007A00]">
                  {item.subtitle}
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#111518]">
                  {item.name}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4B5563]">
                  {item.industrialNotes}
                </p>
              </div>

              {/* Right: Clean Border-Light Specification Table */}
              <div className="lg:col-span-7">
                <div className="rounded-xl border border-neutral-200/80 bg-white shadow-sm overflow-hidden">
                  <div className="bg-[#F6F7F6] px-6 py-4 border-b border-neutral-200/80 flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-[#111518]">
                      Parameter Spesifikasi — {item.name}
                    </span>
                    <span className="inline-flex items-center rounded-lg bg-[#F0F7F0] px-2.5 py-1 text-xs font-medium text-[#005E00]">
                      Standar Pabrik
                    </span>
                  </div>

                  <table className="w-full text-left border-collapse">
                    <tbody className="divide-y divide-neutral-200 text-sm">
                      {item.specs.map((row) => (
                        <tr
                          key={row.parameter}
                          className="hover:bg-[#F6F7F6]/60 transition-colors"
                        >
                          <th
                            scope="row"
                            className="py-4 px-6 font-medium text-[#4B5563] align-top w-2/5"
                          >
                            {row.parameter}
                          </th>
                          <td className="py-4 px-6 align-top">
                            <div
                              className={`font-semibold text-[#111518] ${
                                row.isNumeric ? "font-mono tabular-nums" : ""
                              }`}
                            >
                              {row.value}
                            </div>
                            {row.note && (
                              <div className="mt-1 text-xs text-[#4B5563]">
                                {row.note}
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 flex justify-end">
                  <Link
                    href="/kontak"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#007A00] hover:text-[#005E00] transition-colors"
                  >
                    Ajukan penawaran untuk {item.name}
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
