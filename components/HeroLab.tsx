"use client";

import { ConstellationBg } from "@/components/ConstellationBg";
import { Icon } from "@/components/Icon";
import { useLab } from "@/components/LabContext";
import { MatchingEngineCanvas } from "@/components/MatchingEngineCanvas";
import { stats } from "@/data/catalog";
import { profile } from "@/data/projects";
import { safeExternalUrl } from "@/lib/security";

export function HeroLab() {
  const { setPaletteOpen, lang } = useLab();
  const pt = lang === "pt";

  const telemetry = [
    { label: pt ? "módulos MIT" : "MIT modules", value: String(stats.total) },
    { label: pt ? "dossiês privados" : "private scopes", value: String(stats.caseStudiesCount) },
    { label: pt ? "pipelines CI" : "CI pipelines", value: `${stats.withCi}/${stats.total}` },
    { label: pt ? "protocolos" : "protocols", value: String(stats.protocolsCount) },
  ];

  return (
    <section id="lab" className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
      <ConstellationBg />

      {/* Iluminação atmosférica cirúrgica */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-[480px] w-[620px] rounded-full bg-signal-emerald/[0.08] blur-[140px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 right-10 h-[360px] w-[420px] rounded-full bg-signal-ice/[0.07] blur-[120px]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-center">
          {/* Coluna Editorial Esquerda */}
          <div>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-obsidian-100/90 py-1.5 pl-2.5 pr-4 font-mono text-[11px] text-slate-300">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-signal-emerald/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-signal-emerald" />
                Zero Trust
              </span>
              <span className="text-slate-300">Systems · Low-Latency · Local AI · AppSec</span>
            </div>

            <h1 className="mt-7 font-display text-5xl font-extrabold leading-[0.94] tracking-[-0.04em] text-white sm:text-7xl xl:text-[5.25rem]">
              Matheus R.
              <br />
              <span className="text-gradient-precision">Satriano</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              {pt ? (
                <>
                  Engenharia de software orientada a{" "}
                  <strong className="font-semibold text-white">
                    contratos formais, baixa latência e cibersegurança por design
                  </strong>
                  . Sistemas construídos em C++20, Rust, Python e TypeScript sob TDD
                  hostil — rodando local sempre que o dado não precisa sair da máquina.
                </>
              ) : (
                <>
                  Software engineering driven by{" "}
                  <strong className="font-semibold text-white">
                    formal contracts, low latency, and security by design
                  </strong>
                  . Systems built in C++20, Rust, Python, and TypeScript under hostile
                  TDD — local-first whenever data does not need to leave the machine.
                </>
              )}
            </p>

            {/* Ações principais + atalho Command Palette */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#estudos"
                className="inline-flex items-center gap-2 rounded-xl bg-signal-emerald px-5 py-3 font-display text-sm font-bold text-obsidian shadow-[0_0_32px_-8px_rgba(16,185,129,0.65)] transition hover:bg-emerald-400"
              >
                <Icon name="layers" className="h-4 w-4" />
                {pt ? "Estudos & Arquiteturas" : "Case Studies & Scopes"}
              </a>
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-obsidian-100/85 px-4 py-3 font-mono text-xs text-slate-200 transition hover:border-signal-emerald/60 hover:text-white"
              >
                <Icon name="terminal" className="h-4 w-4 text-signal-emerald" />
                <span>Command Palette</span>
                <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 text-[10px] text-slate-400">
                  Ctrl K
                </kbd>
              </button>
              <a
                href={safeExternalUrl(profile.github)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-transparent px-4 py-3 font-mono text-xs text-slate-300 transition hover:border-white/35 hover:text-white"
              >
                <Icon name="github" className="h-4 w-4" />
                GitHub
              </a>
            </div>

            {/* Telemetria real do catálogo técnico */}
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/12 pt-8 sm:grid-cols-4">
              {telemetry.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                    {stat.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-3xl font-extrabold tabular-nums text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Coluna Direita: Laboratório Interativo ao Vivo */}
          <div className="min-w-0">
            <MatchingEngineCanvas />
            <p className="mt-3 flex items-center justify-between gap-4 px-1 font-mono text-[10px] text-slate-500">
              <span>
                {pt
                  ? "Simulação interativa: teste rajada, ordem tóxica (NaN/negativo) e Kill-Switch."
                  : "Interactive simulation: trigger burst, toxic order (NaN/negative), and Kill-Switch."}
              </span>
              <span className="hidden shrink-0 whitespace-nowrap text-slate-400 sm:inline">C++20 / Rust / P-04</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
