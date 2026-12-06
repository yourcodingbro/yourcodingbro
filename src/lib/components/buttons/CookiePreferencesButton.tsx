"use client";

import * as CookieConsent from "vanilla-cookieconsent";
import { Button } from "@/lib/components/ui/button";
import { cn } from "@/lib/utils";

export type CookiePreferencesButtonProps = {
  children: React.ReactNode;
  className?: string;
};

export default function CookiePreferencesButton({
  children,
  className,
}: CookiePreferencesButtonProps) {
  return (
    <Button
      type="button"
      variant="link"
      onClick={() => CookieConsent.showPreferences()}
      className={cn(
        "p-0 text-xs rounded-none dark:hover:text-fg-secondary size-auto text-fg-muted light:text-fg-secondary hover:text-fg-secondary hover:no-underline dark:bg-transparent dark:hover:bg-transparent",
        className
      )}
    >
      {children}
    </Button>
  );
}
