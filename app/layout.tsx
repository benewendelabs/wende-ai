// Wende.ai — Root Layout
import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Wende.ai — Suite IA Créative",
  description:
    "Suite SaaS de création IA tout-en-un : texte, image, vidéo, audio, agents. Pensé pour l'Afrique, ouvert au monde.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        {children}
      </body>
    </html>
  );
}
