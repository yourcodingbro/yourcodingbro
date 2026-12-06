import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "hu"],
  defaultLocale: "hu",
  localePrefix: "as-needed",

  pathnames: {
    "/": "/",
    "/about": {
      hu: "/rolam",
      en: "/about",
    },
    "/services": {
      hu: "/szolgaltatasok",
      en: "/services",
    },
    "/portfolio": "/portfolio",
    "/contact": {
      hu: "/kapcsolat",
      en: "/contact",
    },
  },
});
