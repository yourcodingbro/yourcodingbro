import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "hu"],
  defaultLocale: "hu",
  localePrefix: "as-needed",

  // Internal paths (the keys) match the folders under src/app/[locale]; values are the public URLs.
  pathnames: {
    "/": "/",
    "/services": {
      hu: "/szolgaltatasok",
      en: "/services",
    },
    "/services/automation": {
      hu: "/szolgaltatasok/automatizalas",
      en: "/services/automation",
    },
    "/services/website": {
      hu: "/szolgaltatasok/weboldal-fejlesztes",
      en: "/services/website-development",
    },
    "/services/ecommerce": {
      hu: "/szolgaltatasok/webshop-fejlesztes",
      en: "/services/ecommerce-development",
    },
    "/services/custom": {
      hu: "/szolgaltatasok/egyedi-webalkalmazas-fejlesztes",
      en: "/services/custom-web-app-development",
    },
    "/portfolio": "/portfolio",
    "/portfolio/[slug]": "/portfolio/[slug]",
    "/contact": {
      hu: "/kapcsolat",
      en: "/contact",
    },
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
