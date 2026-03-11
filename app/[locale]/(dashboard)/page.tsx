// Wende.ai — Page d'accueil Dashboard (redirection vers Explore)
import { redirect } from "@/i18n/routing";

export default function DashboardPage() {
  redirect({ href: "/explore", locale: "fr" });
}
