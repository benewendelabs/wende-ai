// Wende.ai — Dashboard Super Admin
// KPIs, gestion utilisateurs, finances, modération
"use client";

import { useTranslations } from "next-intl";
import {
  Users,
  CreditCard,
  TrendingUp,
  Zap,
  Shield,
  BarChart3,
} from "lucide-react";

export default function AdminPage() {
  const t = useTranslations("admin");

  const kpis = [
    { label: t("mrr"), value: "0 €", icon: TrendingUp },
    { label: t("arr"), value: "0 €", icon: BarChart3 },
    { label: t("newUsers"), value: "0", icon: Users },
    { label: t("creditsConsumed"), value: "0", icon: Zap },
  ];

  const adminModules = [
    { key: "users" as const, icon: Users, desc: "Recherche, profils, bans" },
    { key: "finances" as const, icon: CreditCard, desc: "MRR, ARR, remboursements" },
    { key: "moderation" as const, icon: Shield, desc: "Galerie, prompts, signalements" },
    { key: "support" as const, icon: Users, desc: "Crédits compensation, diagnostic" },
    { key: "marketing" as const, icon: TrendingUp, desc: "Défis, Top Choice, annonces" },
    { key: "logs" as const, icon: BarChart3, desc: "Audit trail complet" },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center gap-3 mb-8">
        <Shield size={28} className="text-[var(--accent)]" />
        <h1 className="text-2xl font-semibold">{t("title")}</h1>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Icon size={16} className="text-[var(--accent)]" />
                <span className="text-xs text-[var(--text-secondary)]">{kpi.label}</span>
              </div>
              <p className="text-xl font-semibold">{kpi.value}</p>
            </div>
          );
        })}
      </div>

      {/* Modules admin */}
      <h2 className="text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wider mb-4">
        Modules
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {adminModules.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.key}
              className="glass rounded-xl p-5 hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-[var(--accent-muted)] flex items-center justify-center">
                  <Icon size={18} className="text-[var(--accent)]" />
                </div>
                <h3 className="font-medium">{t(mod.key)}</h3>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">{mod.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Statut des services */}
      <h2 className="text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wider mt-8 mb-4">
        Statut des services
      </h2>
      <div className="glass rounded-xl p-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {["OpenRouter", "Pixazo", "AssemblyAI", "Stripe", "CinetPay", "Supabase", "Neon", "Redis"].map(
            (service) => (
              <div key={service} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[var(--success)]" />
                <span className="text-xs text-[var(--text-secondary)]">{service}</span>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
