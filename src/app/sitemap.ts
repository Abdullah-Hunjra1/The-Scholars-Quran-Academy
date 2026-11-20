import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { coursesData } from "@/data/courses";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const courseRoutes = coursesData.map(
    (course) => `${baseUrl}/courses/${course.slug}`
  );

  // Exact order: /, /courses, each course, /about, /free-trial, /contact, /faq, /privacy-policy, /terms
  const orderedRoutes = [
    baseUrl,
    `${baseUrl}/courses`,
    ...courseRoutes,
    `${baseUrl}/about`,
    `${baseUrl}/free-trial`,
    `${baseUrl}/contact`,
    `${baseUrl}/faq`,
    `${baseUrl}/privacy-policy`,
    `${baseUrl}/terms`,
  ];

  return orderedRoutes.map((url) => ({
    url,
  }));
}
