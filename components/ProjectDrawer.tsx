"use client";

import { Icon } from "@/components/Icon";
import { useLab } from "@/components/LabContext";
import { LANG_COLORS, categoryById, ciUrl, repoUrl } from "@/data/catalog";

export function ProjectDrawer() {
  const { drawer, closeDrawer, lang } = useLab();
  const pt = lang === "pt";

  if (!drawer) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex justify-end bg-black/70 backdrop-blur-sm"
      onClick={closeDrawer}
      role="dialog"
      aria-modal="true"
      aria-label={drawer.data.title}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-white/15 bg-obsidian-50 p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            {drawer.kind === "case-study" ? (
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em]">
                <span style={{ color: drawer.data.accent }} className="font-bold">
                  {drawer.data.code} · {drawer.data.domain}
                </span>
                <span className="inline-flex items-center gap-1 rounded border border-signal-amber/40 bg-signal-amber/10 px-2 py-0.5 font-bold text-amber-300">
                  <Icon name="lock" className="h-3 w-3" />
                  {drawer.data.visibility}
                </span>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em]">
                <span style={{ color: categoryById[drawer.data.cat].color }} className="font-bold">
                  {categoryById[drawer.data.cat].short}
                </span>
                <span className="rounded border border-signal-emerald/40 bg-signal-emerald/10 px-2 py-0.5 font-bold text-emerald-300">
                  OPEN SOURCE · {drawer.data.license ?? "MIT"}
                </span>
              </div>
            )}
            <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
              {drawer.data.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label={pt ? "Fechar painel técnico" : "Close technical drawer"}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-obsidian text-slate-300 transition hover:border-white/40 hover:text-white"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>

        {drawer.kind === "case-study" ? (
          <div className="mt-6 space-y-6">
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {pt ? drawer.data.summary : drawer.data.summaryEn}
            </p>

            <div className="rounded-xl border border-signal-amber/30 bg-signal-amber/[0.06] p-4 font-mono text-xs leading-relaxed text-amber-200">
              {pt
                ? "Escopo arquitetural público: o código-fonte completo e configurações de runtime permanecem em repositório privado."
                : "Public architecture scope: full source code and runtime configurations remain in a private repository."}
            </div>

            <div className="rounded-xl border border-white/10 bg-obsidian/85 p-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500">
                {pt ? "01 · Desafio & Restrições" : "01 · Engineering Challenge"}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                {pt ? drawer.data.challenge : drawer.data.challengeEn}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-obsidian/85 p-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-signal-ice">
                {pt ? "02 · Arquitetura & Topologia" : "02 · Architecture & Topology"}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                {pt ? drawer.data.architecture : drawer.data.architectureEn}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {drawer.data.diagramNodes.map((n, i) => (
                  <span
                    key={n}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                  >
                    <span className="text-slate-500">0{i + 1}</span>
                    <span>{n}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-signal-emerald/25 bg-signal-emerald/[0.05] p-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-signal-emerald">
                {pt ? "03 · Dificuldades Resolvidas & Hardening" : "03 · Hardening & Security Controls"}
              </p>
              <ul className="mt-3 space-y-2.5">
                {(pt ? drawer.data.hardening : drawer.data.hardeningEn).map((h) => (
                  <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-slate-200">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-signal-emerald" strokeWidth={2.4} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                Stack
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {drawer.data.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-200"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            <p className="font-mono text-xs text-slate-500">SrSatriano/{drawer.data.name}</p>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {drawer.data.summary}
            </p>

            <div className="rounded-xl border border-white/10 bg-obsidian/85 p-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-signal-emerald">
                {pt ? "Destaques Técnicos & Verificação" : "Technical Highlights & Verification"}
              </p>
              <ul className="mt-3.5 space-y-2.5">
                {drawer.data.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-slate-200">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-signal-emerald" strokeWidth={2.4} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                Stack &amp; Linguagem
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-xs font-semibold text-white">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: LANG_COLORS[drawer.data.lang] ?? "#94a3b8" }}
                  />
                  {drawer.data.lang}
                </span>
                {drawer.data.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-white/10 pt-5">
              <a
                href={repoUrl(drawer.data.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-signal-emerald px-5 py-2.5 font-display text-sm font-bold text-obsidian transition hover:bg-emerald-400"
              >
                <Icon name="github" className="h-4 w-4" />
                {pt ? "Abrir Repositório" : "Open Repository"}
              </a>
              <a
                href={`${repoUrl(drawer.data.name)}#readme`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-obsidian px-4 py-2.5 font-mono text-xs text-slate-200 transition hover:border-white/35"
              >
                <Icon name="book" className="h-4 w-4" />
                README
              </a>
              {ciUrl(drawer.data) && (
                <a
                  href={ciUrl(drawer.data)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-signal-emerald/45 bg-signal-emerald/10 px-4 py-2.5 font-mono text-xs text-emerald-300 transition hover:bg-signal-emerald/20"
                >
                  CI Actions ↗
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
