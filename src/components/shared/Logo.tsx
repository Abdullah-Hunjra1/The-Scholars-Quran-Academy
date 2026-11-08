"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  isDark?: boolean;
}

export function Logo({ className, isDark = false }: LogoProps) {
  const [imageError, setImageError] = useState(false);
  const showImageLogo = siteConfig.hasBrandLogo && !imageError;

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} - Home`}
      className={cn(
        "group focus-visible:ring-gold-700 inline-flex flex-col justify-center rounded-xs py-1 focus-visible:ring-2 focus-visible:outline-hidden",
        className
      )}
    >
      {showImageLogo ? (
        <div className="relative h-10 w-36 sm:h-12 sm:w-44">
          <Image
            src="/brand/logo.png"
            alt={siteConfig.name}
            fill
            sizes="(max-width: 640px) 144px, 176px"
            className="object-contain"
            priority
            onError={() => setImageError(true)}
          />
        </div>
      ) : (
        <div className="flex flex-col select-none">
          <span className="text-gold-500 mb-1 font-sans text-[10px] leading-none font-bold tracking-[0.22em] uppercase sm:text-[11px]">
            {siteConfig.shortName.toUpperCase()}
          </span>
          <span
            className={cn(
              "font-serif text-lg leading-none font-bold tracking-tight transition-colors sm:text-xl",
              isDark
                ? "text-ivory-50 group-hover:text-gold-500"
                : "text-ink-900 group-hover:text-gold-700"
            )}
          >
            Quran Academy
          </span>
        </div>
      )}
    </Link>
  );
}
