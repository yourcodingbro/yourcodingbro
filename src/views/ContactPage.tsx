import { getTranslations } from "next-intl/server";
import { Clock, MessagesSquare, Lock, type LucideIcon } from "lucide-react";
import ContactForm from "@/lib/components/forms/ContactForm";
import SubpageLayout, { PageSection } from "@/lib/layout/SubpageLayout";
import { RESPONSE_HOURS } from "@/config";

const PERK_ICONS: Record<string, LucideIcon> = { responseTime: Clock, scope: MessagesSquare, nda: Lock };

/**
 * /contact: the subpages' contact destination. The same ContactForm as the homepage (validation, /api/contact,
 * the closed "More details" disclosure) and the same standing commitments beside it.
 */
export default async function ContactPage() {
  const t = await getTranslations("pages.homepage.contact");
  const tSub = await getTranslations("pages.subpage");
  // Availability is not promised; the other perks are standing commitments (as on the homepage).
  const perks = (t.raw("perks") as { id: string; text: string }[]).filter((p) => p.id !== "availability");

  return (
    <SubpageLayout
      title={t("homeTitle")}
      intro={t("homeDescription", { hours: RESPONSE_HOURS })}
      breadcrumbs={[
        { label: tSub("home"), href: "/" },
        { label: t("breadcrumb"), href: "/contact" },
      ]}
      contactBand={false}
    >
      <PageSection id="contact">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-10 lg:gap-16 items-start">
          <ul className="lg:mt-2 border-b border-line">
            {perks.map((perk) => {
              const Icon = PERK_ICONS[perk.id] ?? Clock;
              return (
                <li key={perk.id} className="flex items-center gap-4 py-3.5 border-t border-line text-[15px] text-fg-secondary">
                  <Icon className="size-[18px] text-fg-muted shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  {perk.text.replace("{hours}", String(RESPONSE_HOURS))}
                </li>
              );
            })}
          </ul>
          <ContactForm collapseOptional />
        </div>
      </PageSection>
    </SubpageLayout>
  );
}
