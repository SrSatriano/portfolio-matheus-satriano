/**
 * Catálogo validado dos repositórios públicos e protocolos de @SrSatriano.
 *
 * `catalog.json` é sincronizado a partir de `SrSatriano/SrSatriano -> data/projects.json`.
 */
import raw from "./catalog.json";
import {
  validateCatalogData,
  type BibleCinemaMeta,
  type Category,
  type CategoryId,
  type CortaLiveMeta,
  type IconName,
  type PipelinePhase,
  type Project,
  type Protocol,
} from "@/lib/catalog-contract";
import { safeExternalUrl } from "@/lib/security";

export type {
  BibleCinemaMeta,
  Category,
  CategoryId,
  CortaLiveMeta,
  IconName,
  PipelinePhase,
  Project,
  Protocol,
};

const catalog = validateCatalogData(raw);

export const owner = catalog.owner;
export const updated = catalog.updated;
export const categories = catalog.categories;
export const projects = catalog.projects;
export const protocols: Protocol[] = catalog.protocols ?? [];
export const pipeline: PipelinePhase[] = catalog.pipeline ?? [];
export const cortaliveMeta = catalog.cortalive;
export const biblecinemaMeta = catalog.biblecinema;

export const categoryById = Object.fromEntries(
  categories.map((c) => [c.id, c])
) as Record<CategoryId, Category>;

export const projectByName = Object.fromEntries(
  projects.map((p) => [p.name, p])
) as Record<string, Project>;

export function repoUrl(name: string) {
  return safeExternalUrl(`https://github.com/${owner}/${encodeURIComponent(name)}`);
}

export function ciUrl(p: Project) {
  return p.ci
    ? safeExternalUrl(`${repoUrl(p.name)}/actions/workflows/${encodeURIComponent(p.ci)}`)
    : undefined;
}

export const LANG_COLORS: Record<string, string> = {
  Python: "#3572A5",
  "C++": "#f34b7d",
  Rust: "#dea584",
  Go: "#00ADD8",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Solidity: "#AA6746",
  Kotlin: "#A97BFF",
  Java: "#b07219",
  Shell: "#89e051",
  HTML: "#e34c26",
};

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export function formatMonth(isoMonth: string) {
  const [y, m] = isoMonth.split("-");
  return `${MONTHS[Number(m) - 1]} ${y}`;
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`;
}

const MILESTONES: Record<string, string> = {
  "2023-06": "Primeiros projetos de IA e finanças",
  "2025-02": "Curso de Python (Senac Rio)",
  "2026-04": "LHN Sovereign V90 público",
  "2026-05": "Módulos open source + portfólio",
  "2026-10": "Site do Satriano Studio",
  "2026-11": "CortaLive Pro, lhnnexus.com e apps",
  "2026-12": "BibleCinemaOS v1.11 e protocolos AppSec",
};

function computeStats() {
  const langMap = new Map<string, number>();
  for (const p of projects) {
    if (p.no_lang) continue;
    langMap.set(p.lang, (langMap.get(p.lang) ?? 0) + 1);
  }
  const languages = Array.from(langMap.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }));

  const byCategory = categories.map((c) => ({
    ...c,
    count: projects.filter((p) => p.cat === c.id).length,
  }));

  const monthMap = new Map<string, Project[]>();
  for (const p of projects) {
    const k = p.created.slice(0, 7);
    monthMap.set(k, [...(monthMap.get(k) ?? []), p]);
  }
  const timeline = Array.from(monthMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, items]) => ({
      month,
      label: formatMonth(month),
      milestone: MILESTONES[month] ?? "",
      items,
    }));

  return {
    total: projects.length,
    categories: categories.length,
    protocolsCount: protocols.length,
    languages,
    languageCount: languages.length,
    withCi: projects.filter((p) => p.ci).length,
    mit: projects.filter((p) => p.license === "MIT").length,
    withSite: projects.filter((p) => p.demo).length,
    newCount: projects.filter((p) => p.new).length,
    byCategory,
    timeline,
  };
}

export const stats = computeStats();
