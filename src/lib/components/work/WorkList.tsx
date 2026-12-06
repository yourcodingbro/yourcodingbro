import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { servicePath } from "@/data/services";
import type { WorkItem } from "@/lib/queries/projects-server";
import { cn } from "@/lib/utils";
import { homeLink } from "@/lib/layout/sections/HomeCta";

type HeroLink = { id: string; label: string };

/**
 * Real projects as rows: image, service, name, plain-language description, live link. Shared by the homepage's
 * Selected work, the portfolio and the service pages. Titles and descriptions come from pages.projects.items.
 * linkService: the service label links to its service page (off on that service's own page).
 */
export default async function WorkList({
  items,
  linkService = true,
  headingLevel: Heading = "h3",
}: {
  items: WorkItem[];
  linkService?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const t = await getTranslations("pages.homepage.work");
  const tProjects = await getTranslations("pages.projects");
  const services = (await getTranslations("pages.homepage.hero")).raw("links") as HeroLink[];

  return (
    <ul className="border-t border-line">
      {items.map((item) => {
        const host = item.link ? new URL(item.link).hostname.replace(/^www\./, "") : null;
        const altKey = `imageAlt.${item.id}`;
        const serviceLabel = services.find((s) => s.id === item.service)?.label;
        const descKey = `items.${item.id}.description`;
        return (
          <li
            key={item.id}
            id={`project-${item.id}`}
            className="grid grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-5 sm:gap-8 lg:gap-12 py-8 sm:py-10 border-b border-line sm:items-center"
          >
            <div className="relative aspect-[2/1] sm:aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-bg">
              <Image
                src={item.image}
                // Logo thumbnails repeat the project name beside them, so only real screens get a description.
                alt={t.has(altKey) ? t(altKey) : ""}
                fill
                // Explicit: the rows sit below the fold, and server and client otherwise disagree on the default.
                loading="lazy"
                // A third of the 1152px container on desktop, two-fifths on tablets, full width on phones.
                sizes="(min-width: 1024px) 370px, (min-width: 640px) 40vw, 100vw"
                className="object-cover"
              />
            </div>

            <div>
              {serviceLabel &&
                (linkService && item.service ? (
                  <Link
                    href={servicePath(item.service)}
                    className="inline-flex min-h-11 items-center text-sm text-fg-muted light:text-fg-secondary underline decoration-line underline-offset-4 hover:text-fg-primary hover:decoration-current transition-colors"
                  >
                    {serviceLabel}
                  </Link>
                ) : (
                  <p className="text-sm text-fg-muted light:text-fg-secondary">{serviceLabel}</p>
                ))}
              <Heading className="mt-1 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-fg-primary">
                {item.name}
              </Heading>
              {tProjects.has(descKey) && (
                <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-fg-secondary max-w-[54ch]">
                  {tProjects(descKey)}
                </p>
              )}
              {item.link && host && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(homeLink, "mt-4 inline-flex min-h-11 items-center gap-1.5 text-[15px]")}
                >
                  {t("visit", { host })}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                  <span className="sr-only">{t("newTab")}</span>
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
