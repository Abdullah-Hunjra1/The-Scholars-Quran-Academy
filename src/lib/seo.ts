import { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface MetadataProps {
  title?: string;
  absoluteTitle?: boolean;
  description?: string;
  path?: string;
  noIndex?: boolean;
  image?: string;
}

export function buildMetadata({
  title,
  absoluteTitle = false,
  description = siteConfig.description,
  path = "",
  noIndex = false,
  image = "/brand/og-image.png",
}: MetadataProps = {}): Metadata {
  const url = path
    ? `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`
    : siteConfig.url;
  const isIndexed = siteConfig.allowIndexing && !noIndex;

  const pageTitle = title
    ? absoluteTitle
      ? title
      : `${title} | ${siteConfig.name}`
    : siteConfig.name;

  const resolvedTitle = title
    ? absoluteTitle
      ? { absolute: title }
      : title
    : { default: siteConfig.name, template: `%s | ${siteConfig.name}` };

  return {
    title: resolvedTitle,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
    },
    robots: {
      index: isIndexed,
      follow: isIndexed,
      googleBot: {
        index: isIndexed,
        follow: isIndexed,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: pageTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [image],
    },
  };
}
