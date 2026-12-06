import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SERVICE_IDS, servicePath } from "@/data/services";
import { CASE_STUDIES } from "@/data/selected-work";
import { absoluteUrl, type Href } from "@/lib/seo";

// Every indexable page, once per locale, each entry listing both language versions.
const PAGES: Href[] = [
  "/",
  "/services",
  ...SERVICE_IDS.map(servicePath),
  "/portfolio",
  ...CASE_STUDIES.map(({ slug }) => ({ pathname: "/portfolio/[slug]" as const, params: { slug } })),
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, href),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: href === "/" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(l, href)])),
      },
    }))
  );
}
