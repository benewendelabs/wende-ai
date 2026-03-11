// Wende.ai — Extension des types NextAuth v5
// Ajoute les champs custom (role, plan, credits, lang) à la session
import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: string;
      plan: string;
      credits: number;
      lang: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: string;
    plan: string;
    credits: number;
    lang: string;
  }
}
