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
    <footer className="bg-ink-900 text-ivory-50 border-ink-800 relative overflow-hidden border-t">
      {/* Background Geometric Pattern */}
      <GeometricPattern
        className="text-gold-500/4"
        patternId="footer-islamic-pattern"
      />

      <div className="border-ink-800/80 relative z-10 border-b pt-16 pb-12 md:pt-20 md:pb-16">
        <Container>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Column 1: Brand & Blurb */}
            <div className="flex flex-col space-y-4 lg:col-span-4">
              <Logo isDark />
              <p className="text-ivory-100/70 max-w-sm text-sm leading-relaxed sm:text-[15px]">
                Online one-to-one Quran and Arabic classes for kids and adults,
                worldwide.
              </p>
              <p className="text-gold-500/90 text-xs font-medium">
                {siteConfig.trial.description.toUpperCase()} • 1-ON-1 SESSIONS
              </p>

              {/* Socials */}
              <div className="flex items-center space-x-3 pt-2">
                {siteConfig.socials.instagram && (
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow The Scholars Quran Academy on Instagram"
                    className="rounded-btn border-ink-800 bg-ink-800/50 text-ivory-50 hover:border-gold-500 hover:text-gold-500 focus-visible:ring-gold-700 flex h-10 w-10 items-center justify-center border transition-colors focus-visible:ring-2 focus-visible:outline-hidden"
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
                    className="rounded-btn border-ink-800 bg-ink-800/50 text-ivory-50 hover:border-gold-500 hover:text-gold-500 focus-visible:ring-gold-700 flex h-10 w-10 items-center justify-center border transition-colors focus-visible:ring-2 focus-visible:outline-hidden"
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
              <h3 className="text-ivory-50 mb-4 font-serif text-base font-semibold tracking-normal">
                Navigation
              </h3>
              <ul className="text-ivory-100/70 space-y-2.5 text-sm">
                {footerQuickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-gold-500 focus-visible:ring-gold-700 rounded-xs transition-colors focus-visible:ring-1 focus-visible:outline-hidden"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Courses */}
            <div className="lg:col-span-3">
              <h3 className="text-ivory-50 mb-4 font-serif text-base font-semibold tracking-normal">
                Our Courses
              </h3>
              <ul className="text-ivory-100/70 space-y-2.5 text-sm">
                {coursesData.map((course) => (
                  <li key={course.slug}>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="hover:text-gold-500 focus-visible:ring-gold-700 rounded-xs transition-colors focus-visible:ring-1 focus-visible:outline-hidden"
                    >
                      {course.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact & Academy Base */}
            <div className="space-y-4 lg:col-span-3">
              <h3 className="text-ivory-50 mb-4 font-serif text-base font-semibold tracking-normal">
                Direct Contact
              </h3>
              <ul className="text-ivory-100/70 space-y-3 text-sm">
                <li>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hover:text-whatsapp focus-visible:ring-gold-700 flex items-start gap-2.5 rounded-xs transition-colors focus-visible:ring-1 focus-visible:outline-hidden"
                  >
                    <Phone className="text-whatsapp mt-0.5 h-4 w-4 shrink-0" />
                    <span>{siteConfig.contact.whatsapp.display}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="group hover:text-gold-500 focus-visible:ring-gold-700 flex items-start gap-2.5 rounded-xs transition-colors focus-visible:ring-1 focus-visible:outline-hidden"
                  >
                    <Mail className="text-gold-500 mt-0.5 h-4 w-4 shrink-0" />
                    <span className="break-all">
                      {siteConfig.contact.email}
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="text-gold-500 mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p className="text-ivory-50 font-medium">
                      {siteConfig.contact.address.formatted}
                    </p>
                    <p className="text-ivory-100/50 mt-0.5 text-xs">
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
      <div className="text-ivory-100/50 relative z-10 py-6 text-xs">
        <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-gold-500 focus-visible:ring-gold-700 rounded-xs transition-colors focus-visible:ring-1 focus-visible:outline-hidden"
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
