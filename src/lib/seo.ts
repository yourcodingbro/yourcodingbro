import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { BASE_URL } from "@/config";

export type Href = Parameters<typeof getPathname>[0]["href"];

/** The public URL of an internal path in a locale: https://yourcodingbro.com/szolgaltatasok, …/en/services. */
export const absoluteUrl = (locale: Locale, href: Href) => `${BASE_URL}${getPathname({ locale, href })}`;

const OG_LOCALE: Record<Locale, string> = { hu: "hu_HU", en: "en_US" };

/**
 * Metadata for an indexable subpage: the title (the layout template adds "| YourCodingBro"), description,
 * self-canonical, reciprocal hreflang for both locales (x-default: the unprefixed URL, which detects the
 * visitor's language), Open Graph and Twitter cards.
 */
export function pageMetadata({
  locale,
  href,
  title,
  description,
}: {
  locale: Locale;
  href: Href;
  title: string;
  description: string;
}): Metadata {
  const url = absoluteUrl(locale, href);
  const fullTitle = `${title} | YourCodingBro`;

  return {
    metadataBase: new URL(BASE_URL),
    title,
    description,
    authors: [{ name: "Viktor Nagy", url: BASE_URL }],
    creator: "Viktor Nagy",
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(l, href)])),
        "x-default": absoluteUrl(routing.defaultLocale, href),
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "YourCodingBro",
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      type: "website",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, creator: "@yourcodingbro" },
    robots: { index: true, follow: true },
  };
}
