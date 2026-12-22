"use client";

import { Icon } from "@/components/Icon";
import { CinematicField } from "@/components/cinematic/CinematicField";
import { Reveal } from "@/components/cinematic/Reveal";
import {
  LANG_COLORS,
  pipeline,
  projectByName,
  protocols,
  repoUrl,
} from "@/data/catalog";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

const manifesto = [
  {
    code: "01",
    title: "Anti-Vibe Coding",
    detail: "Zero heurísticas cegas ou entregas one-shot. Tudo nasce de contratos formais validados etapa por etapa.",
  },
  {
    code: "02",
    title: "Código Descartável",
    detail: "O valor está nos contratos, na segurança e nos invariantes. Código acoplado ou vulnerável é reconstruído do zero.",
  },
  {
    code: "03",
    title: "Testes Hostis (TDD)",
    detail: "Testes de XSS, cross-tenant, double-spend, NaN e path traversal escritos antes do código produtivo.",
  },
  {
    code: "04",
    title: "Memórias Persistentes",
    detail: "Governança viva em memorias/ com histórico de entregas, backlog de risco e manual arquitetural.",
  },
];

export function EngineeringProtocols() {
  const reduced = usePrefersReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(protocols[0]?.id ?? "saas");

  const active = useMemo(
    () => protocols.find((p) => p.id === selectedId) ?? protocols[0],
    [selectedId]
  );

  if (!active) return null;

  return (
    <section
      id="protocolos"
      className="section-rule relative scroll-mt-24 overflow-hidden py-28"
    >
      <CinematicField variant="quiet" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_18%_20%,rgba(34,211,238,0.11),transparent),radial-gradient(ellipse_45%_40%_at_85%_75%,rgba(245,158,11,0.08),transparent)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-accent/35 bg-accent/10 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
                <Icon name="shield" className="h-3.5 w-3.5" />
                <span>Engenharia, Cibersegurança &amp; Governança</span>
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                7 protocolos formais de{" "}
                <span className="text-gradient">Security by Design</span>.
              </h2>
            </div>
            <p className="text-base leading-relaxed text-slate-300">
              Cada domínio técnico carrega ameaças próprias. Em vez de improvisar
              no código, cada projeto segue contratos explícitos, invariantes de
              defesa e suítes TDD com cenários de abuso.
            </p>
          </div>
        </Reveal>

        {/* Manifesto compacto em 4 pilares */}
        <Reveal delay={0.05}>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {manifesto.map((m) => (
              <div
                key={m.code}
                className="rounded-xl border border-white/10 bg-ink-50/65 p-4 backdrop-blur-xl transition hover:border-accent/35"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-accent">
                    Fundamento {m.code}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden />
                </div>
                <p className="mt-2 font-display text-base font-bold text-white">
                  {m.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Matriz interativa de 7 domínios */}
        <Reveal delay={0.1}>
          <div className="dossier-panel mt-10 grid overflow-hidden lg:grid-cols-[340px_minmax(0,1fr)]">
            {/* Rail lateral de seleção */}
            <div
              role="tablist"
              aria-label="Domínios de engenharia e cibersegurança"
              className="flex gap-2 overflow-x-auto border-b border-white/10 p-3 [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r lg:p-4"
            >
              {protocols.map((proto) => {
                const isSelected = proto.id === active.id;
                return (
                  <button
                    key={proto.id}
                    type="button"
                    role="tab"
                    id={`tab-${proto.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${proto.id}`}
                    onClick={() => setSelectedId(proto.id)}
                    style={{
                      borderColor: isSelected ? `${proto.color}88` : undefined,
                      backgroundColor: isSelected ? `${proto.color}16` : undefined,
                    }}
                    className={`group relative flex shrink-0 items-center gap-3 rounded-lg border px-3.5 py-3 text-left transition lg:w-full ${
                      isSelected
                        ? "text-white"
                        : "border-white/5 bg-white/[0.02] text-slate-400 hover:border-white/15 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border"
                      style={{
                        color: proto.color,
                        borderColor: `${proto.color}48`,
                        backgroundColor: `${proto.color}18`,
                      }}
                    >
                      <Icon name={proto.icon} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider">
                        <span style={{ color: proto.color }}>{proto.code}</span>
                        <span className="hidden truncate text-slate-500 xl:inline">
                          · {proto.standard.split("·")[0].trim()}
                        </span>
                      </span>
                      <span className="mt-0.5 block truncate font-display text-sm font-semibold">
                        {proto.short}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Console de detalhes do protocolo ativo */}
            <div
              role="tabpanel"
              id={`panel-${active.id}`}
              aria-labelledby={`tab-${active.id}`}
              className="relative p-6 sm:p-8"
            >
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-15 blur-3xl transition-colors duration-500"
                style={{ backgroundColor: active.color }}
                aria-hidden
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={reduced ? undefined : { opacity: 0, y: 10 }}
                  animate={reduced ? undefined : { opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="relative"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="rounded-full border px-3 py-1 font-mono text-[11px] font-bold"
                        style={{
                          color: active.color,
                          borderColor: `${active.color}66`,
                          backgroundColor: `${active.color}18`,
                        }}
                      >
                        {active.code}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300">
                        {active.standard}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                      protocolo ativo
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
                    {active.summary}
                  </p>

                  <div className="mt-7 grid gap-5 md:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-ink/70 p-5">
                      <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
                        <Icon name="lock" className="h-3.5 w-3.5" />
                        Invariantes de Cibersegurança &amp; Arquitetura
                      </p>
                      <ul className="mt-4 space-y-3">
                        {active.invariants.map((inv) => (
                          <li key={inv} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                            <Icon
                              name="check"
                              className="mt-0.5 h-4 w-4 shrink-0"
                              strokeWidth={2.4}
                            />
                            <span>{inv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-amber-400/20 bg-amber-500/[0.04] p-5">
                      <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-amber-300">
                        <Icon name="shield" className="h-3.5 w-3.5" />
                        Blindagem TDD &amp; Casos de Abuso
                      </p>
                      <ul className="mt-4 space-y-3">
                        {active.tests.map((testCase) => (
                          <li key={testCase} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300"
                              aria-hidden
                            />
                            <span>{testCase}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {active.repos.length > 0 && (
                    <div className="mt-6 border-t border-white/10 pt-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate-500">
                        Evidência prática em repositórios públicos
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {active.repos.map((slug) => {
                          const repo = projectByName[slug];
                          if (!repo) return null;
                          return (
                            <a
                              key={slug}
                              href={repoUrl(slug)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-accent/55 hover:bg-accent/10 hover:text-white"
                            >
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: LANG_COLORS[repo.lang] ?? "#94a3b8" }}
                                aria-hidden
                              />
                              <span>{repo.title}</span>
                              <Icon name="arrow" className="h-3 w-3 text-slate-500" />
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        {/* Pipeline Governado de 5 Fases */}
        {pipeline.length > 0 && (
          <Reveal delay={0.14}>
            <div className="mt-10 rounded-xl border border-white/10 bg-ink-50/70 p-6 backdrop-blur-xl sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                    Workflow de entrega · Red-Green-Refactor
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    Pipeline governado de 5 fases
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-400">
                  contratos → testes hostis → defesa → hardening → memorias/
                </span>
              </div>

              <ol className="mt-7 grid gap-4 md:grid-cols-5">
                {pipeline.map((step, idx) => (
                  <li
                    key={step.phase}
                    className="relative rounded-xl border border-white/10 bg-ink/80 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-accent">
                        FASE {step.phase}
                      </span>
                      {idx < pipeline.length - 1 && (
                        <span className="hidden font-mono text-xs text-slate-600 md:inline" aria-hidden>
                          →
                        </span>
                      )}
                    </div>
                    <p className="mt-2 font-display text-sm font-bold text-white">
                      {step.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
