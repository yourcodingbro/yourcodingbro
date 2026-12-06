import { getTranslations } from "next-intl/server";
import { Container } from "@yourcodingbro/components";
import HomeCta from "./HomeCta";

// Hand-drawn underline under the headline's key word: the page's one decorative stroke.
function Underlined({ children }: { children: React.ReactNode }) {
  return (
    // Inline, not inline-block: an atomic box lets the closing punctuation wrap onto its own line.
    <span className="relative whitespace-nowrap">
      {children}
      <svg
        className="absolute left-0 bottom-0 w-full h-[0.22em] overflow-visible text-accent"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M2 9C38 4 76 2.5 116 5.5S176 10 198 3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

type HeroLink = { id: string; label: string };

/**
 * The page's strongest moment, with no image: a brand band in both themes (the header stays transparent over it
 * at the top), the hook, one supporting line, the centred contact CTA with its reassurance line, and four quiet
 * links that jump to the matching service.
 */
export default async function Hero() {
  const t = await getTranslations("pages.homepage.hero");
  const links = t.raw("links") as HeroLink[];

  return (
    <section className="ycb-on-brand relative isolate overflow-hidden bg-brand-dark text-brand-fg">
      {/* A tonal shift down the band so it isn't one flat block; no glow. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,var(--brand-dark),var(--brand-darker))]"
      />

      <Container className="max-w-5xl flex flex-col items-center justify-center text-center pt-32 pb-14 sm:pt-40 sm:pb-16 lg:min-h-[min(100svh,50rem)]">
        <h1 className="max-w-[20ch] font-semibold text-[clamp(2.125rem,9vw,2.75rem)] leading-[1.06] sm:text-5xl lg:text-6xl xl:text-[4.25rem] xl:leading-[1.02] tracking-[-0.04em] text-balance [overflow-wrap:break-word]">
          {t.rich("title", {
            // One sentence per line, so the two promises never break into each other.
            line: (chunks) => <span className="block">{chunks}</span>,
            mark: (chunks) => <Underlined>{chunks}</Underlined>,
          })}
        </h1>

        <p className="mt-6 sm:mt-8 max-w-[60ch] text-lg sm:text-xl leading-relaxed text-complementary-lighter text-pretty">
          {t("support")}
        </p>

        <HomeCta tone="onBrand" className="mt-10" />
        <p className="mt-4 max-w-[48ch] text-sm sm:text-base text-complementary-light">
          {t("note")}
        </p>

        <nav
          aria-label={t("linksLabel")}
          className="mt-12 sm:mt-14 w-full max-w-3xl border-t border-brand-fg/15 pt-4"
        >
          <ul className="flex flex-wrap justify-center gap-x-2 sm:gap-x-6">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#service-${link.id}`}
                  className="inline-flex min-h-11 items-center px-2 text-sm sm:text-base text-brand-fg/80 underline decoration-brand-fg/25 underline-offset-4 transition-colors hover:text-brand-fg hover:decoration-brand-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
