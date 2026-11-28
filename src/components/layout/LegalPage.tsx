import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { LEGAL_LAST_UPDATED, type LegalDocument } from "@/data/legal";
import { PageHero } from "@/components/shared/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

export interface LegalPageProps {
  document: LegalDocument;
  path: string;
}

export function LegalPage({ document, path }: LegalPageProps) {
  const waUrl = getWhatsAppUrl();

  return (
    <>
      <PageHero
        tone="ink"
        eyebrow="Legal"
        title={document.title}
        description={document.heroDescription}
        breadcrumbs={
          <Breadcrumbs
            isDark
            items={[
              { label: "Home", href: "/" },
              { label: document.title, href: path },
            ]}
          />
        }
        actions={
          <p className="font-sans text-sm text-ivory-50/70">
            Last updated: {LEGAL_LAST_UPDATED}
          </p>
        }
      />

      <Section tone="ivory" className="py-16 md:py-24">
        <Container>
          <article className="mx-auto max-w-[720px] space-y-10">
            {document.sections.map((section) => (
              <section key={section.id} aria-labelledby={section.id}>
                <h2
                  id={section.id}
                  className="font-serif text-[24px] leading-snug font-semibold tracking-tight text-ink-900"
                >
                  {section.heading}
                </h2>

                {section.paragraphs?.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="mt-3 font-sans text-base leading-[1.75] text-text sm:text-[17px]"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.inlineLink && (
                  <p className="mt-3 font-sans text-base leading-[1.75] text-text sm:text-[17px]">
                    {section.inlineLink.before}
                    <Link
                      href={section.inlineLink.href}
                      className="font-medium text-gold-700 underline underline-offset-4 transition-colors hover:text-ink-900 focus-visible:ring-2 focus-visible:ring-gold-700 focus-visible:outline-hidden rounded-xs"
                    >
                      {section.inlineLink.label}
                    </Link>
                    {section.inlineLink.after}
                  </p>
                )}

                {section.list && (
                  <ul className="mt-4 space-y-2.5 font-sans text-base leading-[1.75] text-text sm:text-[17px]">
                    {section.list.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-gold-500"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.afterListParagraphs?.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="mt-4 font-sans text-base leading-[1.75] text-text sm:text-[17px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            {/* ── Final Section: Contact us ── */}
            <section
              aria-labelledby="contact-us"
              className="border-t border-line pt-8"
            >
              <h2
                id="contact-us"
                className="font-serif text-[24px] leading-snug font-semibold tracking-tight text-ink-900"
              >
                Contact us
              </h2>
              <ul className="mt-4 space-y-2.5 font-sans text-base leading-[1.75] text-text sm:text-[17px]">
                <li className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-gold-500"
                  />
                  <span>
                    Email:{" "}
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-ink-900 underline underline-offset-4 break-all transition-colors hover:text-gold-700 focus-visible:ring-2 focus-visible:ring-gold-700 focus-visible:outline-hidden rounded-xs"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-gold-500"
                  />
                  <span>
                    WhatsApp:{" "}
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-ink-900 underline underline-offset-4 transition-colors hover:text-whatsapp focus-visible:ring-2 focus-visible:ring-gold-700 focus-visible:outline-hidden rounded-xs"
                    >
                      {siteConfig.contact.whatsapp.display}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-gold-500"
                  />
                  <span>{siteConfig.contact.address.formatted}</span>
                </li>
              </ul>
            </section>
          </article>
        </Container>
      </Section>
    </>
  );
}
