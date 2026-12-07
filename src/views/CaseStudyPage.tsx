import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { servicePath } from "@/data/services";
import { getWork } from "@/lib/queries/projects-server";
import SubpageLayout, { PageSection } from "@/lib/layout/SubpageLayout";
import WorkList from "@/lib/components/work/WorkList";
import { homeLink } from "@/lib/layout/sections/HomeCta";
import { cn } from "@/lib/utils";

/**
 * The common case-study template: the project row, then three sections from pages.caseStudies.<slug>:
 * problem, what I built, outcome (each a list of short paragraphs), and a link back to the service.
 * Only for projects in CASE_STUDIES, which need verified material for all three.
 */
export default async function CaseStudyPage({ slug, projectId }: { slug: string; projectId: string }) {
  const t = await getTranslations("pages.caseStudy");
  const tCase = await getTranslations(`pages.caseStudies.${slug}`);
  const tSub = await getTranslations("pages.subpage");
  const tPortfolio = await getTranslations("pages.portfolioPage");
  const tHero = await getTranslations("pages.homepage.hero");
  const [project] = await getWork([projectId]);
  const serviceLabel = (tHero.raw("links") as { id: string; label: string }[]).find((s) => s.id === project?.service)?.label;

  return (
    <SubpageLayout
      title={tCase("title")}
      intro={tCase("intro")}
      breadcrumbs={[
        { label: tSub("home"), href: "/" },
        { label: tPortfolio("breadcrumb"), href: "/portfolio" },
        { label: project?.name ?? tCase("title"), href: { pathname: "/portfolio/[slug]", params: { slug } } },
      ]}
    >
      {project && (
        <PageSection>
          <WorkList items={[project]} headingLevel="h2" />
        </PageSection>
      )}
      {(["problem", "built", "outcome"] as const).map((part, i) => (
        <PageSection key={part} surface={i % 2 === 0} title={t(part)}>
          <div className="max-w-[64ch] space-y-4 text-base sm:text-lg leading-relaxed text-fg-secondary">
            {(tCase.raw(part) as string[]).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </PageSection>
      ))}
      {project?.service && serviceLabel && (
        <PageSection>
          <Link href={servicePath(project.service)} className={cn(homeLink, "inline-flex min-h-11 items-center gap-1.5 text-base")}>
            {t("service", { service: serviceLabel })}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </PageSection>
      )}
    </SubpageLayout>
  );
}
