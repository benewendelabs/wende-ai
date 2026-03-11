// Wende.ai — Outil 2 : Images IA (Pixazo)
// Sous-onglets : Générer · Éditer · Upscale
"use client";

import { useTranslations } from "next-intl";
import { Sidebar } from "@/components/layout/sidebar";
import { Workspace } from "@/components/layout/workspace";
import { Image, Wand2, ZoomIn } from "lucide-react";

const tabs = [
  { key: "generate", icon: Wand2 },
  { key: "edit", icon: Image },
  { key: "upscale", icon: ZoomIn },
] as const;

export default function ImagesPage() {
  const t = useTranslations("images");

  return (
    <div className="flex flex-1 h-[calc(100vh-3.5rem)]">
      {/* Sidebar gauche — Paramètres */}
      <Sidebar>
        <h2 className="text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wider mb-4">
          {t("title")}
        </h2>

        {/* Sous-onglets */}
        <div className="flex gap-1 mb-4 p-1 bg-[var(--bg-primary)] rounded-lg">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs rounded-md text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors first:bg-[var(--accent-muted)] first:text-[var(--accent)]"
              >
                <Icon size={14} />
                {t(tab.key)}
              </button>
            );
          })}
        </div>

        {/* Modèle */}
        <div className="mb-4">
          <label className="block text-xs text-[var(--text-muted)] mb-1.5">{t("model")}</label>
          <select aria-label={t("model")} className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]">
            <option>Flux Pro 1.1 (4 cr)</option>
            <option>Ideogram 3 (4 cr)</option>
            <option>GPT Image 1 (4 cr)</option>
            <option>DALL-E 3 (4 cr)</option>
            <option>Flux Schnell (2 cr)</option>
          </select>
        </div>

        {/* Format */}
        <div className="mb-4">
          <label className="block text-xs text-[var(--text-muted)] mb-1.5">{t("format")}</label>
          <div className="grid grid-cols-3 gap-1.5">
            {["1:1", "16:9", "9:16", "4:3", "21:9"].map((f) => (
              <button
                key={f}
                className="px-2 py-1.5 text-xs rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors first:border-[var(--accent)] first:text-[var(--accent)]"
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Nombre d'images */}
        <div className="mb-4">
          <label className="block text-xs text-[var(--text-muted)] mb-1.5">{t("count")}</label>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4].map((n) => (
              <button
                key={n}
                className="flex-1 py-1.5 text-xs rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors first:border-[var(--accent)] first:text-[var(--accent)]"
              >
                {n}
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

        {/* Bouton Générer */}
        <button className="w-full py-2.5 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors">
          {t("generate")} — 4 cr
        </button>
      </Sidebar>

      {/* Workspace central — Résultats */}
      <Workspace>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <Image size={48} className="mx-auto mb-4 text-[var(--text-muted)]" />
            <h2 className="text-xl font-medium mb-2">{t("title")}</h2>
            <p className="text-[var(--text-secondary)] text-sm">{t("prompt")}</p>
          </div>
        </div>
      </Workspace>
    </div>
  );
}
