import Image from "next/image";
import { cn } from "@/lib/utils";

export type PortraitProps = {
  /** Image path. Leave it out to show the placeholder until a real photo exists. */
  src?: string;
  alt: string;
  /** Shown in the placeholder, e.g. "V". */
  initials?: string;
  /** Rendered size in px, used for `sizes` on the real image. */
  size?: number;
  className?: string;
};

/**
 * A square portrait slot. Without `src` it renders a labelled placeholder in brand tokens,
 * so a page can ship before the photo does and swap it in without layout changes.
 * Kit candidate: depends only on next/image, `cn` and the YCB tokens.
 */
export function Portrait({ src, alt, initials, size = 112, className }: PortraitProps) {
  return (
    <div
      className={cn(
        "relative aspect-square shrink-0 overflow-hidden rounded-2xl border border-brand-light bg-brand-dark",
        className
      )}
      style={{ width: size }}
    >
      {src ? (
        <Image src={src} alt={alt} fill sizes={`${size}px`} className="object-cover" />
      ) : (
        <div role="img" aria-label={alt} className="flex size-full items-center justify-center">
          <span aria-hidden="true" className="text-[2.5rem] font-semibold tracking-[-0.04em] text-brand-fg">
            {initials}
          </span>
        </div>
      )}
    </div>
  );
}
