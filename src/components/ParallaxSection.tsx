import type { ReactNode } from "react";
import Image from "next/image";

interface ParallaxSectionProps {
  imageSrc: string;
  imageAlt?: string;
  speed?: number;
  overlayClassName?: string;
  className?: string;
  priority?: boolean;
  ariaLabel?: string;
  children: ReactNode;
}

export function ParallaxSection({
  imageSrc,
  imageAlt = "",
  overlayClassName = "bg-[#111518]/75",
  className = "",
  priority = false,
  ariaLabel,
  children,
}: ParallaxSectionProps) {
  return (
    <section
      aria-label={ariaLabel}
      className={`relative overflow-hidden bg-[#111518] text-white ${className}`}
    >
      {/* Static full-bleed background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="100vw"
          priority={priority}
          className="object-cover object-center"
        />
      </div>

      {/* Crisp contrast overlay */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${overlayClassName}`}
      />

      {/* Foreground content */}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
