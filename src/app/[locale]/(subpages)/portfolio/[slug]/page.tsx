import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { CASE_STUDIES } from "@/data/selected-work";
import { pageMetadata } from "@/lib/seo";
import CaseStudyPage from "@/views/CaseStudyPage";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

// Only projects listed in CASE_STUDIES get a page; every other slug is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!CASE_STUDIES.some((c) => c.slug === slug)) return {};
  const t = await getTranslations({ locale, namespace: `pages.caseStudies.${slug}` });
  return pageMetadata({
    locale,
    href: { pathname: "/portfolio/[slug]", params: { slug } },
    title: t("title"),
    description: t("intro"),
  });
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) notFound();
  return <CaseStudyPage slug={study.slug} projectId={study.projectId} />;
}
