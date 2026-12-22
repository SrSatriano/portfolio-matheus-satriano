"use client";

import { Icon } from "@/components/Icon";
import { useLab } from "@/components/LabContext";
import { SpotlightCard } from "@/components/SpotlightCard";
import { LANG_COLORS, pipeline, projectByName, protocols, repoUrl } from "@/data/catalog";
import { useMemo, useState } from "react";

type InspectorTab = "invariants" | "contract" | "abuse";

const INSPECTOR_TABS: Array<{ id: InspectorTab; pt: string; en: string; icon: string }> = [
  { id: "invariants", pt: "01 · Invariantes", en: "01 · Invariants", icon: "shield" },
  { id: "contract", pt: "02 · Contrato & Código", en: "02 · Contract & Code", icon: "terminal" },
  { id: "abuse", pt: "03 · Testes Hostis (TDD)", en: "03 · Hostile Tests (TDD)", icon: "lock" },
];

export function ProtocolWorkbench() {
  const { activeProtocolId, setActiveProtocolId, lang } = useLab();
  const pt = lang === "pt";
  const [subTab, setSubTab] = useState<InspectorTab>("invariants");
  const [activePhase, setActivePhase] = useState(0);
  const [copied, setCopied] = useState(false);

  const active = useMemo(
    () => protocols.find((p) => p.id === activeProtocolId) ?? protocols[0],
    [activeProtocolId]
  );

  if (!active) return null;

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(active.snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard indisponível em contextos sem permissão
    }
  };

  return (
    <section id="protocolos" className="relative scroll-mt-20 py-24">
      <div className="hairline-divider mx-auto mb-24 h-px max-w-7xl" aria-hidden />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-signal-emerald">
              {pt ? "02 // Security & Governance Workbench" : "02 // Security & Governance Workbench"}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
              {pt
                ? "7 protocolos de engenharia e cibersegurança."
                : "7 engineering & cybersecurity protocols."}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
            {pt
              ? "Anti-Vibe Coding na prática: selecione um domínio para inspecionar os invariantes de segurança, o contrato em código e os cenários de abuso exigidos antes da implementação."
              : "Anti-Vibe Coding in practice: select any domain to inspect security invariants, formal code contracts, and hostile TDD abuse cases required before implementation."}
          </p>
        </div>

        {/* Barra de seleção dos 7 protocolos */}
        <div
          role="tablist"
          aria-label="Protocolos de engenharia por domínio"
          className="mt-10 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]"
        >
          {protocols.map((proto) => {
            const selected = proto.id === active.id;
            return (
              <button
                key={proto.id}
                type="button"
                role="tab"
                id={`proto-tab-${proto.id}`}
                aria-selected={selected}
                aria-controls={`proto-panel-${proto.id}`}
                onClick={() => {
                  setActiveProtocolId(proto.id);
                  setCopied(false);
                }}
                style={{
                  borderColor: selected ? `${proto.color}99` : undefined,
                  backgroundColor: selected ? `${proto.color}18` : undefined,
                }}
                className={`flex shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition ${
                  selected
                    ? "text-white"
                    : "border-white/10 bg-obsidian-100/60 text-slate-400 hover:border-white/20 hover:text-white"
                }`}
              >
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-lg"
                  style={{ color: proto.color, backgroundColor: `${proto.color}1f` }}
                >
                  <Icon name={proto.icon} className="h-3.5 w-3.5" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] font-bold" style={{ color: proto.color }}>
                    {proto.code}
                  </span>
                  <span className="block font-display text-xs font-semibold">{proto.short}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Workbench principal estilo IDE */}
        <SpotlightCard className="mt-4 overflow-hidden" spotColor={`${active.color}1f`}>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-obsidian-100/80 px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold"
                style={{
                  color: active.color,
                  borderColor: `${active.color}66`,
                  backgroundColor: `${active.color}18`,
                }}
              >
                {active.code}
              </span>
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                {active.title}
              </h3>
              <span className="hidden rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300 md:inline">
                {active.standard}
              </span>
            </div>

            <div className="flex flex-wrap gap-1 rounded-xl border border-white/10 bg-obsidian p-1">
              {INSPECTOR_TABS.map((t) => {
                const on = subTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSubTab(t.id)}
                    aria-pressed={on}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] transition ${
                      on
                        ? "bg-white/10 font-semibold text-white"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <Icon name={t.icon} className="h-3.5 w-3.5" />
                    <span>{pt ? t.pt : t.en}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            id={`proto-panel-${active.id}`}
            aria-labelledby={`proto-tab-${active.id}`}
            className="grid lg:grid-cols-[minmax(0,1fr)_340px]"
          >
            <div className="p-6 sm:p-8">
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {active.summary}
              </p>

              <div className="mt-6">
                {subTab === "invariants" && (
                  <ul className="space-y-3">
                    {active.invariants.map((inv, idx) => (
                      <li
                        key={inv}
                        className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-obsidian/80 p-4"
                      >
                        <span
                          className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold"
                          style={{ color: active.color, backgroundColor: `${active.color}1a` }}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-sm leading-relaxed text-slate-200">{inv}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {subTab === "contract" && (
                  <div className="console-island overflow-hidden rounded-xl border border-white/10 bg-[#05070b]">
                    <div className="flex items-center justify-between border-b border-white/10 bg-obsidian-100/70 px-4 py-2.5">
                      <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: active.color }}
                          aria-hidden
                        />
                        <span>{active.snippetTitle}</span>
                        <span className="text-slate-500">({active.snippetLang})</span>
                      </div>
                      <button
                        type="button"
                        onClick={copySnippet}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-300 transition hover:border-signal-emerald/50 hover:text-white"
                      >
                        {copied ? (pt ? "Copiado ✓" : "Copied ✓") : pt ? "Copiar contrato" : "Copy contract"}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-slate-200">
                      <code>
                        {active.snippet.split("\n").map((line, i) => (
                          <div key={`${active.id}-l-${i}`} className="flex gap-4">
                            <span className="w-5 shrink-0 select-none text-right text-slate-600">
                              {i + 1}
                            </span>
                            <span className="whitespace-pre">{line}</span>
                          </div>
                        ))}
                      </code>
                    </pre>
                  </div>
                )}

                {subTab === "abuse" && (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-signal-rose/30 bg-signal-rose/[0.06] px-4 py-3 font-mono text-xs text-rose-200">
                      {pt ? "Vetores de ataque simulados (Red Phase): " : "Simulated attack vectors (Red Phase): "}
                      <strong className="text-white">{active.abuseVector}</strong>
                    </div>
                    {active.tests.map((testCase, idx) => (
                      <div
                        key={testCase}
                        className="flex items-start gap-3.5 rounded-xl border border-signal-amber/25 bg-signal-amber/[0.04] p-4"
                      >
                        <span className="mt-0.5 rounded bg-signal-amber/15 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                          ABUSE-0{idx + 1}
                        </span>
                        <p className="text-sm leading-relaxed text-slate-200">{testCase}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <aside className="flex flex-col justify-between border-t border-white/10 bg-obsidian-50/60 p-6 lg:border-l lg:border-t-0">
              <div className="space-y-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate-500">
                    {pt ? "Ameaça Mitigada" : "Mitigated Threat"}
                  </p>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-amber-200">
                    {active.abuseVector}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate-500">
                    {pt ? "Padrão & Compliance" : "Standard & Compliance"}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">{active.standard}</p>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate-500">
                    {pt ? "Código relacionado" : "Related Modules"}
                  </p>
                  {active.repos.length > 0 ? (
                    <ul className="mt-3 space-y-2">
                      {active.repos.map((slug) => {
                        const repo = projectByName[slug];
                        if (!repo) return null;
                        return (
                          <li key={slug}>
                            <a
                              href={repoUrl(slug)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-obsidian/80 px-3 py-2 text-xs text-slate-200 transition hover:border-signal-emerald/55 hover:text-white"
                            >
                              <span className="flex items-center gap-2 truncate">
                                <span
                                  className="h-2 w-2 shrink-0 rounded-full"
                                  style={{ backgroundColor: LANG_COLORS[repo.lang] ?? "#94a3b8" }}
                                />
                                <span className="truncate font-medium">{repo.title}</span>
                              </span>
                              <Icon name="arrow" className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p className="mt-2 text-xs text-slate-400">
                      Aplicado em arquiteturas privadas sob OWASP MASVS (Keystore, biometria criptográfica e Deep Links validados).
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                Contrato → Red → Green → Hardening → memorias/
              </div>
            </aside>
          </div>
        </SpotlightCard>

        {/* Trilha interativa do Pipeline Governado de 5 Fases */}
        <div className="mt-6 grid gap-3 md:grid-cols-5">
          {pipeline.map((step, idx) => {
            const on = activePhase === idx;
            return (
              <button
                key={step.phase}
                type="button"
                onClick={() => setActivePhase(idx)}
                aria-pressed={on}
                className={`rounded-xl border p-4 text-left transition ${
                  on
                    ? "border-signal-emerald/60 bg-signal-emerald/10"
                    : "border-white/10 bg-obsidian-50/70 hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      on ? "text-emerald-300" : "text-slate-500"
                    }`}
                  >
                    FASE {step.phase}
                  </span>
                  {on && <span className="h-1.5 w-1.5 rounded-full bg-signal-emerald" aria-hidden />}
                </div>
                <p className="mt-2 font-display text-sm font-bold text-white">{step.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{step.detail}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
