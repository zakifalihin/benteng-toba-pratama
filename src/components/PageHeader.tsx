import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ParallaxSection } from "@/components/ParallaxSection";

interface PageHeaderProps {
  breadcrumbLabel: string;
  eyebrow?: string;
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export function PageHeader({
  breadcrumbLabel,
  eyebrow,
  title,
  description,
  imageSrc = "/images/warehouse-qc.jpg",
  imageAlt = "",
}: PageHeaderProps) {
  return (
    <ParallaxSection
      imageSrc={imageSrc}
      imageAlt={imageAlt}
      speed={0.15}
      priority
      overlayClassName="bg-gradient-to-r from-[#111518]/88 via-[#111518]/75 to-[#111518]/55"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-medium text-neutral-300"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Beranda
          </Link>
          <ChevronRight
            className="h-3.5 w-3.5 text-neutral-400"
            strokeWidth={1.75}
          />
          <span className="text-white">{breadcrumbLabel}</span>
        </nav>

        {eyebrow && (
          <p className="mt-6 text-xs sm:text-sm font-semibold uppercase tracking-widest text-neutral-300">
            {eyebrow}
          </p>
        )}

        <h1
          className={`${
            eyebrow ? "mt-2.5" : "mt-5"
          } max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white`}
        >
          {title}
        </h1>

        {description && (
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-200">
            {description}
          </p>
        )}
      </div>
    </ParallaxSection>
  );
}
