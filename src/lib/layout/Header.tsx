"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import cn from "classnames";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";
import Logo from "@/lib/components/atoms/Logo";
import ThemeSwitcher from "@/lib/components/buttons/ThemeSwitcher";
import LanguageSwitcher from "@/lib/components/buttons/LanguageSwitcher";
import { NAV_ITEMS, type NavItem } from "@/data/nav-items";
import { MENU_LABELS } from "@/data/menu-labels";

/**
 * Every page opens on a brand band, so the bar sits on brand in both themes: transparent at the top, then a
 * brand-tinted glass once the page scrolls (solid brand-darker without backdrop-filter).
 * home: How I work and the contact CTA jump to sections on the page (#process, #contact); elsewhere they
 * lead to the homepage section and the Contact page in the active locale.
 */
export default function Header({ home = false }: { home?: boolean }) {
  const t = useTranslations("globals.header");
  const cta = useTranslations("pages.homepage")("cta");
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    onScroll(); // a reload mid-page starts in the scrolled state
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const drawer = document.getElementById("mobile-menu");
    const focusables = () => [...(drawer?.querySelectorAll<HTMLElement>("a[href], button") ?? [])];
    focusables()[0]?.focus();

    // The drawer is a modal dialog: Escape closes it and Tab stays inside it.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setMenuOpen(false);
      if (e.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      // Focus returns to the toggle that opened the drawer.
      document.querySelector<HTMLElement>('[aria-controls="mobile-menu"]')?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-out motion-reduce:transition-none",
          "ycb-header-on-brand text-brand-fg",
          scrolled
            ? "bg-brand-darker border-brand-fg/10 supports-[backdrop-filter:blur(0)]:bg-brand-darker/75 light:supports-[backdrop-filter:blur(0)]:bg-brand-darker/90 supports-[backdrop-filter:blur(0)]:backdrop-blur-xl supports-[backdrop-filter:blur(0)]:backdrop-saturate-150"
            : "bg-transparent border-transparent"
        )}
      >
        <nav className="px-4 mx-auto max-w-6xl sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <Logo onDark />
            <div className="hidden gap-1 items-center lg:flex">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.id}
                  item={item}
                  home={home}
                  current={isCurrent(item, pathname)}
                  className={cn(
                    "px-4 py-2 text-sm rounded-lg transition-colors duration-200 aria-[current=page]:text-brand-fg",
                    onBrandControl
                  )}
                >
                  {t(item.labelKey)}
                </NavLink>
              ))}
            </div>
            <ActionBar translator={t} isOpen={menuOpen} onToggle={setMenuOpen}>
              {/* Not on the Contact page: the form is already the page. */}
              {pathname !== "/contact" && (
                <CtaLink home={home} className="ycb-cta-on-brand">
                  {cta}
                </CtaLink>
              )}
            </ActionBar>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-40 backdrop-blur-sm bg-black/60 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
            />

            <motion.div
              key="drawer"
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label={t(MENU_LABELS.toggleMenu)}
              className="flex fixed top-0 bottom-0 left-0 z-50 flex-col w-72 border-r bg-bg border-line lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex items-center px-5 h-16 border-b border-line shrink-0">
                <Logo onClick={() => setMenuOpen(false)} />
              </div>

              <nav className="flex overflow-y-auto flex-col flex-1 gap-1 px-4 py-6">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.id}
                    item={item}
                    home={home}
                    current={isCurrent(item, pathname)}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center min-h-11 px-4 py-3 text-sm font-medium rounded-xl transition-colors text-fg-secondary hover:text-fg-primary hover:bg-secondary/15 aria-[current=page]:text-fg-primary aria-[current=page]:bg-secondary/15"
                  >
                    {t(item.labelKey)}
                  </NavLink>
                ))}
              </nav>

              <div className="px-4 pb-8 shrink-0">
                {pathname !== "/contact" && (
                  <CtaLink home={home} onClick={() => setMenuOpen(false)} className="w-full ycb-cta-primary">
                    {cta}
                  </CtaLink>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

type TranslatorProps = { translator: (key: string) => string };

// Header controls sit on brand in both themes, so they use brand-fg instead of the theme's fg tokens.
const onBrandControl = "bg-transparent text-brand-fg/80 hover:text-brand-fg hover:bg-brand-fg/10";

// A nav item is current on its own page and below it (a service page counts as Services).
const isCurrent = (item: NavItem, pathname: string) =>
  typeof item.href === "string" && item.href !== "/" && (pathname === item.href || pathname.startsWith(`${item.href}/`));

function NavLink({
  item,
  home,
  current,
  ...props
}: { item: NavItem; home: boolean; current: boolean } & Omit<React.ComponentProps<"a">, "href">) {
  const ariaCurrent = current ? ("page" as const) : undefined;
  return home && item.homeHref ? (
    <a href={item.homeHref} aria-current={ariaCurrent} {...props} />
  ) : (
    <Link href={item.href} aria-current={ariaCurrent} {...props} />
  );
}

/** The contact CTA: the homepage form (#contact) on the homepage, the Contact page elsewhere. */
function CtaLink({
  home,
  className,
  children,
  onClick,
}: { home: boolean; className?: string; children: React.ReactNode; onClick?: () => void }) {
  const classes = cn(
    "inline-flex gap-2 justify-center items-center min-h-11 px-5 rounded-full text-sm font-medium transition-colors",
    className
  );
  const content = (
    <>
      {children}
      <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
    </>
  );
  return home ? (
    <a href="#contact" onClick={onClick} className={classes}>
      {content}
    </a>
  ) : (
    <Link href="/contact" onClick={onClick} className={classes}>
      {content}
    </Link>
  );
}

function ActionBar({
  isOpen,
  onToggle,
  translator,
  children,
}: TranslatorProps & {
  isOpen: boolean;
  onToggle: (isOpen: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="hidden gap-4 items-center lg:flex">
        <div className="flex items-center gap-1.5">
          <ThemeSwitcher className={onBrandControl} />
          <LanguageSwitcher className={onBrandControl} />
        </div>
        {children}
      </div>

      <div className="flex gap-1 items-center lg:hidden">
        {/* 44px touch targets on phones */}
        <ThemeSwitcher className={cn(onBrandControl, "size-11")} />
        <LanguageSwitcher className={cn(onBrandControl, "data-[size=sm]:size-11")} />
        <Button
          variant="ghost"
          size="icon"
          icon={<HamburgerIcon open={isOpen} />}
          onClick={() => onToggle(!isOpen)}
          aria-label={translator(MENU_LABELS.toggleMenu)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className={cn("size-11", onBrandControl)}
        />
      </div>
    </>
  );
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <div className="w-6 h-6 flex flex-col justify-center gap-[5px]">
      <motion.span
        className="block h-[2px] w-6 bg-current origin-center rounded-full"
        animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
      />
      <motion.span
        className="block h-[2px] w-6 bg-current rounded-full"
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
      />
      <motion.span
        className="block h-[2px] w-6 bg-current origin-center rounded-full"
        animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
      />
    </div>
  );
}
