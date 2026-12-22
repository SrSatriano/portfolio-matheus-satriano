/**
 * Contratos tipados, validação estrutural em tempo de carga e motor de busca/filtro
 * testável para o catálogo de projetos e protocolos de engenharia.
 */
import { isSafeExternalUrl } from "./security";

export type CategoryId =
  | "quant"
  | "ai"
  | "media"
  | "product"
  | "web3"
  | "infra"
  | "origins";

export type IconName =
  | "chart"
  | "chip"
  | "play"
  | "briefcase"
  | "cube"
  | "server"
  | "sprout"
  | "shield"
  | "lock"
  | "layers"
  | "bank"
  | "phone"
  | "gamepad"
  | "clapper";

export type Category = {
  id: CategoryId;
  title: string;
  short: string;
  color: string;
  color_light: string;
  emoji: string;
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
  featured?: boolean;
  new?: boolean;
  ci?: string;
  license?: string;
  demo?: string;
  download?: string;
  no_lang?: boolean;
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
  repos: string[];
};

export type PipelinePhase = {
  phase: string;
  title: string;
  detail: string;
};

export type BibleCinemaMeta = {
  version: string;
  site: string;
  repo: string;
  installer: string;
  portable: string;
  manual_pt: string;
  manual_es: string;
  release_notes: string;
};

export type CortaLiveMeta = {
  site: string;
  install: string;
  price: string;
  installments: string;
  live_since: string;
  showcase: {
    name: string;
    tiktok: string;
    youtube: string;
    instagram: string;
  };
};

export type Catalog = {
  owner: string;
  updated: string;
  categories: Category[];
  projects: Project[];
  cortalive?: CortaLiveMeta;
  biblecinema?: BibleCinemaMeta;
  protocols?: Protocol[];
  pipeline?: PipelinePhase[];
};

export type ProjectToggle = "new" | "featured" | "ci" | "site";
export type ProjectSort = "relevance" | "newest" | "alpha";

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
    toggles: ReadonlySet<ProjectToggle>;
    query: string;
    sort?: ProjectSort;
  }
): Project[] {
  const catOrder = new Map(categories.map((c, idx) => [c.id, idx]));
  const normalizedQuery = normalizeSearchText(options.query);
  const terms = normalizedQuery ? normalizedQuery.split(/\s+/).filter(Boolean) : [];

  const filtered = projects.filter((project) => {
    if (options.category !== "all" && project.cat !== options.category) return false;
    if (options.toggles.has("new") && !project.new) return false;
    if (options.toggles.has("featured") && !project.featured) return false;
    if (options.toggles.has("ci") && !project.ci) return false;
    if (options.toggles.has("site") && !project.demo && !project.download) return false;

    if (terms.length === 0) return true;
    const haystack = normalizeText(
      [
        project.title,
        project.name,
        project.summary,
        project.lang,
        ...project.stack,
        ...project.highlights,
      ].join(" ")
    );
    return terms.every((term) => haystack.includes(term));
  });

  const mode = options.sort ?? "relevance";
  const rank = (p: Project) =>
    (p.new ? 0 : p.featured ? 1 : p.ci ? 2 : 3) * 10 + (catOrder.get(p.cat) ?? 0);

  return [...filtered].sort((a, b) => {
    if (mode === "newest") {
      return b.created.localeCompare(a.created) || a.title.localeCompare(b.title);
    }
    if (mode === "alpha") {
      return a.title.localeCompare(b.title, "pt-BR");
    }
    return rank(a) - rank(b) || b.created.localeCompare(a.created);
  });
}
