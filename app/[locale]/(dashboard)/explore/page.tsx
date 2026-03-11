// Wende.ai — Page Explore (Feed communautaire)
"use client";

import { useTranslations } from "next-intl";
import { Workspace } from "@/components/layout/workspace";
import { Compass } from "lucide-react";

export default function ExplorePage() {
  const t = useTranslations("nav");

  return (
    <Workspace>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Compass size={28} className="text-[var(--accent)]" />
          <h1 className="text-2xl font-semibold">{t("explore")}</h1>
        </div>
        <div className="glass rounded-xl p-8 text-center">
          <p className="text-[var(--text-secondary)]">
            Feed communautaire — Bientôt disponible
          </p>
        </div>
      </div>
    </Workspace>
  );
}
