import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { SERVICE_IDS, servicePath, type ServiceId } from "@/data/services";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { PERSON_ID } from "@/config";
import ServicePage from "@/views/ServicePage";

type Props = { params: Promise<{ locale: Locale; service: string }> };

// The four service pages; their public URLs are localised in src/i18n/routing.ts.
export const dynamicParams = false;
export function generateStaticParams() {
  return SERVICE_IDS.map((service) => ({ service }));
}

const isService = (s: string): s is ServiceId => (SERVICE_IDS as readonly string[]).includes(s);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, service } = await params;
  if (!isService(service)) return {};
  const t = await getTranslations({ locale, namespace: `pages.servicePages.${service}` });
  return pageMetadata({ locale, href: servicePath(service), title: t("title"), description: t("description") });
}

export default async function Service({ params }: Props) {
  const { locale, service } = await params;
  if (!isService(service)) notFound();
  const t = await getTranslations({ locale, namespace: `pages.servicePages.${service}` });
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t("title"),
    description: t("description"),
    url: absoluteUrl(locale, servicePath(service)),
    provider: { "@id": PERSON_ID },
    areaServed: { "@type": "Place", name: "Worldwide" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ServicePage id={service} />
    </>
  );
}
