// Wende.ai — Configuration des routes i18n
import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  localePrefix: "always",
});

// Helpers de navigation typés pour les composants
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
