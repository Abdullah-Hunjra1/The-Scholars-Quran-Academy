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
  const showEmblem = siteConfig.hasBrandLogo && !imageError;

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} - Home`}
      className={cn(
        "group focus-visible:ring-gold-700 inline-flex items-center gap-3 rounded-xs py-1 focus-visible:ring-2 focus-visible:outline-hidden",
        className
      )}
    >
      {showEmblem && (
        <div
          className={cn(
            "relative shrink-0 flex items-center justify-center",
            isDark ? "h-16 w-16" : "h-9 w-9 md:h-11 md:w-11"
          )}
        >
          <Image
            src="/brand/logo.png"
            alt=""
            width={isDark ? 64 : 44}
            height={isDark ? 64 : 44}
            sizes={isDark ? "64px" : "(max-width: 768px) 36px, 44px"}
            className={cn(
              "object-contain",
              isDark ? "h-16 w-16" : "h-9 w-9 md:h-11 md:w-11"
            )}
            priority={!isDark}
            onError={() => setImageError(true)}
          />
        </div>
      )}

      <div className="flex flex-col select-none">
        <span className="text-gold-500 mb-0.5 font-sans text-[10px] leading-none font-bold tracking-[0.22em] uppercase sm:text-[11px]">
          {siteConfig.shortName.toUpperCase()}
        </span>
        <span
          className={cn(
            "font-serif leading-tight font-bold tracking-tight transition-colors",
            isDark
              ? "text-lg text-ivory-50 group-hover:text-gold-500 sm:text-xl"
              : "text-lg text-ink-900 group-hover:text-gold-700 sm:text-xl"
          )}
        >
          Quran Academy
        </span>
      </div>
    </Link>
  );
}
