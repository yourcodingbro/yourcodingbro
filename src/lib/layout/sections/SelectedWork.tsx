import { getTranslations } from "next-intl/server";
import { Container } from "@yourcodingbro/components";
import { Link } from "@/i18n/navigation";
import { SELECTED_WORK } from "@/data/selected-work";
import { getWork } from "@/lib/queries/projects-server";
import WorkList from "@/lib/components/work/WorkList";
import { cn } from "@/lib/utils";
import { homeLink } from "./HomeCta";

/** The homepage shortlist: up to three real projects, each a different service, with a quiet link to the full portfolio. */
export default async function SelectedWork() {
  const t = await getTranslations("pages.homepage.work");
  const items = await getWork(SELECTED_WORK);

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

        <WorkList items={items} />
      </Container>
    </section>
  );
}
