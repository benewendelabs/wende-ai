// Wende.ai — Outil 8 : Galerie Communautaire
// Feed public · Défis · Top Choice
"use client";

import { useTranslations } from "next-intl";
import { Workspace } from "@/components/layout/workspace";
import { Sparkles, Heart, Eye } from "lucide-react";

export default function GalleryPage() {
  const t = useTranslations("gallery");

  return (
    <Workspace>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Sparkles size={28} className="text-[var(--accent)]" />
          <h1 className="text-2xl font-semibold">{t("title")}</h1>
        </div>

        {/* Filtres */}
        <div className="flex gap-1 mb-6 p-1 bg-[var(--bg-surface)] rounded-lg w-fit">
          {(["recent", "popular", "trending", "topChoice", "challenges"] as const).map((tab) => (
            <button
              key={tab}
              className="px-4 py-1.5 text-sm rounded-md text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors first:bg-[var(--accent-muted)] first:text-[var(--accent)]"
            >
              {t(tab)}
            </button>
          ))}
        </div>

        {/* Grille galerie (placeholder) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="group glass rounded-xl overflow-hidden aspect-square relative cursor-pointer"
            >
              <div className="w-full h-full bg-[var(--bg-surface)] flex items-center justify-center">
                <Sparkles size={24} className="text-[var(--text-muted)]" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-3 text-xs text-white">
                  <span className="flex items-center gap-1">
                    <Heart size={12} /> 42
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye size={12} /> 128
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Workspace>
  );
}
