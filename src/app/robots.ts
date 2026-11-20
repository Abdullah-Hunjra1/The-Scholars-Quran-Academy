import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const allowIndexing = process.env.ALLOW_INDEXING === "true";
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  if (allowIndexing) {
    return {
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: "/styleguide",
      },
      sitemap: `${baseUrl}/sitemap.xml`,
    };
  }

  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
