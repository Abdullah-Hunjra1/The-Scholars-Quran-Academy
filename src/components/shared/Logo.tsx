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
        "group inline-flex flex-col justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700 rounded-sm py-1",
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
          <span className="font-sans text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-gold-500 leading-none mb-1">
            {siteConfig.shortName.toUpperCase()}
          </span>
          <span
            className={cn(
              "font-serif text-lg sm:text-xl font-bold tracking-tight leading-none transition-colors",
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
