"use client";

import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/cinematic/Reveal";
import { categories, projects, stats, type CategoryId } from "@/data/catalog";
import {
  MAX_SEARCH_LENGTH,
  filterAndSortProjects,
  type ProjectSort,
  type ProjectToggle,
} from "@/lib/catalog-contract";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { ProjectCard } from "./ProjectCard";

const TOGGLES: Array<{ key: ProjectToggle; label: string }> = [
  { key: "new", label: "Novos" },
  { key: "featured", label: "Destaques" },
  { key: "ci", label: "Com CI" },
  { key: "site", label: "Site ou download" },
];

const SORTS: Array<{ key: ProjectSort; label: string }> = [
  { key: "relevance", label: "Relevância" },
  { key: "newest", label: "Mais recentes" },
  { key: "alpha", label: "A–Z" },
];

export function ProjectExplorer() {
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [toggles, setToggles] = useState<Set<ProjectToggle>>(new Set());
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<ProjectSort>("relevance");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === "Escape" && document.activeElement === searchRef.current) {
        setQuery("");
        searchRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(
    () =>
      filterAndSortProjects(projects, categories, {
        category: cat,
        toggles,
        query,
        sort,
      }),
    [cat, toggles, query, sort]
  );

  const counts = useMemo(() => {
    const m = new Map<string, number>([["all", projects.length]]);
    for (const c of categories) {
      m.set(c.id, projects.filter((p) => p.cat === c.id).length);
    }
    return m;
  }, []);

  const flip = (t: ProjectToggle) =>
    setToggles((prev) => {
      const next = new Set(prev);
      if (next.has(t)) next.delete(t);
      else next.add(t);
      return next;
    });

  const clear = () => {
    setCat("all");
    setToggles(new Set());
    setQuery("");
    setSort("relevance");
  };

  const dirty = cat !== "all" || toggles.size > 0 || query !== "" || sort !== "relevance";
  const activeCat = categories.find((c) => c.id === cat);

  return (
    <section id="projetos" className="scroll-mt-24 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-accent">
            Catálogo Validado
          </p>
          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
              Todos os <span className="text-gradient">{stats.total} projetos</span> públicos
            </h2>
            <p className="max-w-md text-slate-400">
              Cada card abre o repositório validado. Todos têm README em
              português; os com selo{" "}
              <span className="font-semibold text-emerald-300">CI</span> rodam
              testes a cada push.
            </p>
          </div>
        </Reveal>

        <div className="sticky top-[68px] z-30 -mx-6 mt-10 border-y border-white/10 bg-ink/95 px-6 py-4 backdrop-blur-xl">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Buscar projetos</span>
              <Icon
                name="search"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              />
              <input
                ref={searchRef}
                type="search"
                maxLength={MAX_SEARCH_LENGTH}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por nome, linguagem ou tecnologia (ex.: Rust, DPAPI, MCP, B3)"
                className="w-full rounded-full border border-white/10 bg-white/[0.04] py-2.5 pl-10 pr-12 text-sm text-white placeholder:text-slate-500 focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
              <kbd className="pointer-events-none absolute right-3.5 top-1/2 hidden -translate-y-1/2 rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline">
                /
              </kbd>
            </label>

            <div className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
              {TOGGLES.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => flip(t.key)}
                  aria-pressed={toggles.has(t.key)}
                  className={`shrink-0 rounded-full border px-3.5 py-2 font-mono text-[11px] transition ${
                    toggles.has(t.key)
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}

              <label className="ml-auto flex shrink-0 items-center gap-2 font-mono text-[11px] text-slate-500 lg:ml-1">
                <span className="sr-only">Ordenar projetos</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as ProjectSort)}
                  className="rounded-full border border-white/10 bg-ink-50 px-3 py-2 font-mono text-[11px] text-slate-300 focus:border-accent/60"
                >
                  {SORTS.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            <button
              type="button"
              onClick={() => setCat("all")}
              aria-pressed={cat === "all"}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                cat === "all"
                  ? "bg-white font-semibold text-ink"
                  : "border border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              Todas <span className="opacity-60">{counts.get("all")}</span>
            </button>
            {categories.map((c) => {
              const on = cat === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCat(on ? "all" : c.id)}
                  aria-pressed={on}
                  style={{
                    borderColor: on ? c.color : undefined,
                    backgroundColor: on ? `${c.color}22` : undefined,
                    color: on ? c.color : undefined,
                  }}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 px-3.5 py-1.5 font-mono text-xs text-slate-400 transition hover:text-white"
                >
                  <Icon name={c.icon} className="h-3.5 w-3.5" />
                  {c.short}
                  <span className="opacity-60">{counts.get(c.id)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-400">
            {activeCat ? <span className="text-white">{activeCat.intro}</span> : null}
          </p>
          <p className="font-mono text-xs text-slate-500" aria-live="polite">
            {filtered.length} de {projects.length}
            {dirty && (
              <button
                type="button"
                onClick={clear}
                className="ml-3 inline-flex items-center gap-1 text-accent hover:underline"
              >
                <Icon name="close" className="h-3 w-3" /> limpar filtros
              </button>
            )}
          </p>
        </div>

        <motion.div layout className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-6 rounded-xl border border-dashed border-white/15 p-10 text-center">
            <p className="text-slate-300">Nenhum projeto encontrado com esses filtros.</p>
            <button
              type="button"
              onClick={clear}
              className="mt-3 font-mono text-xs text-accent hover:underline"
            >
              limpar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
