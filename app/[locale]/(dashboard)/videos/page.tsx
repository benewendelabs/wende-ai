// Wende.ai — Outil 3 : Vidéos IA
// Sous-onglets : Créer · Éditer · Motion Control
"use client";

import { useTranslations } from "next-intl";
import { Sidebar } from "@/components/layout/sidebar";
import { Workspace } from "@/components/layout/workspace";
import { Film } from "lucide-react";

export default function VideosPage() {
  const t = useTranslations("videos");

  return (
    <div className="flex flex-1 h-[calc(100vh-3.5rem)]">
      <Sidebar>
        <h2 className="text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wider mb-4">
          {t("title")}
        </h2>

        {/* Sous-onglets */}
        <div className="flex gap-1 mb-4 p-1 bg-[var(--bg-primary)] rounded-lg">
          {(["create", "edit", "motion"] as const).map((tab) => (
            <button
              key={tab}
              className="flex-1 py-1.5 text-xs rounded-md text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors first:bg-[var(--accent-muted)] first:text-[var(--accent)]"
            >
              {t(tab)}
            </button>
          ))}
        </div>

        {/* Modèle */}
        <div className="mb-4">
          <label className="block text-xs text-[var(--text-muted)] mb-1.5">Modèle</label>
          <select aria-label="Modèle" className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]">
            <option>Kling 2.1</option>
            <option>Veo 3</option>
            <option>Sora Turbo</option>
            <option>Hailuo 2</option>
          </select>
        </div>

        {/* Durée */}
        <div className="mb-4">
          <label className="block text-xs text-[var(--text-muted)] mb-1.5">{t("duration")}</label>
          <div className="flex gap-1.5">
            {["3s", "5s", "8s", "10s"].map((d) => (
              <button
                key={d}
                className="flex-1 py-1.5 text-xs rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Résolution */}
        <div className="mb-4">
          <label className="block text-xs text-[var(--text-muted)] mb-1.5">{t("resolution")}</label>
          <div className="flex gap-1.5">
            {["480p", "720p", "1080p"].map((r) => (
              <button
                key={r}
                className="flex-1 py-1.5 text-xs rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt */}
        <div className="mb-4">
          <textarea
            placeholder={t("prompt")}
            rows={4}
            className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] resize-none focus:outline-none focus:border-[var(--accent)]"
          />
        </div>

        <button className="w-full py-2.5 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors">
          {t("create")} — 8 cr
        </button>
      </Sidebar>

      <Workspace>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <Film size={48} className="mx-auto mb-4 text-[var(--text-muted)]" />
            <h2 className="text-xl font-medium mb-2">{t("title")}</h2>
            <p className="text-[var(--text-secondary)] text-sm">{t("prompt")}</p>
          </div>
        </div>
      </Workspace>
    </div>
  );
}
