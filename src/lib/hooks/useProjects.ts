"use client";

import { useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocale, useTranslations } from "next-intl";
import { queries } from "@/lib/queries";
import type { Project } from "@/types/project";

export function useProjects() {
  const locale = useLocale();
  const t = useTranslations("pages.projects.items");

  // The plain-language title and description in the locale files win over the database text when they exist.
  const select = useCallback(
    (data: Project[]) =>
      [...data]
        .sort((a, b) => {
          if (a.showcase_order === null) return 1;
          if (b.showcase_order === null) return -1;
          return a.showcase_order - b.showcase_order;
        })
        .map((p) =>
          t.has(`${p.id}.description`)
            ? {
                ...p,
                translation: {
                  ...p.translation,
                  title: t(`${p.id}.title`),
                  short_desc: t(`${p.id}.description`),
                },
              }
            : p
        ),
    [t]
  );

  return useQuery({ ...queries.projects.all(locale), select });
}
