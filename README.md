# Wende.ai — Suite IA Créative

> Suite SaaS de création IA tout-en-un : texte, image, vidéo, audio, agents.
> Pensé pour l'Afrique, ouvert au monde.

## Stack technique

| Couche | Technologie |
|--------|-------------|
| Frontend | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS 4 |
| Auth | NextAuth v5 (Google, GitHub, Email) |
| Base de données | Neon (PostgreSQL serverless) |
| ORM | Prisma |
| Storage | Supabase Storage |
| IA Chat | OpenRouter (agrégateur LLM) |
| IA Images | Pixazo (agrégateur + CDN) |
| Audio/STT | AssemblyAI |
| Paiement | Stripe + CinetPay + Coinbase Commerce |
| Cache | Redis (Upstash) |
| i18n | next-intl (FR / EN) |
| Deploy | Vercel + Railway |

## 9 Outils

1. **Chat IA** — Conversation multi-modèles (GPT-5, Claude, Gemini)
2. **Images IA** — Génération, édition, upscale
3. **Vidéos IA** — Création, édition, motion control
4. **Audio IA** — TTS, clonage voix, musique, transcription
5. **Agents IA** — Builder no-code avec mémoire persistante
6. **Réseaux Sociaux** — Planification multi-plateformes
7. **CampagneOS** — Business DNA, photoshoot IA, animate
8. **Galerie** — Feed communautaire, défis, Top Choice
9. **Prompts Store** — Bibliothèque classée, injection en un clic

## Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer l'environnement
cp .env.example .env.local
# Remplir les variables dans .env.local

# 3. Générer le client Prisma
npx prisma generate

# 4. Appliquer les migrations (quand la BDD Neon est configurée)
npx prisma migrate dev

# 5. Lancer le serveur de développement
npm run dev
```

## Structure du projet

```
/app
  /[locale]
    /(auth)/        → login, register
    /(dashboard)/   → 9 outils + explore + settings
    /(admin)/       → Dashboard admin
  /api/             → Routes API (auth, webhooks)
/components/        → Composants UI (layout, shared)
/lib/               → Clients : OpenRouter, Pixazo, AssemblyAI, Prisma, auth, crédits
/prisma/            → schema.prisma + migrations Neon
/locales/           → fr.json, en.json
/i18n/              → Configuration next-intl
/docker/            → Dockerfile + docker-compose
/.github/workflows/ → CI/CD GitHub Actions
```

## Licence

Confidentiel — Benewende Y. Rapadamnaba — benewende.dev@gmail.com
