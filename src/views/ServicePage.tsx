import { getTranslations } from "next-intl/server";
import { Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PROJECT_SERVICE, SERVICE_IDS, servicePath, type ServiceId } from "@/data/services";
import { getWork } from "@/lib/queries/projects-server";
import SubpageLayout, { PageSection } from "@/lib/layout/SubpageLayout";
import { ServiceExample, type ServiceItem } from "@/lib/layout/sections/Services";
import { homeLink } from "@/lib/layout/sections/HomeCta";
import WorkList from "@/lib/components/work/WorkList";
import { cn } from "@/lib/utils";

/** Which of the homepage's typical timelines (process.timelines) applies to a service; automation has none. */
const TIMELINE: Partial<Record<ServiceId, number>> = { website: 0, ecommerce: 0, custom: 1 };

/**
 * The common service-page template: what the service covers beside its worked example, the real work in that
 * area (or an honest note when there is none), the typical timeline, the other services, then the contact band.
 * Copy: pages.homepage.services.homeItems (title, description, example) and pages.servicePages.<id>.
 */
export default async function ServicePage({ id }: { id: ServiceId }) {
  const t = await getTranslations("pages.servicePage");
  const tPage = await getTranslations(`pages.servicePages.${id}`);
  const tServices = await getTranslations("pages.homepage.services");
  const tProcess = await getTranslations("pages.homepage.process");
  const tSub = await getTranslations("pages.subpage");
  const tWork = await getTranslations("pages.homepage.work");

  const items = tServices.raw("homeItems") as ServiceItem[];
  const item = items.find((i) => i.id === id)!;
  const scope = tPage.raw("scope") as string[];
  const timeline = TIMELINE[id] !== undefined ? (tProcess.raw("timelines") as [string, string][])[TIMELINE[id]] : null;
  const work = (await getWork()).filter((w) => PROJECT_SERVICE[w.id] === id);

  return (
    <SubpageLayout
      title={tPage("title")}
      intro={item.description}
      breadcrumbs={[
        { label: tSub("home"), href: "/" },
        { label: t("services"), href: "/services" },
        { label: item.title, href: servicePath(id) },
      ]}
    >
      <PageSection>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <h2 className="font-semibold text-fg-primary text-3xl sm:text-4xl tracking-[-0.035em] leading-[1.1]">
              {t("scopeTitle")}
            </h2>
            <ul className="mt-6 border-t border-line">
              {scope.map((line) => (
                <li key={line} className="flex gap-3 py-3.5 border-b border-line text-[15px] sm:text-base leading-relaxed text-fg-secondary">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent-dark" strokeWidth={2.25} />
                  {line}
                </li>
              ))}
            </ul>
            {timeline && (
              <dl className="mt-8 flex gap-4 text-[15px]">
                <dt className="text-fg-muted light:text-fg-secondary">{t("timeline")}</dt>
                <dd className="font-mono tabular-nums font-medium text-fg-primary">{timeline[1]}</dd>
              </dl>
            )}
            <p className="mt-6 text-[15px] text-fg-secondary">
              {t.rich("process", {
                link: (chunks) => (
                  <Link href={{ pathname: "/", hash: "process" }} className={homeLink}>
                    {chunks}
                  </Link>
                ),
              })}
            </p>
          </div>
          <ServiceExample item={item} />
        </div>
      </PageSection>

      <PageSection
        surface
        title={t("workTitle")}
        description={work.length ? undefined : t(`noWork.${id === "automation" ? "automation" : "other"}`)}
        action={
          <Link href="/portfolio" className={cn(homeLink, "shrink-0 self-start sm:self-auto inline-flex min-h-11 items-center text-base")}>
            {tWork("allWork")}
          </Link>
        }
      >
        {work.length > 0 && <WorkList items={work} linkService={false} />}
      </PageSection>

      <PageSection title={t("otherTitle")}>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {SERVICE_IDS.filter((s) => s !== id).map((s) => (
            <li key={s}>
              <Link href={servicePath(s)} className={cn(homeLink, "inline-flex min-h-11 items-center text-base")}>
                {items.find((i) => i.id === s)?.title}
              </Link>
            </li>
          ))}
        </ul>
      </PageSection>
    </SubpageLayout>
  );
}
