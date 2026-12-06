import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Button } from "@yourcodingbro/components";
import { cn } from "@/lib/utils";

type HomeCtaProps = {
  /** "onBrand" only where the CTA sits directly on a brand band; colours come from .ycb-cta-primary / .ycb-cta-on-brand in globals.css. */
  tone?: "default" | "onBrand";
  className?: string;
};

/** The homepage's one call to action. Every instance opens the same contact form (#contact). */
export default async function HomeCta({
  tone = "default",
  className,
}: HomeCtaProps) {
  const t = await getTranslations("pages.homepage");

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
      <a href="#contact">
        {t("cta")}
        <ArrowRight aria-hidden="true" className="shrink-0" />
      </a>
    </Button>
  );
}

/** Plain text link in the homepage style: brand underline, brand text on light. */
export const homeLink =
  "font-medium text-fg-primary underline decoration-brand-lighter decoration-2 underline-offset-[6px] hover:decoration-current light:text-brand light:decoration-brand/40 light:hover:decoration-brand transition-colors";
