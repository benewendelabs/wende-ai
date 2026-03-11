// Wende.ai — Outil 5 : Agents IA
// Mes agents · Builder · Bibliothèque
"use client";

import { useTranslations } from "next-intl";
import { Workspace } from "@/components/layout/workspace";
import { Bot, Plus } from "lucide-react";

export default function AgentsPage() {
  const t = useTranslations("agents");

  return (
    <Workspace>
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Bot size={28} className="text-[var(--accent)]" />
            <h1 className="text-2xl font-semibold">{t("title")}</h1>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors">
            <Plus size={16} />
            {t("createAgent")}
          </button>
        </div>

        {/* Sous-onglets */}
        <div className="flex gap-1 mb-6 p-1 bg-[var(--bg-surface)] rounded-lg w-fit">
          {(["myAgents", "builder", "library"] as const).map((tab) => (
            <button
              key={tab}
              className="px-4 py-1.5 text-sm rounded-md text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors first:bg-[var(--accent-muted)] first:text-[var(--accent)]"
            >
              {t(tab)}
            </button>
          ))}
        </div>

        {/* Grille agents (placeholder) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {["Coach", "Copywriter", "SAV", "Tuteur"].map((agent) => (
            <div
              key={agent}
              className="glass rounded-xl p-5 hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-[var(--accent-muted)] flex items-center justify-center mb-3">
                <Bot size={20} className="text-[var(--accent)]" />
              </div>
              <h3 className="font-medium mb-1">{agent}</h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Agent pré-configuré — 1 cr/message
              </p>
            </div>
          ))}
        </div>
      </div>
    </Workspace>
  );
}
