// Wende.ai — Page d'inscription (Design SaaS Premium)
"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  ArrowRight,
  Check,
  ShieldCheck,
  Zap,
} from "lucide-react";

export default function RegisterPage() {
  const t = useTranslations("auth");

  return (
    <div className="min-h-screen bg-[#020203] flex flex-col items-center justify-center px-6 py-12 selection:bg-indigo-500/30">
      {/* ─── Logo ─── */}
      <Link href="/" className="mb-12 flex items-center gap-2.5 group">
        <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center transition-transform group-hover:scale-105">
          <span className="text-white font-bold text-base">W</span>
        </div>
        <span className="font-semibold text-xl tracking-tight text-white">Wende.ai</span>
      </Link>

      <div className="w-full max-w-[440px] animate-scale-in">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-white mb-3">Créez votre compte</h1>
          <p className="text-zinc-400 text-sm">
            Commencez à créer avec l'IA en moins d'une minute.
          </p>
        </div>

        {/* ─── Formulaire ─── */}
        <div className="bg-[#0a0a0b] border border-white/[0.04] rounded-[24px] p-8 shadow-2xl shadow-black">
          {/* OAuth */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            <button className="flex items-center justify-center gap-2.5 py-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] text-sm font-medium text-white hover:bg-white/[0.05] transition-all">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#fff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                <path fill="#fff" opacity="0.8" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#fff" opacity="0.6" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#fff" opacity="0.4" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2.5 py-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] text-sm font-medium text-white hover:bg-white/[0.05] transition-all">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              GitHub
            </button>
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/[0.04]"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#0a0a0b] px-4 text-zinc-500 font-medium tracking-widest">Ou s'inscrire avec</span>
            </div>
          </div>

          <form className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Nom complet</label>
              <input
                type="text"
                placeholder="Votre nom"
                className="w-full bg-black border border-white/[0.06] rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Adresse email</label>
              <input
                type="email"
                placeholder="email@exemple.com"
                className="w-full bg-black border border-white/[0.06] rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Mot de passe</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-black border border-white/[0.06] rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-white text-black rounded-xl font-bold text-sm hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 mt-4"
            >
              Créer un compte <ArrowRight size={18} />
            </button>
          </form>
        </div>

        {/* ─── Footer ─── */}
        <p className="mt-8 text-center text-sm text-zinc-500">
          Vous avez déjà un compte ?{" "}
          <Link href="/login" className="text-white font-medium hover:underline">
            Se connecter
          </Link>
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4">
          <div className="flex items-center gap-3 text-xs text-zinc-500">
            <div className="w-5 h-5 rounded-full bg-zinc-900 flex items-center justify-center border border-white/[0.04]">
              <Check size={12} className="text-zinc-400" />
            </div>
            30 crédits offerts à l'inscription
          </div>
          <div className="flex items-center gap-3 text-xs text-zinc-500">
            <div className="w-5 h-5 rounded-full bg-zinc-900 flex items-center justify-center border border-white/[0.04]">
              <Check size={12} className="text-zinc-400" />
            </div>
            Aucune carte bancaire requise
          </div>
        </div>
      </div>
    </div>
  );
}
