import { getTranslations } from "next-intl/server";
import {
  Clock,
  MessagesSquare,
  Lock,
  CalendarCheck,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@yourcodingbro/components";
import ContactForm from "@/lib/components/forms/ContactForm";
import { RESPONSE_HOURS } from "@/config";

const PERK_ICONS: Record<string, LucideIcon> = {
  responseTime: Clock,
  scope: MessagesSquare,
  nda: Lock,
  availability: CalendarCheck,
};

export default async function HomeContact() {
  const t = await getTranslations("pages.homepage.contact");
  // Availability is not promised on the homepage; the other perks are standing commitments.
  const perks = (t.raw("perks") as { id: string; text: string }[]).filter(
    (p) => p.id !== "availability"
  );

  return (
    <section
      id="contact"
      className="bg-brand-darker text-brand-fg py-20 sm:py-28"
    >
      <Container className="max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <h2 className="font-semibold text-5xl sm:text-6xl lg:text-[4.5rem] tracking-[-0.04em] leading-[1.0] text-balance">
              {t("homeTitle")}
            </h2>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-complementary-lighter max-w-[48ch]">
              {t("homeDescription", { hours: RESPONSE_HOURS })}
            </p>
            <ul className="mt-10">
              {perks.map((perk) => {
                const Icon = PERK_ICONS[perk.id] ?? Clock;
                return (
                  <li
                    key={perk.id}
                    className="flex items-center gap-4 py-3.5 border-t border-brand-light/60 text-[15px] text-complementary-lighter"
                  >
                    <Icon
                      className="size-[18px] text-complementary shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    {perk.text.replace("{hours}", String(RESPONSE_HOURS))}
                  </li>
                );
              })}
            </ul>
          </div>

          <ContactForm collapseOptional />
        </div>
      </Container>
    </section>
  );
}
