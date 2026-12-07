import { getLocale, getTranslations } from "next-intl/server";
import type { BreadcrumbList, WithContext } from "schema-dts";
import { Container } from "@yourcodingbro/components";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl, type Href } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { RESPONSE_HOURS } from "@/config";
import Header from "./Header";
import Footer from "./Footer";
import HomeCta from "./sections/HomeCta";

export type Crumb = { label: string; href: Href };

type SubpageLayoutProps = {
  title: string;
  intro?: string;
  /** Trail above the H1; the last crumb is the current page. Also emitted as BreadcrumbList JSON-LD. */
  breadcrumbs?: Crumb[];
  /** The closing contact band; off on the Contact page itself. */
  contactBand?: boolean;
  children: React.ReactNode;
};

/**
 * The shell every subpage shares: the on-brand header, a brand band with breadcrumbs, the H1 and one intro line
 * (the homepage hero in miniature), the page's sections, a closing contact band and the footer.
 * .ycb-home carries the site-wide focus, CTA, text-wrap, anchor-offset and reduced-motion rules from globals.css.
 */
export default async function SubpageLayout({
  title,
  intro,
  breadcrumbs,
  contactBand = true,
  children,
}: SubpageLayoutProps) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("pages.subpage");

  const breadcrumbSchema: WithContext<BreadcrumbList> | null = breadcrumbs
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.label,
          item: absoluteUrl(locale, c.href),
        })),
      }
    : null;

  return (
    <div className="ycb-home contents">
      {breadcrumbSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      )}
      <Header />
      <main className="flex-1">
        <section className="ycb-on-brand relative isolate overflow-hidden bg-brand-dark text-brand-fg">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,var(--brand-dark),var(--brand-darker))]"
          />
          <Container className="max-w-6xl pt-28 pb-14 sm:pt-36 sm:pb-20">
            {breadcrumbs && (
              <nav aria-label={t("breadcrumbLabel")} className="mb-6">
                <ol className="flex flex-wrap items-center gap-x-2 text-sm text-brand-fg/70">
                  {breadcrumbs.map((c, i) => {
                    const last = i === breadcrumbs.length - 1;
                    return (
                      <li key={i} className="flex items-center gap-2">
                        {last ? (
                          <span aria-current="page" className="text-brand-fg">
                            {c.label}
                          </span>
                        ) : (
                          <>
                            <Link
                              href={c.href}
                              className="inline-flex min-h-11 items-center underline decoration-brand-fg/25 underline-offset-4 hover:text-brand-fg hover:decoration-brand-fg transition-colors"
                            >
                              {c.label}
                            </Link>
                            <span aria-hidden="true">/</span>
                          </>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </nav>
            )}
            <h1 className="max-w-[22ch] font-semibold text-[clamp(2.25rem,8vw,2.75rem)] sm:text-5xl lg:text-6xl leading-[1.04] tracking-[-0.04em] text-balance [overflow-wrap:break-word]">
              {title}
            </h1>
            {intro && (
              <p className="mt-6 max-w-[60ch] text-lg sm:text-xl leading-relaxed text-complementary-lighter text-pretty">
                {intro}
              </p>
            )}
            {/* The contact action in the first view, as on the homepage (on phones the header keeps it in the menu). */}
            {contactBand && <HomeCta target="page" className="mt-8" />}
          </Container>
        </section>

        {children}

        {contactBand && <ContactBand />}
      </main>
      {process.env.CONTACT_EMAIL && <Footer contactEmail={process.env.CONTACT_EMAIL} />}
    </div>
  );
}

/** A content section inside the shell: the homepage's spacing, heading scale and surface bands. */
export function PageSection({
  id,
  title,
  description,
  surface = false,
  action,
  children,
}: {
  id?: string;
  title?: string;
  description?: string;
  /** A surface band with hairlines, as the homepage alternates bg and surface. */
  surface?: boolean;
  /** A quiet link at the heading's right, like the homepage's "All work". */
  action?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("py-20 sm:py-24", surface && "bg-surface border-y border-line")}>
      <Container className="max-w-6xl">
        {(title || action) && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
            <div>
              {title && (
                <h2 className="font-semibold text-fg-primary text-3xl sm:text-4xl tracking-[-0.035em] leading-[1.1]">
                  {title}
                </h2>
              )}
              {description && (
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-fg-secondary max-w-[56ch]">{description}</p>
              )}
            </div>
            {action}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}

/** The subpages' closing call to action: the homepage contact band's heading, leading to the Contact page. */
async function ContactBand() {
  const t = await getTranslations("pages.homepage.contact");
  return (
    <section className="ycb-on-brand bg-brand-darker text-brand-fg py-20 sm:py-24">
      <Container className="max-w-6xl flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="font-semibold text-4xl sm:text-5xl tracking-[-0.04em] leading-[1.04] max-w-[18ch] text-balance">
            {t("homeTitle")}
          </h2>
          <p className="mt-5 max-w-[48ch] text-base sm:text-lg leading-relaxed text-complementary-lighter">
            {t("homeDescription", { hours: RESPONSE_HOURS })}
          </p>
        </div>
        <HomeCta target="page" className="shrink-0" />
      </Container>
    </section>
  );
}
