// Wende.ai — Outil 6 : Réseaux Sociaux
// Planifier · Publier · Analytics
"use client";

import { useTranslations } from "next-intl";
import { Workspace } from "@/components/layout/workspace";
import { Share2 } from "lucide-react";

export default function SocialPage() {
  const t = useTranslations("social");

  return (
    <Workspace>
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Share2 size={28} className="text-[var(--accent)]" />
          <h1 className="text-2xl font-semibold">{t("title")}</h1>
        </div>

        {/* Sous-onglets */}
        <div className="flex gap-1 mb-6 p-1 bg-[var(--bg-surface)] rounded-lg w-fit">
          {(["schedule", "publish", "analytics"] as const).map((tab) => (
            <button
              key={tab}
              className="px-4 py-1.5 text-sm rounded-md text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors first:bg-[var(--accent-muted)] first:text-[var(--accent)]"
            >
              {t(tab)}
            </button>
          ))}
        </div>

        <div className="glass rounded-xl p-8 text-center">
          <Share2 size={48} className="mx-auto mb-4 text-[var(--text-muted)]" />
          <h2 className="text-lg font-medium mb-2">{t("connectAccount")}</h2>
          <p className="text-[var(--text-secondary)] text-sm mb-6">
            Instagram · Facebook · LinkedIn · TikTok · X
          </p>
          <button className="px-6 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors">
            {t("connectAccount")}
          </button>
        </div>
      </div>
    </Workspace>
  );
}
