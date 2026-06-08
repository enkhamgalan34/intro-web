import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["en", "mn"],
  defaultLocale: "en",
  localePrefix: "always", // every page lives under /en or /mn (no middleware needed)
});

export type Locale = (typeof routing.locales)[number];

export const { Link, usePathname, useRouter, getPathname } =
  createNavigation(routing);
