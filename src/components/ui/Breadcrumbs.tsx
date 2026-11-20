import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/shared/JsonLd";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  isDark?: boolean;
}

export function Breadcrumbs({
  items,
  className,
  isDark = false,
}: BreadcrumbsProps) {
  if (!items || items.length === 0) return null;

  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${baseUrl}${item.href}` } : {}),
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <nav
        aria-label="Breadcrumb"
        className={cn("font-sans text-xs sm:text-sm", className)}
      >
        <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li
                key={`${item.label}-${index}`}
                className="flex items-center gap-1.5 sm:gap-2"
              >
                {index > 0 && (
                  <ChevronRight
                    aria-hidden="true"
                    className={cn(
                      "h-3.5 w-3.5 shrink-0",
                      isDark ? "text-ivory-50/40" : "text-muted/60"
                    )}
                  />
                )}
                {isLast || !item.href ? (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={cn(
                      "font-medium",
                      isDark ? "text-gold-500" : "text-gold-700"
                    )}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "rounded-xs transition-colors duration-150 focus-visible:ring-1 focus-visible:ring-gold-700 focus-visible:outline-hidden",
                      isDark
                        ? "text-ivory-50/70 hover:text-ivory-50"
                        : "text-muted hover:text-ink-900"
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
