"use client";

import { CinematicField } from "@/components/cinematic/CinematicField";
import { MagneticLink } from "@/components/cinematic/MagneticLink";
import { Reveal } from "@/components/cinematic/Reveal";
import { biblecinemaMeta } from "@/data/catalog";
import { profile } from "@/data/projects";
import { safeExternalUrl } from "@/lib/security";

const links = [
  {
    label: "LHN Nexus",
    href: profile.lhnNexusUrl,
    desc: "lhnnexus.com · Holding, Finance, CRM & CortaLive",
  },
  ...(biblecinemaMeta
    ? [
        {
          label: "BibleCinemaOS Studio",
          href: biblecinemaMeta.site,
          desc: `estúdio desktop Windows (${biblecinemaMeta.version})`,
        },
      ]
    : []),
  { label: "GitHub", href: profile.github, desc: "46 repositórios públicos e 7 protocolos AppSec" },
  { label: "LinkedIn", href: profile.linkedin, desc: "perfil profissional" },
  { label: "Google Developers", href: profile.gdev, desc: "g.dev/satriano" },
  { label: "E-mail", href: `mailto:${profile.email}`, desc: profile.email },
];

const topics = [
  "Back-end",
  "AppSec / Zero Trust",
  "Quant / HFT",
  "IA local & MCP",
  "Desktop & Web",
  "Open source",
];

export function Contact() {
  return (
    <section id="contato" className="relative scroll-mt-24 overflow-hidden py-28">
      <CinematicField variant="quiet" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-start">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-accent">
                Cena final / Contato
              </p>
              <h2 className="mt-4 max-w-3xl font-display text-4xl font-extrabold text-white sm:text-6xl">
                Uma boa conversa técnica ainda é o melhor debugger.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                Aberto para oportunidades, parcerias e discussões sérias sobre
                engenharia back-end, cibersegurança aplicada, trading quantitativo,
                IA local e produtos web/desktop de alta confiabilidade.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-300"
                  >
                    {topic}
                  </span>
                ))}
              </div>
              <MagneticLink
                href={safeExternalUrl(profile.buymeacoffee)}
                external
                className="mt-9 inline-flex rounded-full border border-amber-400/35 bg-amber-400/10 px-5 py-3 text-sm font-semibold text-amber-200 transition hover:bg-amber-400/20"
              >
                Apoiar o trabalho open source
              </MagneticLink>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">
                canais verificados
              </p>
              {links.map((link, index) => (
                <MagneticLink
                  key={link.label}
                  href={safeExternalUrl(link.href)}
                  external={!link.href.startsWith("mailto")}
                  className="group block rounded-xl border border-white/10 bg-ink-50/70 p-4 backdrop-blur-xl transition hover:border-accent/45 hover:bg-white/[0.04]"
                >
                  <span className="flex items-center justify-between gap-4">
                    <span>
                      <span className="font-display text-base font-bold text-white group-hover:text-accent">
                        {link.label}
                      </span>
                      <span className="mt-1 block font-mono text-xs text-slate-500">
                        {link.desc}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] text-slate-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                </MagneticLink>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
