// Wende.ai — Système de crédits
// Gestion de la déduction, vérification et rechargement des crédits
import { prisma } from "@/lib/prisma";

// Coûts par défaut selon le cahier des charges (section 4.1)
export const DEFAULT_CREDIT_COSTS: Record<string, Record<string, number>> = {
  chat: {
    light: 0.5,    // Haiku 4.5, Gemini Flash
    standard: 1,   // GPT-4.1, Claude Sonnet 4.6
    premium: 2,    // GPT-5, Claude Opus 4.6, Gemini Ultra
  },
  images: {
    standard: 2,
    hd: 4,
    upscale_4x: 3,
  },
  videos: {
    "5s_720p": 8,
    "5s_1080p": 15,
    "10s_720p": 15,
    edit: 10,
  },
  audio: {
    tts_1000chars: 1,
    voice_clone: 10,
    music_30s: 5,
    transcription_per_min: 2,
  },
  agents: {
    message: 1,
  },
  campaign: {
    business_dna: 5,
    photoshoot: 4,
    animate_5s: 10,
  },
  prompts: {
    free: 0,
    premium: 2,
  },
};

// Vérifier si l'utilisateur a assez de crédits
export async function hasEnoughCredits(userId: string, required: number): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { credits: true },
  });
  return (user?.credits ?? 0) >= required;
}

// Déduire des crédits et enregistrer la transaction
export async function deductCredits(
  userId: string,
  amount: number,
  description: string
): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { credits: true },
  });

  if (!user || user.credits < amount) return false;

  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: { credits: { decrement: amount } },
    }),
    prisma.transaction.create({
      data: {
        userId,
        type: "deduction",
        credits: -amount,
        description,
      },
    }),
  ]);

  return true;
}

// Ajouter des crédits (achat, compensation admin, etc.)
export async function addCredits(
  userId: string,
  amount: number,
  description: string,
  type: string = "achat",
  adminNote?: string
): Promise<void> {
  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: { credits: { increment: amount } },
    }),
    prisma.transaction.create({
      data: {
        userId,
        type,
        credits: amount,
        description,
        adminNote,
      },
    }),
  ]);
}

// Récupérer le solde de crédits
export async function getCreditsBalance(userId: string): Promise<number> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { credits: true },
  });
  return user?.credits ?? 0;
}
