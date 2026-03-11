// Wende.ai — Outil 7 : CampagneOS
// Inspiré de Pomelli (Google Labs × DeepMind)
// Business DNA · Idées de campagne · Créatives IA
"use client";

import { useTranslations } from "next-intl";
import { Sidebar } from "@/components/layout/sidebar";
import { Workspace } from "@/components/layout/workspace";
import {
  Target,
  Globe,
  Camera,
  Play,
  Sparkles,
  Zap,
  Link2,
  Palette,
  Type,
  Image,
  ArrowRight,
  Upload,
  Lightbulb,
  Layers,
  Download,
  ChevronRight,
  Plus,
} from "lucide-react";

const tabs = [
  { id: "dna", label: "Business DNA", icon: Globe },
  { id: "photoshoot", label: "Photoshoot", icon: Camera },
  { id: "animate", label: "Animation", icon: Play },
];

const campaignIdeas = [
  { title: "Lancement Produit", desc: "Créez une campagne multi-canal avec visuels et copy adaptés.", icon: Sparkles },
  { title: "Promo Saisonnière", desc: "Assets pour soldes, fêtes — alignés sur votre identité.", icon: Zap },
  { title: "Notoriété Marque", desc: "Renforcez votre présence avec des visuels cohérents.", icon: Lightbulb },
];

const assetFormats = [
  { label: "Instagram Post", size: "1080×1080" },
  { label: "Story / Reel", size: "1080×1920" },
  { label: "Facebook Cover", size: "820×312" },
  { label: "Twitter/X Header", size: "1500×500" },
  { label: "LinkedIn Banner", size: "1584×396" },
  { label: "Web Banner", size: "1200×628" },
];

export default function CampaignPage() {
  const t = useTranslations("campaign");

  return (
    <div className="flex h-[calc(100vh-3.5rem)] bg-[#020203]">
      {/* ─── Sidebar — Paramètres ─── */}
      <Sidebar>
        {/* Onglets */}
        <div className="flex gap-1 mb-8 p-1 bg-white/[0.02] border border-white/[0.04] rounded-xl">
          {tabs.map((tab, i) => {
            const Icon = tab.icon;
            const isActive = i === 0;
            return (
              <button
                key={tab.id}
                className={`flex-1 flex flex-col items-center gap-1.5 py-2.5 rounded-lg text-[10px] font-medium transition-all ${
                  isActive
                    ? "bg-white/[0.06] text-white shadow-sm border border-white/[0.04]"
                    : "text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.02] border border-transparent"
                }`}
              >
                <Icon size={14} className={isActive ? "text-indigo-400" : ""} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Étape 1 — URL du site */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2.5">
            Source de l'identité
          </label>
          <div className="relative">
            <Link2 size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="url"
              placeholder="https://votre-site.com"
              className="w-full bg-[#0a0a0b] border border-white/[0.06] rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
          <p className="text-[11px] text-zinc-500 mt-2 leading-relaxed">
            Nous analysons votre site pour extraire votre ton, vos couleurs et vos polices.
          </p>
        </div>

        {/* Business DNA Preview */}
        <div className="bg-white/[0.02] border border-white/[0.04] rounded-xl p-4 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-md bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
              <Sparkles size={12} className="text-indigo-400" />
            </div>
            <span className="text-xs font-semibold text-white">Business DNA Extrait</span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-zinc-400">
                <Palette size={13} />
                <span className="text-xs">Couleurs</span>
              </div>
              <div className="flex gap-1.5">
                {["#6366F1", "#818CF8", "#0F172A", "#F8FAFC"].map((c) => (
                  <div key={c} className="w-4 h-4 rounded-full border border-white/10 shadow-sm" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-zinc-400">
                <Type size={13} />
                <span className="text-xs">Police Principale</span>
              </div>
              <span className="text-xs font-medium text-white">Inter</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-zinc-400">
                <Globe size={13} />
                <span className="text-xs">Ton</span>
              </div>
              <span className="text-xs font-medium text-white">Professionnel, Innovant</span>
            </div>
          </div>
        </div>

        {/* Prompt campagne */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2.5">
            Idée de campagne
          </label>
          <textarea
            placeholder="Décrivez votre campagne ou laissez l'IA suggérer..."
            rows={4}
            className="w-full bg-[#0a0a0b] border border-white/[0.06] rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 transition-all resize-none"
          />
        </div>

        {/* Formats d'assets */}
        <div className="mb-8">
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2.5">
            Formats cibles
          </label>
          <div className="grid grid-cols-2 gap-2">
            {assetFormats.slice(0, 4).map((fmt, i) => (
              <button
                key={fmt.label}
                className={`text-left px-3 py-2.5 rounded-xl border text-xs transition-all ${
                  i === 0
                    ? "border-indigo-500/50 bg-indigo-500/10 text-indigo-300"
                    : "border-white/[0.06] bg-[#0a0a0b] text-zinc-400 hover:border-zinc-600 hover:text-zinc-300"
                }`}
              >
                <div className="font-medium mb-0.5">{fmt.label}</div>
                <div className="text-[10px] opacity-60">{fmt.size}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Bouton Generate */}
        <button className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-white text-black text-sm font-bold hover:bg-zinc-200 transition-all">
          Générer les assets
          <Sparkles size={16} />
          <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-black/10 text-black/70">5 cr</span>
        </button>
      </Sidebar>

      {/* ─── Workspace — Contenu principal ─── */}
      <Workspace>
        <div className="max-w-5xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-2xl font-bold tracking-tight text-white mb-2">CampagneOS</h1>
            <p className="text-zinc-400 text-sm">
              Générez des campagnes marketing complètes, parfaitement alignées avec l'identité visuelle de votre marque.
            </p>
          </div>

          {/* ─── Workflow en 3 étapes ─── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
            {[
              {
                step: "1",
                title: "Business DNA",
                desc: "Fournissez votre URL. L'IA extrait automatiquement votre charte graphique et votre ligne éditoriale.",
                icon: Globe,
                action: t("analyzeUrl"),
              },
              {
                step: "2",
                title: "Stratégie & Copy",
                desc: "Obtenez des idées de campagnes et des textes engageants adaptés à chaque réseau social.",
                icon: Lightbulb,
                action: "Voir les idées",
              },
              {
                step: "3",
                title: "Création d'Assets",
                desc: "Générez les visuels HD finaux, prêts à être publiés et déclinés dans tous les formats.",
                icon: Layers,
                action: "Voir les créatifs",
              },
            ].map((step) => (
              <div key={step.step} className="group bg-[#0a0a0b] border border-white/[0.04] rounded-2xl p-6 relative overflow-hidden transition-all hover:border-white/[0.08] hover:bg-white/[0.02]">
                <div className="absolute -top-4 -right-4 text-[80px] font-black text-white/[0.02] select-none pointer-events-none transition-transform group-hover:scale-110">
                  {step.step}
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.04] flex items-center justify-center mb-5 text-zinc-400 group-hover:text-indigo-400 group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10 transition-all">
                    <step.icon size={20} />
                  </div>
                  <h3 className="font-semibold text-base text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed mb-5 min-h-[60px]">{step.desc}</p>
                  <button className="flex items-center gap-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
                    {step.action}
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* ─── Idées de campagne (suggérées) ─── */}
            <div className="lg:col-span-1">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-sm font-semibold text-white">Suggestions de Campagnes</h2>
              </div>
              <div className="space-y-3">
                {campaignIdeas.map((idea) => {
                  const Icon = idea.icon;
                  return (
                    <button
                      key={idea.title}
                      className="w-full text-left bg-white/[0.02] border border-white/[0.04] rounded-xl p-4 hover:bg-white/[0.04] hover:border-white/[0.08] transition-all group"
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <Icon size={14} className="text-zinc-400 group-hover:text-indigo-400 transition-colors" />
                        <span className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">{idea.title}</span>
                      </div>
                      <p className="text-xs text-zinc-500 leading-relaxed">{idea.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ─── Zone d'upload produit (Photoshoot IA) ─── */}
            <div className="lg:col-span-2">
               <div className="flex items-center justify-between mb-5">
                <h2 className="text-sm font-semibold text-white">Photoshoot IA (Upload de Produit)</h2>
              </div>
              <div className="h-full min-h-[220px] bg-[#0a0a0b] border-2 border-dashed border-white/[0.08] rounded-2xl flex flex-col items-center justify-center p-8 hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all cursor-pointer group">
                <div className="w-16 h-16 rounded-2xl bg-white/[0.04] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Upload size={24} className="text-zinc-400 group-hover:text-indigo-400 transition-colors" />
                </div>
                <h3 className="font-semibold text-white mb-1.5">{t("uploadProduct")}</h3>
                <p className="text-sm text-zinc-500 text-center max-w-md mb-6">
                  Glissez-déposez la photo de votre produit (fond détouré préféré). L'IA générera des mises en scène professionnelles alignées sur votre ADN.
                </p>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1.5 rounded-lg bg-white/[0.04] text-xs font-medium text-zinc-400">JPG, PNG (Max 10 Mo)</span>
                  <span className="px-3 py-1.5 rounded-lg bg-indigo-500/20 text-indigo-300 text-xs font-semibold">Coût : 4 crédits</span>
                </div>
              </div>
            </div>
          </div>

          {/* ─── Preview assets (placeholder) ─── */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base font-semibold text-white">
                Assets Marketing Générés
              </h2>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm font-medium text-white hover:bg-white/[0.08] transition-all">
                <Download size={14} />
                Tout télécharger (.zip)
              </button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {assetFormats.map((fmt) => (
                <div
                  key={fmt.label}
                  className="bg-[#0a0a0b] border border-white/[0.04] rounded-xl overflow-hidden group cursor-pointer hover:border-white/[0.1] transition-all"
                >
                  <div className="aspect-[4/3] bg-white/[0.02] flex items-center justify-center relative overflow-hidden">
                     {/* Pattern de fond subtil */}
                    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '16px 16px' }} />
                    
                    <div className="flex flex-col items-center gap-2 text-zinc-600 group-hover:text-zinc-400 transition-colors">
                      <Image size={24} strokeWidth={1.5} />
                      <span className="text-xs font-medium">Aperçu indisponible</span>
                    </div>
                  </div>
                  <div className="p-3 border-t border-white/[0.04]">
                    <div className="text-sm font-medium text-zinc-200 mb-0.5 truncate">{fmt.label}</div>
                    <div className="text-xs text-zinc-500">{fmt.size}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Workspace>
    </div>
  );
}
