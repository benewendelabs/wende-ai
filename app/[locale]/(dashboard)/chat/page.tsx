// Wende.ai — Outil 1 : Chat IA (OpenRouter)
// Interface de conversation multi-modèles
"use client";

import { useTranslations } from "next-intl";
import { Sidebar } from "@/components/layout/sidebar";
import { Workspace } from "@/components/layout/workspace";
import { MessageSquare, Send } from "lucide-react";

export default function ChatPage() {
  const t = useTranslations("chat");

  return (
    <div className="flex flex-1 h-[calc(100vh-3.5rem)]">
      {/* Sidebar gauche — Paramètres */}
      <Sidebar>
        <h2 className="text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wider mb-4">
          {t("title")}
        </h2>

        {/* Sélection du modèle */}
        <div className="mb-4">
          <label className="block text-xs text-[var(--text-muted)] mb-1.5">Modèle</label>
          <select aria-label="Modèle" className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]">
            <option>GPT-4o (1 cr)</option>
            <option>GPT-4.1 (1 cr)</option>
            <option>Claude Sonnet 4.6 (1 cr)</option>
            <option>Gemini 3.0 Flash (1 cr)</option>
            <option>Claude Haiku 4.5 (0.5 cr)</option>
            <option>GPT-5 (2 cr)</option>
            <option>Claude Opus 4.6 (2 cr)</option>
            <option>Gemini 3.0 Ultra (2 cr)</option>
          </select>
        </div>

        {/* Personnalité */}
        <div className="mb-4">
          <label className="block text-xs text-[var(--text-muted)] mb-1.5">
            {t("personality")}
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {(["formal", "creative", "coach", "developer"] as const).map((p) => (
              <button
                key={p}
                className="px-2.5 py-1.5 text-xs rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                {t(p)}
              </button>
            ))}
          </div>
        </div>

        {/* Nouvelle conversation */}
        <button className="w-full mt-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors">
          + {t("newConversation")}
        </button>
      </Sidebar>

      {/* Workspace central — Zone de chat */}
      <Workspace className="flex flex-col">
        {/* Zone de messages */}
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <MessageSquare size={48} className="mx-auto mb-4 text-[var(--text-muted)]" />
            <h2 className="text-xl font-medium mb-2">{t("title")}</h2>
            <p className="text-[var(--text-secondary)] text-sm">
              {t("placeholder")}
            </p>
          </div>
        </div>

        {/* Barre de saisie */}
        <div className="border-t border-[var(--border)] pt-4">
          <div className="flex items-end gap-3 max-w-3xl mx-auto">
            <div className="flex-1 glass rounded-xl px-4 py-3">
              <textarea
                placeholder={t("placeholder")}
                rows={1}
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] resize-none focus:outline-none"
              />
            </div>
            <button aria-label="Envoyer" className="shrink-0 w-10 h-10 rounded-xl bg-[var(--accent)] flex items-center justify-center hover:bg-[var(--accent-hover)] transition-colors">
              <Send size={18} className="text-white" />
            </button>
          </div>
        </div>
      </Workspace>
    </div>
  );
}
