"use client";

import { AnimatePresence, motion } from "framer-motion";
import cn from "classnames";
import { useTranslations } from "next-intl";
import { CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/lib/components/ui/button";

const VISIBLE_COUNT = 4;

type ServiceCardProps = {
  icon: React.ReactNode;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  accent: string;
  expanded: boolean;
  onToggle: () => void;
}

export default function ServiceCard({
  icon,
  title,
  tagline,
  description,
  bullets,
  accent,
  expanded,
  onToggle,
}: ServiceCardProps) {
  const t = useTranslations("pages.homepage.services");
  const initial = bullets.slice(0, VISIBLE_COUNT);
  const extra = bullets.slice(VISIBLE_COUNT);
  const hasMore = extra.length > 0;

  return (
    <div className="ycb-card rounded-2xl p-7 flex flex-col hover:bg-elevated/50 transition-all duration-300">
      <div
        className={cn(
          "inline-flex p-3 rounded-xl bg-gradient-to-br mb-5 self-start",
          accent
        )}
      >
        <div className="text-white">{icon}</div>
      </div>

      <h3 className="text-fg-primary font-bold text-xl mb-1">{title}</h3>
      <p className="text-link text-xs font-semibold uppercase tracking-widest mb-4">
        {tagline}
      </p>

      <p className="text-fg-muted text-sm leading-relaxed mb-6">{description}</p>

      <ul className="flex flex-col gap-2.5">
        {initial.map((b) => (
          <li key={b} className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-link shrink-0 mt-0.5" />
            <span className="text-fg-secondary text-sm">{b}</span>
          </li>
        ))}
      </ul>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <ul className="flex flex-col gap-2.5 pt-2.5">
              {extra.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-link shrink-0 mt-0.5" />
                  <span className="text-fg-secondary text-sm">{b}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {hasMore && (
        <div className="pt-8">
          <Button
            size="lg"
            icon={
              expanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )
            }
            iconPosition="after"
            className="w-full"
            onClick={onToggle}
          >
            {expanded ? t("showLess") : t("seeMore")}
          </Button>
        </div>
      )}
    </div>
  );
}
