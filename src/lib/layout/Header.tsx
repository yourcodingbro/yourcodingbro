"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import cn from "classnames";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Button, ButtonLink } from "@/lib/components/ui/button";
import Logo from "@/lib/components/atoms/Logo";
import ThemeSwitcher from "@/lib/components/buttons/ThemeSwitcher";
import LanguageSwitcher from "@/lib/components/buttons/LanguageSwitcher";
import { NAV_ITEMS_ARRAY } from "@/data/nav-items";
import { START_PROJECT_CTA } from "@/data/cta";
import { MENU_LABELS } from "@/data/menu-labels";

/**
 * home: the homepage variant. Nav items jump to sections on the page and the header CTA is hidden
 * (the page carries its own). The bar sits on brand in both themes: transparent over the brand hero
 * at the top, then a brand-tinted glass once the page scrolls (solid brand-darker without backdrop-filter).
 */
export default function Header({ home = false }: { home?: boolean }) {
  const showCta = !home;
  const t = useTranslations("globals.header");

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

  const hrefOf = (item: (typeof NAV_ITEMS_ARRAY)[number]) =>
    home ? (item.homeHref ?? item.href) : item.href;

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-out motion-reduce:transition-none",
          home && "ycb-header-on-brand text-brand-fg",
          !scrolled && "bg-transparent border-transparent",
          scrolled &&
            (home
              ? "bg-brand-darker border-brand-fg/10 supports-[backdrop-filter:blur(0)]:bg-brand-darker/75 light:supports-[backdrop-filter:blur(0)]:bg-brand-darker/90 supports-[backdrop-filter:blur(0)]:backdrop-blur-xl supports-[backdrop-filter:blur(0)]:backdrop-saturate-150"
              : "backdrop-blur-md bg-bg/90 border-line")
        )}
      >
        <nav className="px-4 mx-auto max-w-6xl sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <Logo onDark={home} />
            <Navigation translator={t} hrefOf={hrefOf} itemClass={navItemClass(home)} />
            <ActionBar
              translator={t}
              controlClass={home ? onBrandControl : undefined}
              showCta={showCta}
              isOpen={menuOpen}
              onToggle={setMenuOpen}
            />
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-40 backdrop-blur-sm bg-black/60 md:hidden"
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
              className="flex fixed top-0 bottom-0 left-0 z-50 flex-col w-72 border-r bg-bg border-line md:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex items-center px-5 h-16 border-b border-line shrink-0">
                <Logo onClick={() => setMenuOpen(false)} />
              </div>

              <nav className="flex overflow-y-auto flex-col flex-1 gap-1 px-4 py-6">
                {NAV_ITEMS_ARRAY.map((item) => (
                  <a
                    key={item.href}
                    href={hrefOf(item)}
                    onClick={() => setMenuOpen(false)}
                    className="px-4 py-3 text-sm font-medium rounded-xl transition-colors text-fg-secondary hover:text-fg-primary hover:bg-secondary/15"
                  >
                    {t(item.labelKey)}
                  </a>
                ))}
              </nav>

              <div className="px-4 pb-8 shrink-0">
                {showCta && START_PROJECT_CTA.action === "link" && (
                  <ButtonLink
                    href={START_PROJECT_CTA.href}
                    size="lg"
                    style="pill"
                    onClick={() => setMenuOpen(false)}
                    icon={<ArrowRight className="w-4 h-4" />}
                    iconPosition="after"
                    className="w-full text-brand-fg bg-brand hover:bg-brand-dark active:bg-brand-darker"
                  >
                    {t(START_PROJECT_CTA.labelKey)}
                  </ButtonLink>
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

// Header controls on the homepage sit on brand in both themes, so they use brand-fg instead of the theme's fg tokens.
const onBrandControl = "bg-transparent text-brand-fg/80 hover:text-brand-fg hover:bg-brand-fg/10";
const navItemClass = (home: boolean) =>
  home ? onBrandControl : "text-fg-muted light:text-fg-secondary hover:text-fg-primary hover:bg-secondary/15";

function Navigation({
  translator,
  hrefOf,
  itemClass,
}: TranslatorProps & {
  hrefOf: (item: (typeof NAV_ITEMS_ARRAY)[number]) => string;
  itemClass: string;
}) {
  return (
    <div className="hidden gap-1 items-center md:flex">
      {NAV_ITEMS_ARRAY.map((item) => (
        <a
          key={item.href}
          href={hrefOf(item)}
          className={cn("px-4 py-2 text-sm rounded-lg transition-colors duration-200", itemClass)}
        >
          {translator(item.labelKey)}
        </a>
      ))}
    </div>
  );
}

function ActionBar({
  isOpen,
  onToggle,
  translator,
  showCta,
  controlClass,
}: TranslatorProps & {
  showCta: boolean;
  isOpen: boolean;
  onToggle: (isOpen: boolean) => void;
  controlClass?: string;
}) {
  return (
    <>
      <div className="hidden gap-4 items-center md:flex">
        <div className="flex items-center gap-1.5">
          <ThemeSwitcher className={controlClass} />
          <LanguageSwitcher className={controlClass} />
        </div>
        {showCta && START_PROJECT_CTA.action === "link" && (
          <ButtonLink
            href={START_PROJECT_CTA.href}
            size="lg"
            style="pill"
            icon={<ArrowRight className="w-4 h-4" />}
            iconPosition="after"
            className="text-brand-fg bg-brand hover:bg-brand-dark active:bg-brand-darker"
          >
            {translator(START_PROJECT_CTA.labelKey)}
          </ButtonLink>
        )}
      </div>

      <div className="flex gap-1 items-center md:hidden">
        {/* 44px touch targets on phones */}
        <ThemeSwitcher className={cn(controlClass, "size-11")} />
        <LanguageSwitcher className={cn(controlClass, "data-[size=sm]:size-11")} />
        <Button
          variant="ghost"
          size="icon"
          icon={<HamburgerIcon open={isOpen} />}
          onClick={() => onToggle(!isOpen)}
          aria-label={translator(MENU_LABELS.toggleMenu)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className={cn("size-11", controlClass ?? "text-fg-muted hover:text-fg-primary hover:bg-secondary/15")}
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
