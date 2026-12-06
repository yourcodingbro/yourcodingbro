import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@yourcodingbro/components";
import { Link } from "@/i18n/navigation";
import { createClient } from "@/supabase/server";
import { SELECTED_WORK } from "@/data/selected-work";
import { cn } from "@/lib/utils";
import { homeLink } from "./HomeCta";

type HeroLink = { id: string; label: string };

/**
 * The homepage shortlist: a static list of up to three real projects, each a different service, with a quiet
 * link to the full portfolio. Names, links and images come from Supabase; titles and descriptions from the
 * locale files (pages.projects), so the plain-language copy wins over the database text.
 */
export default async function SelectedWork() {
  const t = await getTranslations("pages.homepage.work");
  const tProjects = await getTranslations("pages.projects");
  const services = (await getTranslations("pages.homepage.hero")).raw("links") as HeroLink[];

  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("id, name, link, thumbnail")
    .in(
      "id",
      SELECTED_WORK.map((w) => w.id)
    );

  // Shortlist order, skipping any project the query didn't return (on an error the list is empty and the link remains).
  const items = SELECTED_WORK.flatMap((w) => {
    const row = data?.find((r) => r.id === w.id);
    return row ? [{ ...w, ...row }] : [];
  });

  return (
    <section id="portfolio" className="bg-surface py-20 sm:py-24 border-y border-line">
      <Container className="max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <h2 className="font-semibold text-fg-primary text-4xl sm:text-5xl tracking-[-0.04em] leading-[1.05]">
              {t("title")}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-fg-secondary max-w-[56ch]">
              {t("description")}
            </p>
          </div>
          <Link href="/portfolio" className={cn(homeLink, "shrink-0 self-start sm:self-auto inline-flex min-h-11 items-center text-base")}>
            {t("allWork")}
          </Link>
        </div>

        <ul className="border-t border-line">
          {items.map((item) => {
            const host = item.link ? new URL(item.link).hostname.replace(/^www\./, "") : null;
            const altKey = `imageAlt.${item.id}`;
            return (
              <li
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-5 sm:gap-8 lg:gap-12 py-8 sm:py-10 border-b border-line sm:items-center"
              >
                <div className="relative aspect-[2/1] sm:aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-bg">
                  <Image
                    src={item.image ?? item.thumbnail}
                    // Logo thumbnails repeat the project name beside them, so only real screens get a description.
                    alt={t.has(altKey) ? t(altKey) : ""}
                    fill
                    // A third of the 1152px container on desktop, two-fifths on tablets, full width on phones.
                    sizes="(min-width: 1024px) 370px, (min-width: 640px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div>
                  <p className="text-sm text-fg-muted light:text-fg-secondary">
                    {services.find((s) => s.id === item.service)?.label}
                  </p>
                  <h3 className="mt-1 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-fg-primary">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-fg-secondary max-w-[54ch]">
                    {tProjects(`items.${item.id}.description`)}
                  </p>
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
      </Container>
    </section>
  );
}
