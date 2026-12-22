/**
 * Contratos tipados, validação estrutural e motor de busca/filtro
 * para o catálogo técnico (12 módulos MIT + 7 protocolos AppSec + 4 case studies privados).
 */
import { isSafeExternalUrl } from "./security";

export type CategoryId = "quant" | "ai" | "systems" | "fintech";

export type IconName =
  | "chart"
  | "chip"
  | "server"
  | "shield"
  | "lock"
  | "layers"
  | "bank"
  | "phone"
  | "gamepad"
  | "terminal";

export type Category = {
  id: CategoryId;
  title: string;
  short: string;
  color: string;
  color_light: string;
  icon: IconName;
  intro: string;
};

export type Project = {
  name: string;
  cat: CategoryId;
  lang: string;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  created: string;
  metric?: string;
  featured?: boolean;
  ci?: string;
  license?: string;
  demo?: string;
  download?: string;
};

export type Protocol = {
  id: string;
  code: string;
  title: string;
  short: string;
  standard: string;
  color: string;
  color_light: string;
  icon: IconName;
  summary: string;
  invariants: string[];
  tests: string[];
  snippetLang: string;
  snippetTitle: string;
  snippet: string;
  abuseVector: string;
  repos: string[];
};

export type PipelinePhase = {
  phase: string;
  title: string;
  detail: string;
};

export type CaseStudy = {
  id: string;
  fig: string;
  code: string;
  domain: string;
  title: string;
  visibility: string;
  accent: string;
  summary: string;
  summaryEn: string;
  challenge: string;
  challengeEn: string;
  architecture: string;
  architectureEn: string;
  hardening: string[];
  hardeningEn: string[];
  metrics: string[];
  stack: string[];
  diagramNodes: string[];
};

export type ReadingItem = {
  title: string;
  author: string;
  tag: string;
  note: string;
  noteEn: string;
};

export type Catalog = {
  owner: string;
  updated: string;
  categories: Category[];
  projects: Project[];
  protocols: Protocol[];
  pipeline: PipelinePhase[];
  case_studies: CaseStudy[];
  readings: ReadingItem[];
};

export type ProjectSort = "relevance" | "alpha";

export const MAX_SEARCH_LENGTH = 120;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function normalizeText(value: string): string {
  if (!value) return "";
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function normalizeSearchText(value: string): string {
  if (!value) return "";
  return normalizeText(value.slice(0, MAX_SEARCH_LENGTH));
}

export function validateCatalogData(input: unknown): Catalog {
  if (!input || typeof input !== "object") {
    throw new Error("Catálogo inválido: objeto esperado.");
  }
  const data = input as Partial<Catalog>;
  if (!data.owner || typeof data.owner !== "string") {
    throw new Error("Catálogo inválido: owner ausente.");
  }
  if (!data.updated || !ISO_DATE_RE.test(data.updated)) {
    throw new Error("Catálogo inválido: data updated fora do padrão ISO.");
  }
  if (!Array.isArray(data.categories) || data.categories.length === 0) {
    throw new Error("Catálogo inválido: categories vazio.");
  }
  if (!Array.isArray(data.projects) || data.projects.length === 0) {
    throw new Error("Catálogo inválido: projects vazio.");
  }

  const categoryIds = new Set(data.categories.map((c) => c.id));
  const seenNames = new Set<string>();

  for (const project of data.projects) {
    if (!project.name || seenNames.has(project.name)) {
      throw new Error(`Projeto duplicado ou sem nome: ${project.name}`);
    }
    seenNames.add(project.name);

    if (!categoryIds.has(project.cat)) {
      throw new Error(`Categoria desconhecida em ${project.name}: ${project.cat}`);
    }
    if (!ISO_DATE_RE.test(project.created)) {
      throw new Error(`Data inválida em ${project.name}: ${project.created}`);
    }
    if (project.demo && !isSafeExternalUrl(project.demo)) {
      throw new Error(`URL demo insegura em ${project.name}`);
    }
    if (project.download && !isSafeExternalUrl(project.download)) {
      throw new Error(`URL download insegura em ${project.name}`);
    }
  }

  for (const protocol of data.protocols ?? []) {
    for (const repo of protocol.repos) {
      if (!seenNames.has(repo)) {
        throw new Error(`Protocolo ${protocol.id} referencia repo inexistente: ${repo}`);
      }
    }
  }

  return data as Catalog;
}

export function filterAndSortProjects(
  projects: readonly Project[],
  categories: readonly Category[],
  options: {
    category: CategoryId | "all";
    onlyCi?: boolean;
    query: string;
    sort?: ProjectSort;
  }
): Project[] {
  const catOrder = new Map(categories.map((c, idx) => [c.id, idx]));
  const normalizedQuery = normalizeSearchText(options.query);
  const terms = normalizedQuery ? normalizedQuery.split(/\s+/).filter(Boolean) : [];

  const filtered = projects.filter((project) => {
    if (options.category !== "all" && project.cat !== options.category) return false;
    if (options.onlyCi && !project.ci) return false;

    if (terms.length === 0) return true;
    const haystack = normalizeText(
      [
        project.title,
        project.name,
        project.summary,
        project.lang,
        project.metric ?? "",
        ...project.stack,
        ...project.highlights,
      ].join(" ")
    );
    return terms.every((term) => haystack.includes(term));
  });

  const mode = options.sort ?? "relevance";
  const rank = (p: Project) =>
    (p.featured ? 0 : p.ci ? 1 : 2) * 10 + (catOrder.get(p.cat) ?? 0);

  return [...filtered].sort((a, b) => {
    if (mode === "alpha") {
      return a.title.localeCompare(b.title, "pt-BR");
    }
    return rank(a) - rank(b) || a.title.localeCompare(b.title, "pt-BR");
  });
}
