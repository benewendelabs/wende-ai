// Wende.ai — Paramètres (Profil, crédits, abonnement)
"use client";

import { useTranslations } from "next-intl";
import { Workspace } from "@/components/layout/workspace";
import { Settings, User, CreditCard, Globe } from "lucide-react";

export default function SettingsPage() {
  const t = useTranslations("settings");
  const tPlans = useTranslations("plans");

  return (
    <Workspace>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Settings size={28} className="text-[var(--accent)]" />
          <h1 className="text-2xl font-semibold">{t("title")}</h1>
        </div>

        {/* Profil */}
        <section className="glass rounded-xl p-6 mb-4">
          <div className="flex items-center gap-3 mb-4">
            <User size={18} className="text-[var(--accent)]" />
            <h2 className="font-medium">{t("profile")}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-[var(--text-muted)] mb-1">Nom</label>
              <input
                type="text"
                placeholder="Votre nom"
                className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>
            <div>
              <label className="block text-xs text-[var(--text-muted)] mb-1">Email</label>
              <input
                type="email"
                placeholder="email@example.com"
                disabled
                className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-muted)] cursor-not-allowed"
              />
            </div>
          </div>
        </section>

        {/* Abonnement & crédits */}
        <section className="glass rounded-xl p-6 mb-4">
          <div className="flex items-center gap-3 mb-4">
            <CreditCard size={18} className="text-[var(--accent)]" />
            <h2 className="font-medium">{t("subscription")}</h2>
          </div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm">{t("currentPlan")}: <span className="text-[var(--accent)] font-medium">{tPlans("free")}</span></p>
              <p className="text-sm mt-1">{t("remainingCredits")}: <span className="font-medium">30</span></p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors">
              {t("buyCredits")}
            </button>
          </div>
        </section>

        {/* Langue */}
        <section className="glass rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Globe size={18} className="text-[var(--accent)]" />
            <h2 className="font-medium">{t("language")}</h2>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg border border-[var(--accent)] text-[var(--accent)] text-sm font-medium">
              Français
            </button>
            <button className="px-4 py-2 rounded-lg border border-[var(--border)] text-[var(--text-secondary)] text-sm hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors">
              English
            </button>
          </div>
        </section>
      </div>
    </Workspace>
  );
}
