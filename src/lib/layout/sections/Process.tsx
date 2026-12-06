import { getTranslations } from "next-intl/server";
import { Container } from "@yourcodingbro/components";
import { Steps, type StepItem } from "@/shared";
import HomeCta from "./HomeCta";

const SCALE_WEEKS = 6;

// "1–2 weeks" -> [1, 2]; the bars are drawn from the copy so EN and HU stay in step.
function weekRange(value: string): [number, number] {
  const [min, max = min] = (value.match(/\d+/g) ?? ["0"]).map(Number);
  return [min, max];
}

export default async function Process() {
  const t = await getTranslations("pages.homepage.process");
  const steps = t.raw("steps") as StepItem[];
  const timelines = t.raw("timelines") as [string, string][];

  return (
    <section id="process" className="bg-surface text-fg-primary py-20 sm:py-24 border-y border-line">
      <Container className="max-w-6xl">
        <h2 id="process-title" className="font-semibold text-4xl sm:text-5xl tracking-[-0.04em] leading-[1.05]">
          {t("title")}
        </h2>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-fg-secondary max-w-[56ch]">{t("description")}</p>

        <Steps items={steps} labelledBy="process-title" className="mt-12 sm:mt-14" />

        <div className="mt-14 sm:mt-16 pt-8 border-t border-line">
            <h3 className="text-lg font-semibold tracking-[-0.015em]">{t("timelinesTitle")}</h3>
            <dl className="mt-5 space-y-5">
              {/* Week scale for the bars; the text values carry the same information for screen readers. */}
              <div aria-hidden="true" className="hidden sm:grid grid-cols-[minmax(0,15rem)_minmax(0,1fr)_5.5rem] gap-5 font-mono text-sm text-fg-muted">
                <span />
                <div className="flex justify-between">
                  {[0, 2, 4, SCALE_WEEKS].map((n) => (
                    <span key={n}>{n}</span>
                  ))}
                </div>
                <span className="text-right">{t("timelinesScale")}</span>
              </div>
              {timelines.map(([label, value]) => {
                const [min, max] = weekRange(value);
                return (
                  <div key={label} className="grid grid-cols-1 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_5.5rem] gap-2 sm:gap-5 sm:items-center">
                    <dt className="text-[15px] text-fg-secondary">{label}</dt>
                    <div aria-hidden="true" className="relative h-2.5 rounded-full bg-elevated">
                      <span
                        className="absolute inset-y-0 left-0 rounded-full bg-secondary-darker/45 light:bg-secondary/60"
                        style={{ width: `${(max / SCALE_WEEKS) * 100}%` }}
                      />
                      <span
                        className="absolute inset-y-0 left-0 rounded-full bg-brand-lighter light:bg-brand"
                        style={{ width: `${(min / SCALE_WEEKS) * 100}%` }}
                      />
                    </div>
                    <dd className="font-mono text-sm tabular-nums font-medium sm:text-right">{value}</dd>
                  </div>
                );
              })}
            </dl>
          <p className="mt-5 text-sm text-fg-muted max-w-[60ch]">{t("timelinesNote")}</p>
        </div>

        {/* Centred across the section: the reading path through steps and timelines ends here. */}
        <div className="mt-12 sm:mt-14 flex justify-center">
          <HomeCta />
        </div>
      </Container>
    </section>
  );
}
