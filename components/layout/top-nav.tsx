// Wende.ai — Navigation principale (Top Nav)
// 10 onglets selon le cahier des charges + profil utilisateur
"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import {
  Compass,
  MessageSquare,
  Image,
  Film,
  Volume2,
  Bot,
  Share2,
  Target,
  Archive,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { key: "explore", href: "/explore", icon: Compass },
  { key: "chat", href: "/chat", icon: MessageSquare },
  { key: "images", href: "/images", icon: Image },
  { key: "videos", href: "/videos", icon: Film },
  { key: "audio", href: "/audio", icon: Volume2 },
  { key: "agents", href: "/agents", icon: Bot },
  { key: "social", href: "/social", icon: Share2 },
  { key: "campaign", href: "/campaign", icon: Target },
  { key: "prompts", href: "/prompts", icon: Archive },
  { key: "gallery", href: "/gallery", icon: Sparkles },
] as const;

export function TopNav() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="flex items-center h-14 px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mr-6 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center">
            <span className="text-white font-bold text-sm">W</span>
          </div>
          <span className="text-[var(--text-primary)] font-semibold text-lg hidden sm:block">
            Wende.ai
          </span>
        </Link>

        {/* Onglets de navigation */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none flex-1">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition-colors",
                  isActive
                    ? "bg-[var(--accent-muted)] text-[var(--accent)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                )}
              >
                <Icon size={16} />
                <span className="hidden lg:inline">{t(item.key)}</span>
              </Link>
            );
          })}
        </div>

        {/* Crédits & profil (placeholder) */}
        <div className="flex items-center gap-3 ml-4 shrink-0">
          <div className="text-xs text-[var(--text-secondary)] bg-[var(--bg-surface)] px-2.5 py-1 rounded-full border border-[var(--border)]">
            30 cr
          </div>
          <div className="w-8 h-8 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] flex items-center justify-center">
            <span className="text-xs text-[var(--text-secondary)]">U</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
