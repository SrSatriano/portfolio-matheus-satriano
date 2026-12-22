import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  IBM_Plex_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { FilmGrain } from "@/components/cinematic/FilmGrain";
import { ScrollProgress } from "@/components/cinematic/ScrollProgress";
import { serializeJsonLd } from "@/lib/security";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE = "https://srsatriano.github.io/portfolio-matheus-satriano/";
const DESCRIPTION =
  "Engenharia back-end, sistemas quantitativos, IA local e cibersegurança por design: LHN Sovereign V90, ecossistema LHN Nexus, BibleCinemaOS Studio Pro, CortaLive Pro e 46 projetos open source.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Matheus Rodrigues Satriano · Engenharia, Quant & AppSec",
  description: DESCRIPTION,
  referrer: "strict-origin-when-cross-origin",
  keywords: [
    "Matheus Rodrigues Satriano",
    "SrSatriano",
    "back-end",
    "cibersegurança",
    "trading quantitativo",
    "IA local",
    "BibleCinemaOS",
    "CortaLive",
    "LHN Nexus",
    "LHN Sovereign V90",
    "portfólio",
  ],
  authors: [{ name: "Matheus Rodrigues Satriano", url: "https://github.com/SrSatriano" }],
  alternates: { canonical: SITE },
  openGraph: {
    title: "Matheus Rodrigues Satriano · Engenharia, Quant & AppSec",
    description: DESCRIPTION,
    type: "website",
    locale: "pt_BR",
    url: SITE,
    images: [{ url: "images/quant-workstation-hero.png", alt: "Estação de trabalho quant" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matheus Rodrigues Satriano · Engenharia, Quant & AppSec",
    description: DESCRIPTION,
    images: ["images/quant-workstation-hero.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#05080f",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Matheus Rodrigues Satriano",
  jobTitle: "Engenheiro de Software · Back-End, Sistemas Quant & Cibersegurança",
  url: SITE,
  sameAs: [
    "https://github.com/SrSatriano",
    "https://lhnnexus.com/pt",
    "https://www.linkedin.com/in/matheus-rodrigues-satriano",
    "https://g.dev/satriano",
  ],
};

/**
 * Política CSP para exportação estática (GitHub Pages):
 * restringe origens de scripts, estilos, imagens e bloqueia object/base/form-action indevidos.
 */
const STATIC_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://github.com https://img.shields.io https://raw.githubusercontent.com",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join("; ");

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${bricolage.variable} ${plex.variable} ${jetbrains.variable}`}
    >
      <head>
        <meta httpEquiv="Content-Security-Policy" content={STATIC_CSP} />
      </head>
      <body className="relative min-h-screen font-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd) }}
        />
        <ScrollProgress />
        <FilmGrain />
        <div className="relative z-[1]">{children}</div>
      </body>
    </html>
  );
}
