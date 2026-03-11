// Wende.ai — Outil 9 : Prompts Store
// Catégories · Mes prompts · Favoris
"use client";

import { useTranslations } from "next-intl";
import { Workspace } from "@/components/layout/workspace";
import { Archive, Star } from "lucide-react";

const categories = ["portrait", "landscape", "product", "cinema", "business"] as const;

export default function PromptsPage() {
  const t = useTranslations("prompts");

  return (
    <Workspace>
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Archive size={28} className="text-[var(--accent)]" />
          <h1 className="text-2xl font-semibold">{t("title")}</h1>
        </div>

        {/* Sous-onglets */}
        <div className="flex gap-1 mb-6 p-1 bg-[var(--bg-surface)] rounded-lg w-fit">
          {(["categories", "myPrompts", "favorites"] as const).map((tab) => (
            <button
              key={tab}
              className="px-4 py-1.5 text-sm rounded-md text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors first:bg-[var(--accent-muted)] first:text-[var(--accent)]"
            >
              {t(tab)}
            </button>
          ))}
        </div>

        {/* Catégories */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {categories.map((cat) => (
            <span
              key={cat}
              className="px-3 py-1 text-xs rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer transition-colors"
            >
              {t(cat)}
            </span>
          ))}
        </div>

        {/* Liste de prompts (placeholder) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {["Portrait cinématique", "Paysage fantastique", "Produit minimaliste", "Affiche de film"].map(
            (title, i) => (
              <div
                key={i}
                className="glass rounded-xl p-4 hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-sm">{title}</h3>
                  <div className="flex items-center gap-2">
                    {i % 2 === 0 ? (
                      <span className="text-xs text-[var(--success)]">{t("free")}</span>
                    ) : (
                      <span className="text-xs text-[var(--accent)]">2 cr</span>
                    )}
                    <Star size={14} className="text-[var(--text-muted)]" />
                  </div>
                </div>
                <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                  A cinematic portrait of a person standing in golden hour light,
                  shallow depth of field, film grain, 35mm lens...
                </p>
                <div className="mt-3">
                  <button className="text-xs text-[var(--accent)] hover:underline">
                    {t("usePrompt")}
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </Workspace>
  );
}
