"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNavItems, headerCta } from "@/data/navigation";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "bg-ivory-50 border-line sticky top-0 z-40 w-full border-b transition-shadow duration-300",
        scrolled && "shadow-nav"
      )}
    >
      <Container className="flex h-16 items-center justify-between md:h-[72px]">
        {/* Left: Brand Logo / Wordmark */}
        <div className="flex items-center">
          <Logo />
        </div>

        {/* Center / Right: Desktop Navigation Links */}
        <nav
          className="hidden items-center space-x-1 md:flex lg:space-x-2"
          aria-label="Main navigation"
        >
          {mainNavItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-btn focus-visible:ring-gold-700 relative px-3.5 py-2 text-[15px] font-medium transition-colors focus-visible:ring-2 focus-visible:outline-hidden",
                  isActive
                    ? "text-gold-700 font-semibold"
                    : "text-ink-900 hover:text-gold-700 hover:bg-ivory-100/60"
                )}
              >
                {item.title}
                {isActive && (
                  <span
                    className="bg-gold-500 absolute right-3.5 bottom-1 left-3.5 h-[2px] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Desktop CTA + Mobile Menu Button */}
        <div className="flex items-center space-x-3">
          <div className="hidden md:block">
            <Button href={headerCta.href} variant="primary" size="md">
              {headerCta.title}
            </Button>
          </div>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
