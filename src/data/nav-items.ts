import type { ComponentProps } from "react";
import type { Link } from "@/i18n/navigation";

export type NavItem = {
  id: string;
  href: ComponentProps<typeof Link>["href"];
  /** Same-page anchor used instead of href on the homepage. */
  homeHref?: string;
  labelKey: string;
};

/** Main navigation, in globals.header.navLinks. The contact CTA sits beside it (see Header). */
export const NAV_ITEMS: NavItem[] = [
  { id: "services", href: "/services", labelKey: "navLinks.services" },
  { id: "work", href: "/portfolio", labelKey: "navLinks.work" },
  { id: "process", href: { pathname: "/", hash: "process" }, homeHref: "#process", labelKey: "navLinks.howIWork" },
];
