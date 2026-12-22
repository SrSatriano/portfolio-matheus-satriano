"use client";

import { CinematicField } from "@/components/cinematic/CinematicField";
import { MagneticLink } from "@/components/cinematic/MagneticLink";
import { Reveal } from "@/components/cinematic/Reveal";
import { flagshipLHN, githubUrl } from "@/data/projects";
import { lhnReadmeLayers } from "@/data/readme-dossier";
import { safeExternalUrl } from "@/lib/security";
import { motion } from "framer-motion";

const architecture = [
  {
    label: "Operator UI",
    value: `Next.js :${flagshipLHN.ports.frontend}`,
    detail: "painel, orderflow, heatmap, sinais e workspace",
  },
  {
    label: "Orquestrador",
    value: `FastAPI :${flagshipLHN.ports.backend}`,
    detail: "rotas, jobs assíncronos, estado e telemetria",
  },
  {
    label: "Gatekeeper (P-04)",
    value: "Risk Engine",
    detail: "drawdown, margem, trava Fat-Finger e Kill-Switch",
  },
  {
    label: "Market Edge",
    value: "Bybit V5",
    detail: "REST + WebSocket · chaves sem saque + heartbeat",
  },
];

const controlLayers = [
  "A IA apenas sugere sinais; o Risk Engine determinístico valida schema, exposição e perda máxima diária antes da execução.",
  "O sistema nasce local: SQLite, workspace versionável, chaves de API sem permissão de saque e auditoria contínua.",
  "Kill-Switch de emergência e cancel-on-disconnect garantem postura fail-safe diante de falhas de rede ou volatilidade extrema.",
];

function ArchitectureGraph() {
  const nodes = [
    { title: "01 · Bybit V5", subtitle: "feed · sem saque", x: 30, y: 38, stroke: "rgba(245,158,11,.45)" },
    { title: "02 · IA Local", subtitle: "causal · Keras/TF", x: 224, y: 38, stroke: "rgba(167,139,250,.45)" },
    { title: "03 · Risk Engine", subtitle: "GATEKEEPER", x: 418, y: 38, stroke: "rgba(244,63,94,.85)", hot: true },
    { title: "Operador UI", subtitle: "Next.js + Mirror", x: 30, y: 230, stroke: "rgba(34,211,238,.45)" },
    { title: "04 · OMS / EMS", subtitle: "idempotente", x: 224, y: 230, stroke: "rgba(16,185,129,.5)" },
    { title: "05 · Workspace", subtitle: "replay & auditoria", x: 418, y: 230, stroke: "rgba(45,212,191,.45)" },
  ];

  return (
    <div className="relative min-h-[350px] overflow-hidden rounded-xl border border-accent/20 bg-ink/85 p-5">
      <div className="absolute inset-0 dossier-grid opacity-45" aria-hidden />
      <svg viewBox="0 0 600 340" className="relative h-full min-h-[300px] w-full" aria-hidden>
        <defs>
          <linearGradient id="lhnRail" x1="0" x2="1">
            <stop offset="0" stopColor="#f59e0b" stopOpacity="0.65" />
            <stop offset="0.5" stopColor="#a78bfa" stopOpacity="0.85" />
            <stop offset="1" stopColor="#f43f5e" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="lhnExec" x1="1" x2="0">
            <stop offset="0" stopColor="#f43f5e" stopOpacity="0.85" />
            <stop offset="0.5" stopColor="#10b981" stopOpacity="0.9" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        {/* Fluxo superior: Ingestão -> IA -> Risk Gatekeeper */}
        <path
          d="M180 76 H224 M374 76 H418"
          fill="none"
          stroke="url(#lhnRail)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Gatekeeper -> OMS -> Workspace */}
        <path
          d="M493 114 V166 C493 190 470 190 300 190 C299 190 299 210 299 230"
          fill="none"
          stroke="url(#lhnExec)"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
        <path
          d="M180 268 H224 M374 268 H418"
          fill="none"
          stroke="rgba(34,211,238,.55)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {nodes.map((node) => (
          <g key={node.title}>
            <rect
              x={node.x}
              y={node.y}
              width="150"
              height="76"
              rx="11"
              fill={node.hot ? "rgba(244,63,94,0.12)" : "rgba(6,10,18,.92)"}
              stroke={node.stroke}
              strokeWidth={node.hot ? "1.8" : "1.2"}
            />
            <text
              x={node.x + 14}
              y={node.y + 32}
              fill={node.hot ? "#fda4af" : "#f8fafc"}
              fontSize="13.5"
              fontFamily="var(--font-bricolage), system-ui, sans-serif"
              fontWeight="700"
            >
              {node.title}
            </text>
            <text
              x={node.x + 14}
              y={node.y + 53}
              fill={node.hot ? "#fecdd3" : "#94a3b8"}
              fontSize="10.5"
              fontFamily="var(--font-jetbrains), monospace"
            >
              {node.subtitle}
            </text>
          </g>
        ))}
      </svg>
      <div className="relative mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
        <span>Protocolo P-04 · 5 camadas</span>
        <span className="text-rose-300">Risk Engine + Kill-Switch</span>
      </div>
    </div>
  );
}

export function FlagshipLHN() {
  return (
    <section id="lhn-v90" className="section-rule relative scroll-mt-24 overflow-hidden">
      <CinematicField variant="section" />

      <div className="relative z-10 px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-10 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-mint/40 bg-mint/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-emerald-300">
                Sistema principal / source-available
              </span>
              <span className="font-mono text-xs text-slate-400">
                {flagshipLHN.license}
              </span>
            </div>
          </Reveal>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-start">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent">
                Dossiê 01 / Trading Quant &amp; IA
              </p>
              <h2 className="mt-4 font-display text-4xl font-extrabold text-white sm:text-6xl">
                {flagshipLHN.title}
              </h2>
              <p className="mt-3 text-xl text-accent">{flagshipLHN.subtitle}</p>
              <p className="mt-6 leading-relaxed text-slate-300">
                {flagshipLHN.tagline}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-slate-400">
                Projetado sob o protocolo <strong className="text-slate-200">P-04</strong>:
                modelos de IA sugerem sinais sem nunca tocar diretamente na
                exchange; toda ordem atravessa o Risk Engine determinístico,
                limites de drawdown e reconciliação contínua no workspace local.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {flagshipLHN.stack.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-white/10 bg-ink/60 px-2.5 py-1.5 font-mono text-[10px] text-slate-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <MagneticLink
                  href={safeExternalUrl(flagshipLHN.url)}
                  external
                  className="glow-ring rounded-full bg-accent px-6 py-3 font-display text-sm font-bold text-ink"
                >
                  Abrir repositório
                </MagneticLink>
                <MagneticLink
                  href={safeExternalUrl(`${flagshipLHN.url}#pré-requisitos-e-instalação`)}
                  external
                  className="rounded-full border border-white/25 bg-ink/40 px-6 py-3 text-sm text-white backdrop-blur-md"
                >
                  Instalação
                </MagneticLink>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <motion.div
                className="dossier-panel overflow-hidden"
                whileHover={{ y: -3 }}
              >
                <div className="border-b border-white/10 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
                        arquitetura em 5 camadas
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-bold text-white">
                        Ingestão, IA local, Risk Gatekeeper, OMS e auditoria.
                      </h3>
                    </div>
                    <span className="hidden shrink-0 whitespace-nowrap rounded-full border border-rose-400/35 bg-rose-500/10 px-3 py-1 font-mono text-[10px] font-semibold text-rose-300 sm:inline-flex">
                      fail-safe
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <ArchitectureGraph />

                  <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {architecture.map((row) => (
                      <div key={row.label} className="rounded-lg border border-white/10 bg-white/[0.025] p-3.5">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                          {row.label}
                        </dt>
                        <dd className="mt-1.5 font-display text-lg font-bold text-white">
                          {row.value}
                        </dd>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                          {row.detail}
                        </p>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {lhnReadmeLayers.map((layer) => (
                      <div
                        key={layer.label}
                        className="rounded-lg border border-white/10 bg-ink/70 p-3.5"
                      >
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                          {layer.label}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                          {layer.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">
                      invariantes de risco
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      {controlLayers.map((note, index) => (
                        <div
                          key={note}
                          className="rounded-lg border border-white/10 bg-white/[0.025] p-3"
                        >
                          <span className="font-mono text-[10px] text-slate-500">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                            {note}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          </div>

          <Reveal delay={0.18}>
            <p className="mt-12 text-center text-xs text-slate-500">
              <a
                href={safeExternalUrl(githubUrl(flagshipLHN.slug))}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                github.com/SrSatriano/{flagshipLHN.slug}
              </a>
              {" · "}PolyForm Noncommercial; os módulos abertos em volta dele são, na maioria, MIT.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
