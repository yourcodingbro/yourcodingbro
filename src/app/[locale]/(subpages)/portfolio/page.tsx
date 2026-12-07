import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import PortfolioPage from "@/views/PortfolioPage";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.portfolioPage.seo" });
  return pageMetadata({ locale, href: "/portfolio", title: t("title"), description: t("description") });
}

export default function Portfolio() {
  return <PortfolioPage />;
}
