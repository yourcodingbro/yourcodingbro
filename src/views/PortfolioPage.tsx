import { getTranslations } from "next-intl/server";
import { getWork } from "@/lib/queries/projects-server";
import SubpageLayout, { PageSection } from "@/lib/layout/SubpageLayout";
import WorkList from "@/lib/components/work/WorkList";

/** /portfolio: every project in Supabase, server-rendered, each linking to its service page. */
export default async function PortfolioPage() {
  const t = await getTranslations("pages.portfolioPage");
  const tSub = await getTranslations("pages.subpage");
  const work = await getWork();

  return (
    <SubpageLayout
      title={t("title")}
      intro={t("intro")}
      breadcrumbs={[
        { label: tSub("home"), href: "/" },
        { label: t("breadcrumb"), href: "/portfolio" },
      ]}
    >
      <PageSection>
        {work.length > 0 ? (
          <WorkList items={work} headingLevel="h2" />
        ) : (
          <p role="status" className="py-12 text-center text-fg-secondary">
            {t("error")}
          </p>
        )}
      </PageSection>
    </SubpageLayout>
  );
}
