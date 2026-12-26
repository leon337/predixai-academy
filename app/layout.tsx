import type { Metadata } from "next";
import { SiteShell } from "../components/SiteShell";
import "./globals.css";
import "./sprint3.css";
import "./sprint4.css";
import "./sprint5.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://predixai-academy.vercel.app"),
  title: "PredixAI Academy — Aprenda tecnologia de forma clara e aplicável",
  description:
    "Trilhas estruturadas, aulas práticas e progresso real: integração com WhatsApp Business Platform, ecossistema Meta, Cloud API, webhooks e governança.",
  openGraph: {
    title: "PredixAI Academy — Aprenda tecnologia de forma clara e aplicável",
    description:
      "Trilhas estruturadas, aulas práticas e progresso real em tecnologia e agentes de IA.",
    url: "https://predixai-academy.vercel.app",
    siteName: "PredixAI Academy",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PredixAI Academy — Aprenda tecnologia de forma clara e aplicável",
    description:
      "Trilhas estruturadas, aulas práticas e progresso real em tecnologia e agentes de IA.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
