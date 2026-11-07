"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X, ArrowRight, Phone } from "lucide-react";
import { mainNavItems, headerCta } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();

  // Close drawer on route change
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const waUrl = `https://wa.me/${siteConfig.contact.whatsapp.number}?text=${encodeURIComponent(
    siteConfig.contact.whatsapp.defaultMessage
  )}`;

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Open navigation menu"
          className="flex h-11 w-11 items-center justify-center rounded-btn border border-line text-ink-900 transition-colors hover:border-gold-500 hover:bg-ivory-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700 md:hidden"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink-900/60 backdrop-blur-xs transition-opacity data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-ivory-50 p-6 shadow-xl border-l border-line transition-transform duration-300 ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right"
        >
          <Dialog.Title className="sr-only">Navigation Menu</Dialog.Title>

          <div className="flex items-center justify-between pb-6 border-b border-line">
            <Logo />
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-btn border border-line text-ink-900 transition-colors hover:border-gold-500 hover:bg-ivory-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <nav className="flex-1 overflow-y-auto py-6" aria-label="Mobile navigation">
            <ul className="flex flex-col space-y-1">
              {mainNavItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between rounded-btn px-4 py-3 text-base font-medium transition-colors min-h-[48px]",
                        isActive
                          ? "bg-ivory-100 text-gold-700 font-semibold"
                          : "text-ink-900 hover:bg-ivory-100 hover:text-gold-700"
                      )}
                    >
                      <span>{item.title}</span>
                      <ArrowRight className="h-4 w-4 opacity-40" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex flex-col space-y-3 pt-6 border-t border-line">
            <Button
              href={headerCta.href}
              variant="primary"
              size="lg"
              className="w-full justify-center"
            >
              {headerCta.title}
            </Button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-btn border border-line bg-white/80 px-4 py-2.5 text-[15px] font-medium text-ink-900 transition-colors hover:border-whatsapp hover:text-whatsapp"
            >
              <Phone className="h-4 w-4 text-whatsapp" aria-hidden="true" />
              <span>WhatsApp: {siteConfig.contact.whatsapp.display}</span>
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
