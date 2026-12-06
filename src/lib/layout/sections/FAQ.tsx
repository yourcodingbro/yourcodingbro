import { getTranslations } from "next-intl/server";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Container,
} from "@yourcodingbro/components";

export default async function FAQ() {
  const t = await getTranslations("pages.homepage.faq");
  const items = t.raw("items") as { question: string; answer: string }[];

  return (
    <section id="faq" className="py-24 sm:py-28">
      <Container className="max-w-6xl grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-16 items-start">
        <div>
          <h2 className="font-semibold text-fg-primary text-4xl sm:text-5xl tracking-[-0.04em] leading-[1.05]">
            {t("title")}
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-fg-secondary max-w-[46ch]">
            {t("description")}
          </p>
        </div>

        <Accordion type="single" collapsible className="rounded-2xl border border-line bg-surface overflow-hidden">
          {items.map((item, idx) => (
            <AccordionItem
              key={item.question}
              value={`faq-item-${idx}`}
              className="border-line data-open:bg-secondary/10"
            >
              <AccordionTrigger className="px-5 py-5 gap-4 text-left text-base sm:text-lg font-medium tracking-[-0.015em] text-fg-primary hover:no-underline hover:bg-secondary-light hover:text-secondary-fg active:bg-secondary transition-colors">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="px-1 pb-5 text-base leading-relaxed text-fg-secondary max-w-[65ch]">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
