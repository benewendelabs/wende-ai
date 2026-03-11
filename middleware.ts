// Wende.ai — Middleware Next.js
// Gère l'internationalisation (next-intl) et la protection des routes
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Matcher : toutes les routes sauf API, fichiers statiques, et assets
  matcher: [
    "/",
    "/(fr|en)/:path*",
    "/((?!api|_next|_vercel|.*\\..*).*)",
  ],
};
