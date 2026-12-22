"use client";

import { Icon } from "@/components/Icon";
import { useLab } from "@/components/LabContext";
import { SpotlightCard } from "@/components/SpotlightCard";
import { caseStudies, type CaseStudy } from "@/data/catalog";

function ArchitectureDiagram({ study }: { study: CaseStudy }) {
  return (
    <div className="console-island relative overflow-hidden rounded-xl border border-white/10 bg-[#06080d]">
      <div className="flex items-center justify-between border-b border-white/10 bg-obsidian-100/80 px-3.5 py-2 font-mono text-[10px]">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-500/75" />
          <span className="h-2 w-2 rounded-full bg-amber-400/75" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
          <span className="ml-2 text-slate-400">{study.fig} · {study.code}</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded bg-white/[0.06] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-slate-300">
          <Icon name="lock" className="h-2.5 w-2.5" />
          {study.visibility}
        </span>
      </div>

      <svg
        viewBox="0 0 560 156"
        className="h-auto w-full p-3"
        role="img"
        aria-label={`Diagrama arquitetural: ${study.title}`}
      >
        <defs>
          <pattern id={`grid-${study.id}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="560" height="156" rx="8" fill={`url(#grid-${study.id})`} />
        {study.diagramNodes.map((node, idx) => {
          const w = 96;
          const gap = 14;
          const x = 12 + idx * (w + gap);
          const isGuard = idx === 2;
          const stroke = isGuard ? "#f43f5e" : study.accent;
          return (
            <g key={node}>
              <rect
                x={x}
                y="34"
                width={w}
                height="86"
                rx="9"
                fill={isGuard ? "rgba(244,63,94,0.12)" : "rgba(14,17,24,0.92)"}
                stroke={stroke}
                strokeOpacity={isGuard ? "0.85" : "0.45"}
                strokeWidth={isGuard ? "1.6" : "1.1"}
              />
              <text
                x={x + 10}
                y="54"
                fill={stroke}
                fontFamily="monospace"
                fontSize="9.5"
                fontWeight="700"
              >
                0{idx + 1}
              </text>
              {isGuard && (
                <text
                  x={x + w - 10}
                  y="54"
                  textAnchor="end"
                  fill="#fda4af"
                  fontFamily="monospace"
                  fontSize="8.5"
                  fontWeight="700"
                >
                  GUARD
                </text>
              )}
              {node.split(" ").slice(0, 2).map((part, lineIdx) => (
                <text
                  key={`${node}-${lineIdx}`}
                  x={x + 10}
                  y={78 + lineIdx * 15}
                  fill="#f1f5f9"
                  fontFamily="system-ui, sans-serif"
                  fontSize="11"
                  fontWeight="700"
                >
                  {part}
                </text>
              ))}
              {node.split(" ").length > 2 && (
                <text
                  x={x + 10}
                  y="108"
                  fill="#94a3b8"
                  fontFamily="system-ui, sans-serif"
                  fontSize="10"
                >
                  {node.split(" ").slice(2).join(" ")}
                </text>
              )}
              {idx < study.diagramNodes.length - 1 && (
                <>
                  <line
                    x1={x + w}
                    y1="77"
                    x2={x + w + gap - 3}
                    y2="77"
                    stroke={stroke}
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                    strokeDasharray="3 2"
                  />
                  <circle cx={x + w + gap - 2} cy="77" r="2.2" fill={stroke} />
                </>
              )}
            </g>
          );
        })}
        <text x="14" y="142" fill="#64748b" fontFamily="monospace" fontSize="9.5">
          ARCHITECTURE SCOPE · SOURCE CODE KEPT PRIVATE · ZERO SENSITIVE DATA EXPOSED
        </text>
      </svg>
    </div>
  );
}

export function CaseStudiesSection() {
  const { lang, openDrawer } = useLab();
  const pt = lang === "pt";

  return (
    <section id="estudos" className="relative scroll-mt-20 py-24">
      <div className="hairline-divider mx-auto mb-24 h-px max-w-7xl" aria-hidden />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-signal-emerald">
              {pt ? "01 // Sistemas Privados · Dossiês de Arquitetura" : "01 // Private Systems · Architecture Case Studies"}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
              {pt ? "Arquitetura exposta. Código privado protegido." : "Architecture exposed. Private code protected."}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
            {pt
              ? "Os repositórios pessoais e sistemas completos permanecem privados. Aqui apresento apenas o escopo técnico, decisões de arquitetura e o hardening aplicado em cada um."
              : "Complete personal and proprietary repositories remain private. Below is the engineering scope, architectural trade-offs, and security hardening behind each system."}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {caseStudies.map((study) => (
            <SpotlightCard
              key={study.id}
              as="article"
              spotColor={`${study.accent}1f`}
              className="flex flex-col overflow-hidden p-5 sm:p-6"
            >
              <ArchitectureDiagram study={study} />

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: study.accent }}
                >
                  {study.code} · {study.domain}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {study.metrics.map((m) => (
                    <span
                      key={m}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-white">
                {study.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {pt ? study.summary : study.summaryEn}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-obsidian/80 p-3.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                    {pt ? "Desafio" : "Challenge"}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {pt ? study.challenge : study.challengeEn}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-obsidian/80 p-3.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-signal-emerald">
                    {pt ? "Hardening Principal" : "Key Hardening"}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {pt ? study.hardening[0] : study.hardeningEn[0]}
                  </p>
                </div>
              </div>

              <div className="mt-auto pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {study.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openDrawer({ kind: "case-study", data: study })}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-signal-emerald/45 bg-signal-emerald/10 px-3.5 py-2 font-mono text-[11px] font-semibold text-emerald-300 transition hover:bg-signal-emerald/20"
                  >
                    <span>{pt ? "Abrir Dossiê" : "Inspect Scope"}</span>
                    <Icon name="arrow" className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
