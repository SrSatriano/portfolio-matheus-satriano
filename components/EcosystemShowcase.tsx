"use client";

import { Icon } from "@/components/Icon";
import { MagneticLink } from "@/components/cinematic/MagneticLink";
import { Reveal } from "@/components/cinematic/Reveal";
import { biblecinemaMeta } from "@/data/catalog";
import { lhnNexusMeta } from "@/data/projects";
import { safeExternalUrl } from "@/lib/security";

const bibleStages = [
  { num: "01", title: "8 Mundos + Modo Simple", detail: "História → proposta → filme com aprovação única de custo." },
  { num: "02", title: "IA via MCP ou Ollama", detail: "Funciona sem chave de API via servidor MCP, Ollama ou Gemini." },
  { num: "03", title: "Hardening Desktop (P-06)", detail: "Chaves no Windows DPAPI, bloqueio anti-../, nosniff e WCAG 4.5:1." },
  { num: "04", title: "Entrega 16:9, 9:16 & OTIO", detail: "Trilha composta no PC, DaVinci Resolve e binários SHA-256." },
];

const bibleAuditBadges = [
  "Windows DPAPI ✓",
  "Anti-Path-Traversal ✓",
  "Header x-goog-api-key ✓",
  "Arranque 4x mais rápido",
  "WCAG 4.5:1 (35 campos)",
  "ES · EN · PT",
];

export function EcosystemShowcase() {
  const bc = biblecinemaMeta;

  return (
    <section
      id="ecossistema"
      className="relative scroll-mt-24 overflow-hidden px-6 py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_18%_25%,rgba(245,158,11,0.12),transparent),radial-gradient(ellipse_55%_45%_at_85%_75%,rgba(13,148,136,0.12),transparent)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-10">
        {/* BibleCinemaOS Studio Pro v1.11.0 */}
        {bc && (
          <Reveal>
            <article className="relative overflow-hidden rounded-2xl border border-amber-400/30 bg-gradient-to-br from-[#120d08]/95 via-ink-50/90 to-ink/95 p-7 backdrop-blur-xl sm:p-10">
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl"
                aria-hidden
              />
              <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em]">
                    <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-400/15 px-3 py-1 font-bold text-amber-200">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300" />
                      Novo · Dez 2026 · {bc.version}
                    </span>
                    <span className="text-amber-300/80">Estúdio Desktop Windows</span>
                  </div>

                  <h2 className="mt-5 flex items-center gap-3.5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                    <Icon name="clapper" className="h-9 w-9 shrink-0 text-amber-300 sm:h-11 sm:w-11" />
                    <span className="text-gradient-gold">BibleCinemaOS Studio Pro</span>
                  </h2>

                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-200">
                    Software nativo para Windows orientado à produção de séries e
                    episódios de cinema bíblico — do roteiro estruturado à entrega
                    em 16:9, 9:16 e DaVinci Resolve.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {bibleAuditBadges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-mono text-[11px] text-amber-100"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <MagneticLink
                      href={safeExternalUrl(bc.site)}
                      external
                      className="glow-ring-gold inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-display text-sm font-bold text-ink"
                    >
                      <Icon name="globe" className="h-4 w-4" />
                      Página oficial (ES / EN / PT)
                    </MagneticLink>
                    <MagneticLink
                      href={safeExternalUrl(bc.installer)}
                      external
                      className="inline-flex items-center gap-2 rounded-full border border-amber-300/45 bg-amber-400/10 px-5 py-3 text-sm font-semibold text-amber-100"
                    >
                      <Icon name="download" className="h-4 w-4" />
                      Baixar .exe ({bc.version})
                    </MagneticLink>
                    <MagneticLink
                      href={safeExternalUrl(bc.manual_pt)}
                      external
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-ink/60 px-5 py-3 text-sm text-slate-200"
                    >
                      <Icon name="book" className="h-4 w-4" />
                      Manual PDF (PT)
                    </MagneticLink>
                  </div>
                </div>

                <ol className="grid gap-3 sm:grid-cols-2">
                  {bibleStages.map((stage) => (
                    <li
                      key={stage.num}
                      className="rounded-xl border border-amber-400/20 bg-ink/80 p-4 transition hover:border-amber-300/50"
                    >
                      <span className="font-mono text-[10px] font-bold text-amber-300">
                        ETAPA {stage.num}
                      </span>
                      <p className="mt-2 font-display text-base font-bold text-white">
                        {stage.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {stage.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          </Reveal>
        )}

        {/* Ecossistema LHN Nexus */}
        <Reveal delay={0.08}>
          <article className="dossier-panel relative overflow-hidden p-7 sm:p-10">
            <div
              className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-teal-500/15 blur-3xl"
              aria-hidden
            />
            <div className="relative">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.28em]">
                    <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/45 bg-teal-500/10 px-3 py-1 font-bold text-teal-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                      lhnnexus.com
                    </span>
                    <span className="text-slate-400">
                      Lançamento oficial: {lhnNexusMeta.launchLabel}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                    {lhnNexusMeta.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    Portal unificado das quatro frentes do grupo LHN operando em
                    modo vitrine <em>fail-closed</em>, com CSP restritivo, 9
                    idiomas e testes de regressão de segurança antes de cada
                    deploy na Vercel.
                  </p>
                </div>

                <MagneticLink
                  href={safeExternalUrl(lhnNexusMeta.url)}
                  external
                  className="glow-ring inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 font-display text-sm font-bold text-ink"
                >
                  <Icon name="globe" className="h-4 w-4" />
                  Visitar lhnnexus.com
                </MagneticLink>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {lhnNexusMeta.fronts.map((front) => (
                  <a
                    key={front.name}
                    href={safeExternalUrl(front.href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-xl border border-white/10 bg-ink/75 p-5 transition hover:-translate-y-1 hover:border-white/25"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: front.accent }}
                        aria-hidden
                      />
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {front.status}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-white transition group-hover:text-accent">
                      {front.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {front.summary}
                    </p>
                  </a>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
                <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.24em] text-slate-500">
                  Stack &amp; hardening:
                </span>
                {lhnNexusMeta.engineering.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
