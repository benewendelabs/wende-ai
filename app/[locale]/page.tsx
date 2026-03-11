// Wende.ai — Landing Page (Refonte SaaS Premium)
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  MessageSquare,
  Image as ImageIcon,
  Film,
  Volume2,
  Bot,
  Share2,
  Target,
  Archive,
  Sparkles,
  ArrowRight,
  Zap,
  Globe,
  Shield,
  ChevronRight,
  Command,
  Play,
} from "lucide-react";

const tools = [
  { name: "Chat IA", desc: "Multi-modèles GPT-5, Claude, Gemini", icon: MessageSquare, href: "/chat", credits: "1 cr" },
  { name: "Images IA", desc: "Génération, édition, upscale 4×", icon: ImageIcon, href: "/images", credits: "2-4 cr" },
  { name: "Vidéos IA", desc: "Création, édition, motion control", icon: Film, href: "/videos", credits: "8-15 cr" },
  { name: "Audio IA", desc: "TTS, clonage voix, musique", icon: Volume2, href: "/audio", credits: "1-5 cr" },
  { name: "Agents IA", desc: "Builder no-code, mémoire persistante", icon: Bot, href: "/agents", credits: "1 cr" },
  { name: "Réseaux Sociaux", desc: "Planification multi-plateformes", icon: Share2, href: "/social", credits: "0 cr" },
  { name: "CampagneOS", desc: "Business DNA, photoshoot, animate", icon: Target, href: "/campaign", credits: "4-10 cr" },
  { name: "Prompts Store", desc: "Bibliothèque classée, injection 1-clic", icon: Archive, href: "/prompts", credits: "0-2 cr" },
  { name: "Galerie", desc: "Communauté, défis, Top Choice", icon: Sparkles, href: "/gallery", credits: "0 cr" },
];

export default function HomePage() {
  const t = useTranslations("common");
  const tAuth = useTranslations("auth");

  return (
    <div className="min-h-screen bg-[#020203] text-white selection:bg-indigo-500/30">
      {/* ─── Header ─── */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.04] bg-[#020203]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="font-bold text-sm">W</span>
            </div>
            <span className="font-semibold text-lg tracking-tight">Wende.ai</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {["Fonctionnalités", "Outils", "Tarifs", "Galerie"].map((item) => (
              <span key={item} className="text-sm text-zinc-400 hover:text-white transition-colors cursor-pointer">
                {item}
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-zinc-400 hover:text-white transition-colors px-4 py-2">
              Connexion
            </Link>
            <Link href="/register" className="text-sm font-medium bg-white text-black px-4 py-2 rounded-full hover:bg-zinc-200 transition-all">
              Démarrer gratuitement
            </Link>
          </div>
        </div>
      </header>

      <main className="pt-32">
        {/* ─── Hero Section ─── */}
        <section className="px-6 max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium mb-8 animate-fade-in">
            <Sparkles size={14} />
            <span>Propulsé par les derniers modèles GPT-5 & Claude 3.5</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1] animate-fade-up">
            <span className="text-gradient">L'IA créative,</span>
            <br />
            <span className="text-zinc-500">sans limites.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-zinc-400 mb-12 animate-fade-up [animation-delay:200ms]">
            Une suite complète d'outils d'intelligence artificielle conçue pour les créateurs, les marketeurs et les entreprises modernes.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 animate-fade-up [animation-delay:400ms]">
            <Link href="/register" className="w-full md:w-auto px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2">
              Commencer la création <ArrowRight size={18} />
            </Link>
            <button className="w-full md:w-auto px-8 py-4 bg-zinc-900 text-white rounded-full font-semibold border border-white/[0.05] hover:bg-zinc-800 transition-all">
              Voir la démo
            </button>
          </div>
        </section>

        {/* ─── Showcase Section ─── */}
        <section className="mt-32 px-6 max-w-7xl mx-auto">
          <div className="relative aspect-[16/9] w-full rounded-3xl border border-white/[0.08] bg-zinc-900/50 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-[#020203] via-transparent to-transparent z-10" />
            <div className="absolute inset-0 flex items-center justify-center">
               {/* Ici irait une vidéo ou une image haute résolution de l'interface */}
               <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform cursor-pointer">
                 <Play className="fill-white" size={32} />
               </div>
            </div>
          </div>
        </section>

        {/* ─── Outils Grid ─── */}
        <section className="mt-48 px-6 max-w-7xl mx-auto mb-48">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Une plateforme unique,<br />neuf outils puissants.</h2>
              <p className="text-zinc-400">Tout ce dont vous avez besoin pour créer du texte, des images, des vidéos et bien plus encore, sans changer d'onglet.</p>
            </div>
            <Link href="/explore" className="text-indigo-400 font-medium flex items-center gap-2 hover:gap-3 transition-all">
              Explorer tous les outils <ChevronRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, i) => (
              <Link 
                key={tool.name} 
                href={tool.href}
                className="group p-8 rounded-3xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/[0.1] transition-all relative overflow-hidden"
              >
                <div className="absolute top-8 right-8 text-[10px] font-medium text-zinc-500 tracking-widest uppercase">
                  {tool.credits}
                </div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <tool.icon className="text-indigo-400" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-tight">{tool.name}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">{tool.desc}</p>
                <div className="flex items-center gap-2 text-sm font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  Ouvrir l'outil <ArrowRight size={16} />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.04] py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-2.5 mb-6">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <span className="font-bold text-sm">W</span>
              </div>
              <span className="font-semibold text-lg tracking-tight">Wende.ai</span>
            </Link>
            <p className="text-zinc-500 text-sm leading-relaxed">
              La suite créative tout-en-un propulsée par l'IA. Conçue pour demain, disponible aujourd'hui.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div>
              <h4 className="text-white font-medium mb-6">Produit</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li className="hover:text-white cursor-pointer transition-colors">Fonctionnalités</li>
                <li className="hover:text-white cursor-pointer transition-colors">Tarifs</li>
                <li className="hover:text-white cursor-pointer transition-colors">Galerie</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-6">Compagnie</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li className="hover:text-white cursor-pointer transition-colors">À propos</li>
                <li className="hover:text-white cursor-pointer transition-colors">Blog</li>
                <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-6">Légal</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li className="hover:text-white cursor-pointer transition-colors">Confidentialité</li>
                <li className="hover:text-white cursor-pointer transition-colors">Conditions</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/[0.04] flex justify-between items-center text-xs text-zinc-600">
          <p> 2026 Wende.ai — Tous droits réservés.</p>
          <div className="flex gap-6">
            <span>X</span>
            <span>LinkedIn</span>
            <span>Instagram</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
