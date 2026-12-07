"use client";

import { useLocale, useTranslations } from "next-intl";
import { Globe } from "lucide-react";
import { useParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/lib/components/ui/select";
import { buttonVariants } from "@/lib/components/ui/button";
import { cn } from "@/lib/utils";

const localeLabels: Record<string, string> = {
  en: "EN",
  hu: "HU",
};

export default function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const t = useTranslations("globals.header");

  return (
    <Select
      value={locale}
      onValueChange={(value) => {
        if (value) {
          router.replace(
            // @ts-expect-error -- the params always belong to the current pathname (next-intl's documented pattern)
            { pathname, params },
            { locale: value as (typeof routing.locales)[number] }
          );
        }
      }}
    >
      <SelectTrigger
        size="sm"
        hasIcon={false}
        aria-label={t("languageLabel")}
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          "cursor-pointer data-[size=sm]:rounded-lg p-0 data-[size=sm]:size-9 text-fg-muted hover:text-fg-primary transition-all duration-150 dark:bg-transparent hover:bg-secondary/15",
          className
        )}
      >
        <Globe className="w-5 h-5" />
      </SelectTrigger>
      <SelectContent align="center" className="rounded-md min-w-20">
        {routing.locales.map((loc) => (
          <SelectItem key={loc} value={loc}>
            {localeLabels[loc]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
