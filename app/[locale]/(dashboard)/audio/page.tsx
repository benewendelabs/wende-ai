// Wende.ai — Outil 4 : Audio IA
// TTS · Clonage · Musique · Transcription
"use client";

import { useTranslations } from "next-intl";
import { Sidebar } from "@/components/layout/sidebar";
import { Workspace } from "@/components/layout/workspace";
import { Volume2 } from "lucide-react";

export default function AudioPage() {
  const t = useTranslations("audio");

  return (
    <div className="flex flex-1 h-[calc(100vh-3.5rem)]">
      <Sidebar>
        <h2 className="text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wider mb-4">
          {t("title")}
        </h2>

        {/* Sous-onglets */}
        <div className="flex gap-1 mb-4 p-1 bg-[var(--bg-primary)] rounded-lg">
          {(["tts", "clone", "music", "transcription"] as const).map((tab) => (
            <button
              key={tab}
              className="flex-1 py-1.5 text-xs rounded-md text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors first:bg-[var(--accent-muted)] first:text-[var(--accent)]"
            >
              {t(tab)}
            </button>
          ))}
        </div>

        {/* Voix */}
        <div className="mb-4">
          <label className="block text-xs text-[var(--text-muted)] mb-1.5">{t("voice")}</label>
          <select
            aria-label={t("voice")}
            className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
          >
            <option>ElevenLabs v3 — Aria</option>
            <option>ElevenLabs v3 — Marcus</option>
            <option>OpenAI TTS-1 HD — Alloy</option>
            <option>OpenAI TTS-1 HD — Nova</option>
            <option>Gemini TTS — Studio</option>
          </select>
        </div>

        {/* Texte à convertir */}
        <div className="mb-4">
          <textarea
            placeholder={t("text")}
            rows={6}
            className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] resize-none focus:outline-none focus:border-[var(--accent)]"
          />
        </div>

        <button className="w-full py-2.5 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors">
          {t("tts")} — 1 cr
        </button>
      </Sidebar>

      <Workspace>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <Volume2 size={48} className="mx-auto mb-4 text-[var(--text-muted)]" />
            <h2 className="text-xl font-medium mb-2">{t("title")}</h2>
            <p className="text-[var(--text-secondary)] text-sm">{t("text")}</p>
          </div>
        </div>
      </Workspace>
    </div>
  );
}
