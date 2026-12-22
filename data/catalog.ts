import raw from "./catalog.json";
import {
  validateCatalogData,
  type CaseStudy,
  type Category,
  type CategoryId,
  type IconName,
  type PipelinePhase,
  type Project,
  type Protocol,
  type ReadingItem,
} from "@/lib/catalog-contract";
import { safeExternalUrl } from "@/lib/security";

export type {
  CaseStudy,
  Category,
  CategoryId,
  IconName,
  PipelinePhase,
  Project,
  Protocol,
  ReadingItem,
};

const catalog = validateCatalogData(raw);

export const owner = catalog.owner;
export const updated = catalog.updated;
export const categories = catalog.categories;
export const projects = catalog.projects;
export const protocols = catalog.protocols;
export const pipeline = catalog.pipeline;
export const caseStudies = catalog.case_studies ?? [];
export const readings = catalog.readings ?? [];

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
};

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`;
}

function computeStats() {
  const langMap = new Map<string, number>();
  for (const p of projects) {
    langMap.set(p.lang, (langMap.get(p.lang) ?? 0) + 1);
  }
  const languages = Array.from(langMap.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }));

  return {
    total: projects.length,
    caseStudiesCount: caseStudies.length,
    categories: categories.length,
    protocolsCount: protocols.length,
    withCi: projects.filter((p) => Boolean(p.ci)).length,
    mit: projects.filter((p) => p.license === "MIT").length,
    languages,
    languageCount: languages.length,
  };
}

export const stats = computeStats();
