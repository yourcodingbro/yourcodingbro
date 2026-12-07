import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { Container } from "@yourcodingbro/components";
import { Link } from "@/i18n/navigation";
import { servicePath, type ServiceId } from "@/data/services";
import { homeLink } from "./HomeCta";

type Row = [string, string];
export type ServiceItem = {
  id: ServiceId;
  title: string;
  description: string;
  /** body: a short account of a real project above its rows. note: shown under the example when it isn't client work. */
  example: { title: string; body?: string; note?: string; rows: Row[] };
};

// Each example takes the shape of what it describes, so the four rows never read as one template.
// Flow: the automation as a pipeline (webshops -> emails -> Excel); stacked in a narrow panel, a row once the panel is wide.
function Flow({ rows }: { rows: Row[] }) {
  return (
    <div className="@container mt-6">
      <ol className="flex flex-col @xl:flex-row @xl:items-stretch gap-2 @xl:gap-0">
        {rows.map(([key, value], i) => (
          <li
            key={key}
            className="flex flex-col @xl:flex-row @xl:flex-1 items-center"
          >
            {i > 0 && (
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 my-1 @xl:my-0 @xl:mx-2 rotate-90 @xl:rotate-0 text-fg-muted"
              />
            )}
            <div
              className={cn(
                "w-full h-full rounded-xl border px-4 py-3 text-left",
                i === rows.length - 1
                  ? "border-accent-dark bg-accent-dark/10"
                  : "border-line bg-bg"
              )}
            >
              <p className="text-sm font-semibold text-fg-primary">{key}</p>
              <p className="mt-1 text-[15px] leading-6 text-fg-secondary">
                {value}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function PageList({ rows }: { rows: Row[] }) {
  const [[pagesKey, pages], ...notes] = rows;
  return (
    <div className="mt-6">
      <p className="text-sm font-medium text-fg-muted light:text-fg-secondary">
        {pagesKey}
      </p>
      <ul className="mt-2 rounded-xl border border-line divide-y divide-line">
        {pages.split(/,\s*/).map((page) => (
          <li key={page} className="px-4 py-2.5 text-[15px] text-fg-primary">
            {page.charAt(0).toUpperCase() + page.slice(1)}
          </li>
        ))}
      </ul>
      <dl className="mt-5 space-y-3">
        {notes.map(([key, value]) => (
          <div key={key} className="text-[15px] leading-6">
            <dt className="inline font-medium text-fg-primary">{key}: </dt>
            <dd className="inline text-fg-secondary">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

// The preorder's progress: steps before CURRENT are done, CURRENT is where the order stands (payment taken,
// waiting for stock), later steps are upcoming. A vertical line on phones, a horizontal one from sm.
const CURRENT_STEP = 1;

function Timeline({ rows }: { rows: Row[] }) {
  return (
    <ol className="mt-7 grid grid-cols-1 sm:grid-cols-3">
      {rows.map(([key, value], i) => {
        const current = i === CURRENT_STEP;
        return (
          <li
            key={key}
            aria-current={current ? "step" : undefined}
            className={cn(
              "relative pl-6 pb-6 last:pb-0 border-l-2 sm:pl-0 sm:pb-0 sm:pt-5 sm:pr-4 sm:border-l-0 sm:border-t-2",
              // The segment from this dot to the next: accent once the next step is reached, contrast ahead, none after the last.
              i === rows.length - 1
                ? "border-transparent"
                : i < CURRENT_STEP
                ? "border-accent-dark"
                : "border-contrast light:border-contrast-lighter"
            )}
          >
            <span
              className={cn(
                // Centred on the line: on the left border on phones, on the top border from sm.
                "absolute left-[-1px] top-2.5 -translate-x-1/2 -translate-y-1/2 sm:left-0 sm:top-[-1px] sm:translate-x-0 rounded-full",
                current
                  ? "size-3.5 bg-accent-dark ring-4 ring-accent-dark/20"
                  : cn(
                      "size-2",
                      i < CURRENT_STEP
                        ? "bg-accent-dark"
                        : "bg-contrast light:bg-contrast-lighter"
                    )
              )}
              aria-hidden="true"
            />
            <p
              className={cn(
                "text-sm",
                current
                  ? "font-semibold text-fg-primary"
                  : "font-medium text-fg-muted light:text-fg-secondary"
              )}
            >
              {key}
            </p>
            <p className="mt-1 text-[15px] leading-6 text-fg-secondary">
              {value}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

function Ledger({ rows }: { rows: Row[] }) {
  return (
    <dl className="mt-6">
      {rows.map(([key, value]) => (
        <div
          key={key}
          className="grid grid-cols-[6.5rem_1fr] sm:grid-cols-[8rem_1fr] gap-4 py-3 border-t border-line text-[15px]"
        >
          <dt className="font-medium leading-6 text-fg-muted light:text-fg-secondary">
            {key}
          </dt>
          <dd className="leading-6 text-fg-secondary">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const EXAMPLE_FORMS: Record<
  string,
  (props: { rows: Row[] }) => React.ReactElement
> = {
  automation: Flow,
  website: PageList,
  ecommerce: Timeline,
  custom: Ledger,
};

/** A service's worked example in its framed panel; on the homepage and on the service's own page. */
export function ServiceExample({ item }: { item: ServiceItem }) {
  const Example = EXAMPLE_FORMS[item.id] ?? Ledger;
  return (
    <figure className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
      <figcaption className="flex items-baseline gap-2.5 text-lg sm:text-xl font-semibold tracking-[-0.02em] text-fg-primary">
        <span
          className="size-1.5 shrink-0 rounded-full bg-accent-dark translate-y-[-0.2em]"
          aria-hidden="true"
        />
        <span>{item.example.title}</span>
      </figcaption>
      {item.example.body && (
        <p className="mt-3 text-[15px] leading-relaxed text-fg-secondary max-w-[60ch]">
          {item.example.body}
        </p>
      )}
      <Example rows={item.example.rows} />
      {item.example.note && (
        <p className="mt-5 text-sm text-fg-muted">{item.example.note}</p>
      )}
    </figure>
  );
}

export default async function Services() {
  const t = await getTranslations("pages.homepage.services");
  const items = t.raw("homeItems") as ServiceItem[];

  return (
    <section id="services" className="py-24 sm:py-32">
      <Container className="max-w-6xl">
        <h2 className="font-semibold text-fg-primary text-4xl sm:text-5xl lg:text-[3.5rem] tracking-[-0.04em] leading-[1.04] max-w-[18ch] text-balance">
          {t("homeTitle")}
        </h2>
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-fg-secondary max-w-[60ch]">
          {t("homeDescription")}
        </p>

        <div className="mt-12 sm:mt-14">
          {items.map((item, i) => {
            return (
              <article
                key={item.id}
                id={`service-${item.id}`}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center py-8 sm:py-10 border-t border-line"
              >
                <div className={cn(i % 2 === 1 && "lg:order-2")}>
                  <h3 className="font-semibold text-fg-primary text-2xl sm:text-[2rem] tracking-[-0.035em] leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-fg-secondary max-w-[52ch]">
                    {item.description}
                  </p>
                  <Link
                    href={servicePath(item.id)}
                    className={cn(
                      homeLink,
                      "mt-4 inline-flex min-h-11 items-center gap-1.5 text-[15px]"
                    )}
                  >
                    {t("more")}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>

                <ServiceExample item={item} />
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
