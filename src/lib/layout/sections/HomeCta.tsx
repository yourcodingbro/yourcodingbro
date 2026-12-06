import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Button } from "@yourcodingbro/components";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type HomeCtaProps = {
  className?: string;
  /** "home" scrolls to the homepage form (#contact); "page" opens the Contact page in the active locale (subpages). */
  target?: "home" | "page";
};

/** The site's one call to action, one wording everywhere. Colours come from .ycb-cta-on-brand in globals.css. */
export default async function HomeCta({ className, target = "home" }: HomeCtaProps) {
  const t = await getTranslations("pages.homepage");
  const label = (
    <>
      {t("cta")}
      <ArrowRight aria-hidden="true" className="shrink-0" />
    </>
  );

  return (
    <Button
      asChild
      size="lg"
      className={cn(
        // Wraps instead of clipping: the Hungarian label is wider than a 320px phone.
        "h-auto min-h-12 max-w-full whitespace-normal rounded-full border-transparent px-6 py-3 text-left text-base font-medium shadow-none transition-colors focus-visible:ring-0",
        "ycb-cta-on-brand",
        className
      )}
    >
      {target === "home" ? <a href="#contact">{label}</a> : <Link href="/contact">{label}</Link>}
    </Button>
  );
}

/** Plain text link in the homepage style: brand underline, brand text on light. */
export const homeLink =
  "font-medium text-fg-primary underline decoration-brand-lighter decoration-2 underline-offset-[6px] hover:decoration-current light:text-brand light:decoration-brand/40 light:hover:decoration-brand transition-colors";
