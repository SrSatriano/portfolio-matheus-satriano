import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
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
  "Precision Cyber-Quant Lab de Matheus Rodrigues Satriano: sistemas de baixa latência (C++20, Rust), IA local, 7 protocolos de cibersegurança e 12 módulos open-source MIT.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Matheus R. Satriano · Systems, Low-Latency & AppSec",
  description: DESCRIPTION,
  referrer: "strict-origin-when-cross-origin",
  keywords: [
    "Matheus Rodrigues Satriano",
    "SrSatriano",
    "systems engineering",
    "low latency",
    "C++20",
    "Rust",
    "AVX-512",
    "local AI",
    "AppSec",
    "Zero Trust",
  ],
  authors: [{ name: "Matheus Rodrigues Satriano", url: "https://github.com/SrSatriano" }],
  alternates: { canonical: SITE },
  openGraph: {
    title: "Matheus R. Satriano · Systems, Low-Latency & AppSec",
    description: DESCRIPTION,
    type: "website",
    locale: "pt_BR",
    url: SITE,
  },
  twitter: {
    card: "summary_large_image",
    title: "Matheus R. Satriano · Systems, Low-Latency & AppSec",
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#040508",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Matheus Rodrigues Satriano",
  jobTitle: "Engenheiro de Software · Sistemas, Baixa Latência & Cibersegurança",
  url: SITE,
  sameAs: [
    "https://github.com/SrSatriano",
    "https://www.linkedin.com/in/matheus-rodrigues-satriano",
    "https://g.dev/satriano",
  ],
};

const STATIC_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://github.com https://raw.githubusercontent.com",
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
