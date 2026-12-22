"use client";

import { Icon } from "@/components/Icon";
import { useLab } from "@/components/LabContext";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  LANG_COLORS,
  categories,
  categoryById,
  ciUrl,
  projects,
  repoUrl,
  stats,
  type CategoryId,
} from "@/data/catalog";
import {
  MAX_SEARCH_LENGTH,
  filterAndSortProjects,
  type ProjectSort,
} from "@/lib/catalog-contract";
import { useMemo, useState } from "react";

export function ModuleRegistry() {
  const { lang, openDrawer } = useLab();
  const pt = lang === "pt";
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [onlyCi, setOnlyCi] = useState(false);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<ProjectSort>("relevance");

  const filtered = useMemo(
    () =>
      filterAndSortProjects(projects, categories, {
        category,
        onlyCi,
        query,
        sort,
      }),
    [category, onlyCi, query, sort]
  );

  const dirty = category !== "all" || onlyCi || query !== "" || sort !== "relevance";

  const clear = () => {
    setCategory("all");
    setOnlyCi(false);
    setQuery("");
    setSort("relevance");
  };

  return (
    <section id="modulos" className="relative scroll-mt-20 py-24">
      <div className="hairline-divider mx-auto mb-24 h-px max-w-7xl" aria-hidden />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-signal-emerald">
              04 // Open-Source System Registry
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
              {pt
                ? `${stats.total} módulos técnicos curados.`
                : `${stats.total} curated technical modules.`}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
            {pt ? (
              <>
                Apenas engenharia aberta sob licença <strong className="text-white">MIT</strong>,
                documentação técnica e{" "}
                <strong className="text-emerald-300">{stats.withCi} pipelines CI</strong>{" "}
                rodando testes e benchmarks no GitHub Actions.
              </>
            ) : (
              <>
                Pure open-source engineering under <strong className="text-white">MIT</strong>{" "}
                license, reproducible documentation, and{" "}
                <strong className="text-emerald-300">{stats.withCi} CI pipelines</strong>{" "}
                running tests and benchmarks on GitHub Actions.
              </>
            )}
          </p>
        </div>

        {/* Barra de controle minimalista */}
        <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-white/10 bg-obsidian-50/85 p-3.5 backdrop-blur-xl lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">
              {pt ? "Filtrar módulos técnicos" : "Filter technical modules"}
            </span>
            <Icon
              name="search"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            />
            <input
              type="search"
              maxLength={MAX_SEARCH_LENGTH}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                pt
                  ? "Filtrar por tecnologia ou domínio (ex.: C++20, AVX-512, Rust, eBPF, Ollama, B3)"
                  : "Filter by tech or domain (e.g., C++20, AVX-512, Rust, eBPF, Ollama, B3)"
              }
              className="w-full rounded-xl border border-white/10 bg-obsidian py-2.5 pl-10 pr-4 font-mono text-xs text-white placeholder:text-slate-500 focus:border-signal-emerald/60 focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              aria-pressed={category === "all"}
              className={`rounded-xl px-3 py-2 font-mono text-[11px] transition ${
                category === "all"
                  ? "bg-signal-emerald font-bold text-obsidian"
                  : "border border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              {pt ? `Todos (${projects.length})` : `All (${projects.length})`}
            </button>

            {categories.map((c) => {
              const on = category === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(on ? "all" : c.id)}
                  aria-pressed={on}
                  style={{
                    borderColor: on ? `${c.color}88` : undefined,
                    backgroundColor: on ? `${c.color}1a` : undefined,
                    color: on ? c.color : undefined,
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 font-mono text-[11px] text-slate-400 transition hover:text-white"
                >
                  <Icon name={c.icon} className="h-3.5 w-3.5" />
                  <span>{c.short}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setOnlyCi((v) => !v)}
              aria-pressed={onlyCi}
              className={`rounded-xl border px-3 py-2 font-mono text-[11px] transition ${
                onlyCi
                  ? "border-signal-emerald/60 bg-signal-emerald/15 text-emerald-300"
                  : "border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              {pt ? "CI verde" : "CI Active"}
            </button>

            <label className="sr-only" htmlFor="module-sort">
              {pt ? "Ordenar módulos" : "Sort modules"}
            </label>
            <select
              id="module-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as ProjectSort)}
              className="rounded-xl border border-white/10 bg-obsidian px-3 py-2 font-mono text-[11px] text-slate-300"
            >
              <option value="relevance">{pt ? "Relevância" : "Relevance"}</option>
              <option value="alpha">A–Z</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between px-1 font-mono text-xs text-slate-500" aria-live="polite">
          <span>
            {pt
              ? `Exibindo ${filtered.length} de ${projects.length} módulos MIT`
              : `Showing ${filtered.length} of ${projects.length} MIT modules`}
          </span>
          {dirty && (
            <button type="button" onClick={clear} className="text-signal-emerald hover:underline">
              {pt ? "limpar filtros" : "clear filters"}
            </button>
          )}
        </div>

        {/* Grade de módulos com Spotlight */}
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => {
            const cat = categoryById[p.cat];
            const url = repoUrl(p.name);
            const ci = ciUrl(p);
            return (
              <SpotlightCard
                key={p.name}
                as="article"
                spotColor={`${cat.color}1e`}
                className="group flex h-full flex-col overflow-hidden p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded-lg border"
                      style={{
                        color: cat.color,
                        borderColor: `${cat.color}44`,
                        backgroundColor: `${cat.color}16`,
                      }}
                    >
                      <Icon name={cat.icon} className="h-3.5 w-3.5" />
                    </span>
                    <span
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]"
                      style={{ color: cat.color }}
                    >
                      {cat.short}
                    </span>
                  </div>
                  {p.metric && (
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                      {p.metric}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white transition group-hover:text-emerald-300">
                  <button
                    type="button"
                    onClick={() => openDrawer({ kind: "module", data: p })}
                    className="text-left"
                  >
                    {p.title}
                  </button>
                </h3>
                <p className="mt-0.5 truncate font-mono text-[11px] text-slate-500">
                  SrSatriano/{p.name}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">{p.summary}</p>

                <ul className="mt-4 space-y-1.5">
                  {p.highlights.slice(0, 2).map((h) => (
                    <li key={h} className="flex gap-2 text-xs leading-relaxed text-slate-400">
                      <Icon
                        name="check"
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-signal-emerald"
                        strokeWidth={2.4}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: LANG_COLORS[p.lang] ?? "#94a3b8" }}
                      />
                      {p.lang}
                    </span>
                    {p.stack
                      .filter((s) => s !== p.lang)
                      .slice(0, 3)
                      .map((s) => (
                        <span
                          key={s}
                          className="rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-slate-400"
                        >
                          {s}
                        </span>
                      ))}
                  </div>

                  <div className="mt-4 flex items-center gap-3.5 border-t border-white/10 pt-3 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => openDrawer({ kind: "module", data: p })}
                      className="inline-flex items-center gap-1.5 font-semibold text-emerald-300 transition hover:text-white"
                    >
                      <Icon name="eye" className="h-3.5 w-3.5" />
                      {pt ? "Inspecionar" : "Inspect"}
                    </button>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-white"
                    >
                      <Icon name="github" className="h-3.5 w-3.5" />
                      {pt ? "Código" : "Code"}
                    </a>
                    {ci ? (
                      <a
                        href={ci}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-signal-emerald/40 bg-signal-emerald/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300 transition hover:bg-signal-emerald/20"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-signal-emerald" aria-hidden />
                        CI ↗
                      </a>
                    ) : (
                      <span className="ml-auto text-[10px] uppercase tracking-wider text-slate-500">
                        MIT
                      </span>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-6 rounded-2xl border border-dashed border-white/15 p-10 text-center">
            <p className="font-mono text-sm text-slate-300">
              {pt
                ? "Nenhum módulo encontrado com esses filtros."
                : "No modules match the active filters."}
            </p>
            <button
              type="button"
              onClick={clear}
              className="mt-3 font-mono text-xs text-signal-emerald hover:underline"
            >
              {pt ? "limpar filtros" : "clear filters"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
