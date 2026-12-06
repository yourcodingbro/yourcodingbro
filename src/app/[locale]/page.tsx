import type { Metadata } from "next";
import type { FAQPage, WithContext } from "schema-dts";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Header from "@/lib/layout/Header";
import Footer from "@/lib/layout/Footer";
import Hero from "@/lib/layout/sections/Hero";
import Services from "@/lib/layout/sections/Services";
import Process from "@/lib/layout/sections/Process";
import SelectedWork from "@/lib/layout/sections/SelectedWork";
import SocialProof from "@/lib/layout/sections/SocialProof";
import HomeContact from "@/lib/layout/sections/HomeContact";
import FAQ from "@/lib/layout/sections/FAQ";
import { BASE_URL } from "@/config";
import {
  getPersonSchema,
  getServiceSchema,
  getWebsiteSchema,
} from "@/schemas/rich-schemas";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.homepage.seo" });

  const title = t("title");
  const description = t("description");
  const ogLocale = t("ogLocale");
  const keywords = t("keywords")
    .split(",")
    .map((k) => k.trim());

  return {
    metadataBase: new URL(BASE_URL),
    title,
    description,
    keywords,
    authors: [{ name: "Viktor Nagy", url: BASE_URL }],
    creator: "Viktor Nagy",
    openGraph: {
      title,
      description,
      url: `${BASE_URL}/${locale}`,
      siteName: "YourCodingBro",
      locale: ogLocale,
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => (l === "hu" ? "hu_HU" : "en_US")),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@yourcodingbro",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: `${BASE_URL}/${locale}`,
      languages: {
        ...Object.fromEntries(
          routing.locales.map((l) => [l, `${BASE_URL}/${l}`])
        ),
        "x-default": `${BASE_URL}/en`,
      },
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const tFaq = await getTranslations({ locale, namespace: "pages.homepage.faq" });

  const faqItems = tFaq.raw("items") as { question: string; answer: string }[];

  const [personSchema, websiteSchema, serviceSchema] = await Promise.all([
    getPersonSchema(locale),
    getWebsiteSchema(locale),
    getServiceSchema(locale),
  ]);

  const faqSchema: WithContext<FAQPage> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header home />
      <main className="ycb-home">
        <Hero />
        <Services />
        <Process />
        <SocialProof />
        <SelectedWork />
        <FAQ />
        <HomeContact />
      </main>
      {process.env.CONTACT_EMAIL && (
        <Footer contactEmail={process.env.CONTACT_EMAIL} />
      )}
    </>
  );
}
