import { SkipLink } from "@/components/layout/SkipLink";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { JsonLd } from "@/components/shared/JsonLd";
import { siteConfig } from "@/config/site";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const socials = [
    siteConfig.socials.instagram,
    siteConfig.socials.facebook,
  ].filter((url): url is string => Boolean(url));

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    email: siteConfig.contact.email,
    telephone: "+923418466031",
    address: {
      "@type": "PostalAddress",
      streetAddress: "H-10",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    areaServed: "Worldwide",
    founder: { "@type": "Person", name: "Hafiz Okasha Saif" },
    ...(socials.length > 0 ? { sameAs: socials } : {}),
    ...(siteConfig.hasBrandLogo
      ? { logo: `${siteConfig.url}/brand/logo.png` }
      : {}),
  };

  return (
    <div className="bg-ivory-50 text-text relative flex min-h-screen flex-col">
      <JsonLd data={organizationJsonLd} />
      <SkipLink />
      <Navbar />
      <main id="content" className="flex-1 focus:outline-hidden">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
