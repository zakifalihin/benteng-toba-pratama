"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { COMMODITIES } from "@/data/charcoal-data";

export function CommodityShowcase() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = slideRefs.current.indexOf(
              entry.target as HTMLElement
            );
            if (idx !== -1) {
              setActiveIndex(idx);
            }
          }
        }
      },
      {
        root: scroller,
        threshold: 0.6,
      }
    );

    slideRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSlide = (index: number) => {
    const slide = slideRefs.current[index];
    if (!slide) return;
    slide.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setActiveIndex(index);
  };

  return (
    <div className="mt-12">
      <div
        ref={scrollerRef}
        className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-6 px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-3 md:gap-8"
      >
        {COMMODITIES.map((item, idx) => (
          <article
            key={item.id}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            className="w-[88%] sm:w-[82%] md:w-auto shrink-0 snap-center flex flex-col justify-between"
          >
            <div>
              <div className="rounded-xl overflow-hidden bg-[#F6F7F6]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-[#111518]">
                {item.shortTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] line-clamp-2">
                {item.summary}
              </p>
              <ul className="mt-4 space-y-2">
                {item.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-center gap-2 text-xs font-medium text-[#111518]"
                  >
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#F0F7F0] text-[#005E00] shrink-0">
                      <Check className="h-3 w-3" strokeWidth={2.25} />
                    </span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
              <Link
                href={`/produk#${item.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#007A00] hover:text-[#005E00] transition-colors"
              >
                Detail Spesifikasi
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Mobile-only pagination dots & swipe cue */}
      <div className="mt-4 flex items-center justify-between md:hidden">
        <div
          role="tablist"
          aria-label="Navigasi geser komoditas"
          className="flex items-center gap-2"
        >
          {COMMODITIES.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Lihat ${item.shortTitle}`}
                onClick={() => scrollToSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  isActive
                    ? "w-6 bg-[#007A00]"
                    : "w-2 bg-neutral-300 hover:bg-neutral-400"
                }`}
              />
            );
          })}
        </div>
        <span className="text-xs font-medium text-[#4B5563]">
          Geser komoditas &rarr;
        </span>
      </div>
    </div>
  );
}
