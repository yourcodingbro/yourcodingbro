"use client";

import sanitizeHtml from "sanitize-html";
import cn from "classnames";
import { useTranslations } from "next-intl";
import { ExternalLink } from "lucide-react";
import Modal from "@/lib/components/modals/Modal";
import { ButtonLink } from "@/lib/components/ui/button";
import ProjectImageCarousel from "@/lib/components/carousels/ProjectImageCarousel";
import { typeStyle, statusStyle } from "@/lib/components/cards/ProjectCard";
import type { Project } from "@/types/project";

export type ProjectModalProps = {
  item: Project | null;
  onClose: () => void;
};

export default function ProjectModal({ item, onClose }: ProjectModalProps) {
  const t = useTranslations("pages.projects");
  return (
    <Modal open={item !== null} onClose={onClose}>
      {item && (
        <>
          <ProjectImageCarousel
            thumbnail={item.thumbnail}
            hasImage={item.has_image}
            images={item.images}
            title={item.translation.title}
          />

          <div className="flex overflow-y-auto flex-col gap-5 p-6">
            <div>
              <h2 className="mb-3 text-xl font-bold text-fg-primary">
                {item.translation.title}
              </h2>
              <div className="flex flex-wrap gap-2">
                {item.type.map((type) => (
                  <span
                    key={type}
                    className={cn(
                      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
                      typeStyle[type]
                    )}
                  >
                    {t(`types.${type}`)}
                  </span>
                ))}
                <span
                  className={cn(
                    "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
                    statusStyle[item.status]
                  )}
                >
                  {t(`status.${item.status}`)}
                </span>
              </div>
            </div>

            <div
              className="text-sm leading-relaxed text-fg-secondary"
              dangerouslySetInnerHTML={{
                __html: sanitizeHtml(item.translation.short_desc, {
                  allowedTags: sanitizeHtml.defaults.allowedTags.concat([
                    "img",
                    "span",
                  ]),
                  allowedAttributes: {
                    ...sanitizeHtml.defaults.allowedAttributes,
                    "*": ["style", "class"],
                  },
                }),
              }}
            />

            {[
              { label: "Problems", items: item.translation.problems },
              { label: "Challenges", items: item.translation.challanges },
              {
                label: "Responsibilities",
                items: item.translation.responsibilities,
              },
              { label: "Results", items: item.translation.results },
            ]
              .filter((s) => s.items?.length > 0)
              .map((section) => (
                <div key={section.label} className="flex flex-col gap-2">
                  <p className="text-xs font-semibold tracking-widest uppercase text-fg-subtle">
                    {section.label}
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {section.items!.map((point) => (
                      <li key={point} className="flex gap-2 items-start">
                        <span className="mt-px text-link shrink-0">›</span>
                        <span className="text-sm leading-relaxed text-fg-secondary">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs rounded-full border bg-elevated border-line text-fg-muted"
                >
                  {tag}
                </span>
              ))}
            </div>

            {item.link && (
              <ButtonLink
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                icon={<ExternalLink className="w-4 h-4" />}
                iconPosition="after"
                className="self-start text-white bg-brand hover:bg-brand-dark shadow-glow-brand-soft"
              >
                {t("visit")}
              </ButtonLink>
            )}
          </div>
        </>
      )}
    </Modal>
  );
}
