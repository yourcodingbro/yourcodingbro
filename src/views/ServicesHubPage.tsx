import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { servicePath } from "@/data/services";
import SubpageLayout, { PageSection } from "@/lib/layout/SubpageLayout";
import type { ServiceItem } from "@/lib/layout/sections/Services";
import { homeLink } from "@/lib/layout/sections/HomeCta";
import { cn } from "@/lib/utils";

/** /services: the four services, each a row that leads to its own page. */
export default async function ServicesHubPage() {
  const t = await getTranslations("pages.servicesHub");
  const tServices = await getTranslations("pages.homepage.services");
  const tSub = await getTranslations("pages.subpage");
  const items = tServices.raw("homeItems") as ServiceItem[];

  return (
    <SubpageLayout
      title={t("title")}
      intro={tServices("homeDescription")}
      breadcrumbs={[
        { label: tSub("home"), href: "/" },
        { label: t("breadcrumb"), href: "/services" },
      ]}
    >
      <PageSection>
        <ul className="border-t border-line">
          {items.map((item) => (
            <li
              key={item.id}
              className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 lg:gap-16 py-8 sm:py-10 border-b border-line"
            >
              <h2 className="font-semibold text-fg-primary text-2xl sm:text-[2rem] tracking-[-0.035em] leading-tight">
                <Link
                  href={servicePath(item.id)}
                  className="hover:underline underline-offset-[6px] decoration-2 decoration-brand-lighter light:decoration-brand/40"
                >
                  {item.title}
                </Link>
              </h2>
              <div>
                <p className="text-[15px] sm:text-base leading-relaxed text-fg-secondary max-w-[56ch]">
                  {item.description}
                </p>
                <Link
                  href={servicePath(item.id)}
                  className={cn(
                    homeLink,
                    "mt-4 inline-flex min-h-11 items-center gap-1.5 text-[15px]"
                  )}
                >
                  {tServices("more")}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-[15px] text-fg-secondary">
          {t.rich("process", {
            link: (chunks) => (
              <Link
                href={{ pathname: "/", hash: "process" }}
                className={homeLink}
              >
                {chunks}
              </Link>
            ),
          })}
        </p>
      </PageSection>
    </SubpageLayout>
  );
}
