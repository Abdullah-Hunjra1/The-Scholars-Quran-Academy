import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { coursesData } from "@/data/courses";
import { footerQuickLinks, legalLinks } from "@/data/navigation";
import { Logo } from "@/components/shared/Logo";
import { GeometricPattern } from "@/components/shared/GeometricPattern";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const waUrl = `https://wa.me/${siteConfig.contact.whatsapp.number}?text=${encodeURIComponent(
    siteConfig.contact.whatsapp.defaultMessage
  )}`;

  return (
    <footer className="relative bg-ink-900 text-ivory-50 border-t border-ink-800 overflow-hidden">
      {/* Background Geometric Pattern */}
      <GeometricPattern
        className="text-gold-500/[0.04]"
        patternId="footer-islamic-pattern"
      />

      <div className="relative z-10 pt-16 pb-12 md:pt-20 md:pb-16 border-b border-ink-800/80">
        <Container>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Column 1: Brand & Blurb */}
            <div className="lg:col-span-4 flex flex-col space-y-4">
              <Logo isDark />
              <p className="text-sm sm:text-[15px] leading-relaxed text-ivory-100/70 max-w-sm">
                Online one-to-one Quran and Arabic classes for kids and adults,
                worldwide.
              </p>
              <p className="text-xs text-gold-500/90 font-medium">
                {siteConfig.trial.description.toUpperCase()} • 1-ON-1 SESSIONS
              </p>

              {/* Socials */}
              <div className="pt-2 flex items-center space-x-3">
                {siteConfig.socials.instagram && (
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow The Scholars Quran Academy on Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-btn border border-ink-800 bg-ink-800/50 text-ivory-50 transition-colors hover:border-gold-500 hover:text-gold-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {/* Facebook icon is hidden when null */}
                {siteConfig.socials.facebook && (
                  <a
                    href={siteConfig.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow The Scholars Quran Academy on Facebook"
                    className="flex h-10 w-10 items-center justify-center rounded-btn border border-ink-800 bg-ink-800/50 text-ivory-50 transition-colors hover:border-gold-500 hover:text-gold-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700"
                  >
                    <svg
                      className="h-4 w-4 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                )}
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-serif text-base font-semibold text-ivory-50 mb-4 tracking-normal">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-ivory-100/70">
                {footerQuickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-gold-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-700 rounded-sm"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Courses */}
            <div className="lg:col-span-3">
              <h3 className="font-serif text-base font-semibold text-ivory-50 mb-4 tracking-normal">
                Our Courses
              </h3>
              <ul className="space-y-2.5 text-sm text-ivory-100/70">
                {coursesData.map((course) => (
                  <li key={course.slug}>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="transition-colors hover:text-gold-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-700 rounded-sm"
                    >
                      {course.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact & Academy Base */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-serif text-base font-semibold text-ivory-50 mb-4 tracking-normal">
                Direct Contact
              </h3>
              <ul className="space-y-3 text-sm text-ivory-100/70">
                <li>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 group transition-colors hover:text-whatsapp focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-700 rounded-sm"
                  >
                    <Phone className="h-4 w-4 mt-0.5 text-whatsapp shrink-0" />
                    <span>{siteConfig.contact.whatsapp.display}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-start gap-2.5 group transition-colors hover:text-gold-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-700 rounded-sm"
                  >
                    <Mail className="h-4 w-4 mt-0.5 text-gold-500 shrink-0" />
                    <span className="break-all">{siteConfig.contact.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 mt-0.5 text-gold-500 shrink-0" />
                  <div>
                    <p className="text-ivory-50 font-medium">
                      {siteConfig.contact.address.formatted}
                    </p>
                    <p className="text-xs text-ivory-100/50 mt-0.5">
                      {siteConfig.contact.address.scope}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Bar: Copyright & Legal */}
      <div className="relative z-10 py-6 text-xs text-ivory-100/50">
        <Container className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-gold-500 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-700 rounded-sm"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  );
}
