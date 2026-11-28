import { type Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/shared/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Contact The Scholars Quran Academy by WhatsApp, email or form. Ask about our online Quran classes or book a 3-day free trial.",
  path: "/contact",
});

export default function ContactPage() {
  const waUrl = getWhatsAppUrl();
  const workingHours = siteConfig.confirmations.workingHours as
    | string
    | boolean;

  return (
    <>
      <PageHero
        tone="ink"
        eyebrow="Contact"
        title="Contact us"
        description="Questions about our classes? Message us on WhatsApp, send an email or use the form."
      />

      <Section
        tone="ivory"
        aria-labelledby="contact-section-heading"
        className="py-16 md:py-24"
      >
        <Container>
          <h2 id="contact-section-heading" className="sr-only">
            Contact details and message form
          </h2>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* ── Left Column: Direct Contact Details ── */}
            <div className="lg:col-span-5">
              <Reveal>
                <dl className="divide-y divide-line border-y border-line">
                  <div className="py-5">
                    <dt className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-gold-700">
                      WhatsApp
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans text-base font-medium text-ink-900 underline underline-offset-4 transition-colors hover:text-whatsapp focus-visible:ring-2 focus-visible:ring-gold-700 focus-visible:outline-hidden rounded-xs"
                      >
                        {siteConfig.contact.whatsapp.display}
                      </a>
                    </dd>
                  </div>

                  <div className="py-5">
                    <dt className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-gold-700">
                      Email
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="font-sans text-base font-medium text-ink-900 underline underline-offset-4 break-all transition-colors hover:text-gold-700 focus-visible:ring-2 focus-visible:ring-gold-700 focus-visible:outline-hidden rounded-xs"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </dd>
                  </div>

                  <div className="py-5">
                    <dt className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-gold-700">
                      Location
                    </dt>
                    <dd className="mt-1.5 space-y-1 font-sans text-base text-text">
                      <p>{siteConfig.contact.address.formatted}</p>
                      <p className="text-muted">
                        Classes are online, for students worldwide
                      </p>
                    </dd>
                  </div>

                  {typeof workingHours === "string" &&
                    workingHours.length > 0 && (
                      <div className="py-5">
                        <dt className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-gold-700">
                          Working hours
                        </dt>
                        <dd className="mt-1.5 font-sans text-base text-text">
                          {workingHours}
                        </dd>
                      </div>
                    )}

                  {(siteConfig.socials.instagram ||
                    siteConfig.socials.facebook) && (
                    <div className="py-5">
                      <dt className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-gold-700">
                        Social
                      </dt>
                      <dd className="mt-2 flex flex-wrap gap-5 font-sans text-base">
                        {siteConfig.socials.instagram && (
                          <a
                            href={siteConfig.socials.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-ink-900 underline underline-offset-4 transition-colors hover:text-gold-700 focus-visible:ring-2 focus-visible:ring-gold-700 focus-visible:outline-hidden rounded-xs"
                          >
                            Instagram
                          </a>
                        )}
                        {siteConfig.socials.facebook && (
                          <a
                            href={siteConfig.socials.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-ink-900 underline underline-offset-4 transition-colors hover:text-gold-700 focus-visible:ring-2 focus-visible:ring-gold-700 focus-visible:outline-hidden rounded-xs"
                          >
                            Facebook
                          </a>
                        )}
                      </dd>
                    </div>
                  )}
                </dl>

                <p className="mt-6 font-sans text-base text-text">
                  Want to try a class?{" "}
                  <Link
                    href="/free-trial"
                    className="font-semibold text-gold-700 underline underline-offset-4 transition-colors hover:text-ink-900 focus-visible:ring-2 focus-visible:ring-gold-700 focus-visible:outline-hidden rounded-xs"
                  >
                    Book your free trial.
                  </Link>
                </p>
              </Reveal>
            </div>

            {/* ── Right Column: Contact Form Card ── */}
            <div className="lg:col-span-7">
              <Reveal delay={0.08}>
                <div className="rounded-card border border-line bg-white p-6 sm:p-8">
                  <div className="border-b border-line pb-6">
                    <h2 className="font-serif text-h2 font-semibold tracking-tight text-ink-900">
                      Send us a message
                    </h2>
                  </div>

                  <div className="pt-6">
                    <ContactForm />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
