import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@yourcodingbro/components";
import type { Testimonial } from "@/types/testimonial";
import HomeCta from "./HomeCta";

export default async function SocialProof() {
  const t = await getTranslations("pages.homepage.socialProof");
  // Hungarian quotes open low: „…”
  const [open, close] = (await getLocale()) === "hu" ? ["„", "”"] : ["“", "”"];
  // Clients only: mentorship quotes stay on the portfolio page.
  const translated = (item: Testimonial) =>
    item.isTranslated && (
      <span className="ml-2 inline-flex rounded-full border border-line px-2 py-0.5 align-middle text-xs font-medium text-fg-muted">
        {t("translatedLabel")}
      </span>
    );
  const [lead, ...rest] = (t.raw("testimonials") as Testimonial[]).filter(
    (item) => !item.kind
  );

  return (
    <section id="testimonials" className="py-20 sm:py-28">
      <Container className="max-w-6xl">
        <h2 className="font-semibold text-fg-primary text-4xl sm:text-5xl tracking-[-0.04em] leading-[1.05]">
          {t("homeTitle")}
        </h2>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-fg-secondary max-w-[56ch]">
          {t("homeDescription")}
        </p>

        <figure className="mt-12 sm:mt-16 max-w-[52rem]">
          <blockquote className="font-medium text-fg-primary text-2xl sm:text-3xl leading-[1.3] lg:leading-tight tracking-tight">
            {open}
            {lead.quote}
            {close}
          </blockquote>
          <figcaption className="mt-6 text-base text-fg-muted">
            <span className="font-semibold text-fg-primary">{lead.author}</span>
            , {lead.role}
            {translated(lead)}
          </figcaption>
        </figure>

        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
          {rest.map((item) => (
            <figure key={item.author} className="pt-6 border-t border-line">
              <blockquote className="text-base leading-relaxed text-fg-secondary">
                {open}
                {item.quote}
                {close}
              </blockquote>
              <figcaption className="mt-5 text-sm text-fg-muted">
                <span className="font-semibold text-fg-primary">
                  {item.author}
                </span>
                , {item.role}
                {translated(item)}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 sm:mt-16 pt-10 border-t border-line flex flex-col items-center text-center gap-6">
          <p className="text-lg font-medium text-fg-primary max-w-[44ch]">
            {t("ctaLead")}
          </p>
          <HomeCta />
        </div>
      </Container>
    </section>
  );
}
