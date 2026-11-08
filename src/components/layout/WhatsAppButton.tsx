"use client";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function WhatsAppButton() {
  const message = encodeURIComponent(
    siteConfig.contact.whatsapp.defaultMessage
  );
  const waUrl = `https://wa.me/${siteConfig.contact.whatsapp.number}?text=${message}`;

  return (
    <aside aria-label="Quick contact via WhatsApp">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className={cn(
          "group fixed right-5 bottom-5 z-40 sm:right-6 sm:bottom-6",
          "bg-whatsapp flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg",
          "transition-transform duration-200 hover:scale-105 active:scale-95",
          "focus-visible:ring-whatsapp/40 focus-visible:ring-4 focus-visible:outline-hidden"
        )}
      >
        {/* Soft pulse ring - disabled on prefers-reduced-motion */}
        <span
          className="bg-whatsapp/40 absolute inset-0 -z-10 rounded-full opacity-75 [animation-duration:3s] motion-safe:animate-ping"
          aria-hidden="true"
        />

        {/* WhatsApp Official SVG Icon */}
        <svg
          className="h-7 w-7 fill-white"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 6.46 17.5 2 12.04 2M12.05 3.67C16.58 3.67 20.28 7.37 20.28 11.9C20.28 16.43 16.58 20.13 12.05 20.13C10.66 20.13 9.3 19.78 8.1 19.07L7.81 18.9L4.69 19.72L5.52 16.67L5.33 16.36C4.55 15.13 4.14 13.54 4.14 11.9C4.14 7.37 7.84 3.67 12.05 3.67M9.22 7.35C9.04 7.35 8.76 7.42 8.52 7.68C8.28 7.94 7.62 8.56 7.62 9.82C7.62 11.08 8.54 12.29 8.67 12.46C8.8 12.63 10.45 15.18 13.01 16.29C15.14 17.21 15.57 17.03 16.04 16.99C16.51 16.95 17.56 16.36 17.78 15.74C18 15.12 18 14.59 17.93 14.48C17.86 14.37 17.68 14.31 17.41 14.17C17.14 14.04 15.82 13.39 15.57 13.3C15.33 13.21 15.15 13.17 14.98 13.43C14.8 13.69 14.3 14.31 14.15 14.48C14 14.66 13.85 14.68 13.58 14.55C13.31 14.41 12.44 14.13 11.41 13.21C10.6 12.49 10.05 11.6 9.92 11.38C9.79 11.16 9.91 11.04 10.04 10.91C10.16 10.79 10.31 10.6 10.44 10.44C10.57 10.28 10.62 10.16 10.71 9.98C10.8 9.8 10.75 9.65 10.69 9.52C10.62 9.39 10.09 8.1 9.87 7.57C9.65 7.06 9.43 7.13 9.27 7.12C9.12 7.12 8.94 7.12 8.76 7.12L9.22 7.35Z" />
        </svg>

        {/* Desktop Tooltip */}
        <span
          role="tooltip"
          className="bg-ink-900 text-ivory-50 pointer-events-none absolute top-1/2 right-[calc(100%+12px)] hidden -translate-y-1/2 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 sm:block"
        >
          Chat on WhatsApp
        </span>
      </a>
    </aside>
  );
}
