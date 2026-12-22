import assert from "node:assert/strict";
import { describe, it } from "node:test";
import catalogJson from "../data/catalog.json";
import {
  MAX_SEARCH_LENGTH,
  filterAndSortProjects,
  normalizeSearchText,
  validateCatalogData,
  type ProjectToggle,
} from "../lib/catalog-contract";
import { isSafeExternalUrl, safeExternalUrl, serializeJsonLd } from "../lib/security";

describe("Segurança Web (Protocolo P-02 — Zero Trust)", () => {
  it("aceita apenas protocolos seguros na allowlist", () => {
    assert.equal(isSafeExternalUrl("https://github.com/SrSatriano"), true);
    assert.equal(isSafeExternalUrl("http://localhost:3000"), true);
    assert.equal(isSafeExternalUrl("mailto:matheussatriano@hotmail.com"), true);
  });

  it("bloqueia vetores XSS, data URIs, controle e strings inválidas", () => {
    const abusiveUrls = [
      "javascript:alert(1)",
      "JAVASCRIPT:alert(document.cookie)",
      "  javascript:void(0)",
      "data:text/html,<script>alert(1)</script>",
      "vbscript:msgbox(1)",
      "file:///etc/passwd",
      "",
      "   ",
      "https://example.com/\n<script>",
      'https://example.com/" onclick="alert(1)',
    ];

    for (const payload of abusiveUrls) {
      assert.equal(isSafeExternalUrl(payload), false, `deveria bloquear: ${payload}`);
      assert.equal(safeExternalUrl(payload, "#blocked"), "#blocked");
    }
  });

  it("neutraliza script-breakout em serialização JSON-LD", () => {
    const json = serializeJsonLd({
      name: "</script><script>alert(1)</script>",
      note: "A & B > C",
    });
    assert.equal(json.includes("</script>"), false);
    assert.equal(json.includes("<script>"), false);
    assert.equal(json.includes("\\u003c/script\\u003e"), true);
    assert.equal(json.includes("\\u0026"), true);
  });
});

describe("Contratos do Catálogo e Protocolos", () => {
  it("valida o catalog.json real sem erros e inclui lançamentos e 7 protocolos", () => {
    const validated = validateCatalogData(catalogJson);
    assert.ok(validated.projects.length >= 46);
    assert.ok(validated.projects.some((p) => p.name === "BibleCinemaOS-Studio"));
    assert.ok(validated.projects.some((p) => p.name === "CortaLive-Basico"));
    assert.ok(validated.projects.some((p) => p.name === "LHN-V90-IA"));
    assert.equal(validated.protocols?.length, 7);
    assert.equal(validated.pipeline?.length, 5);
  });

  it("rejeita projeto duplicado", () => {
    const broken = structuredClone(catalogJson);
    broken.projects.push(structuredClone(broken.projects[0]));
    assert.throws(() => validateCatalogData(broken), /duplicado/i);
  });

  it("rejeita URL demo maliciosa no catálogo", () => {
    const broken = structuredClone(catalogJson);
    (broken.projects[0] as Record<string, unknown>).demo = "javascript:alert(1)";
    assert.throws(() => validateCatalogData(broken), /insegura/i);
  });

  it("rejeita data fora do formato ISO", () => {
    const broken = structuredClone(catalogJson);
    broken.projects[0].created = "22/12/2026";
    assert.throws(() => validateCatalogData(broken), /inválida/i);
  });
});

describe("Motor de Busca, Filtro e Abuso de Input", () => {
  const catalog = validateCatalogData(catalogJson);

  it("normaliza acentos e limita entradas gigantescas", () => {
    assert.equal(normalizeSearchText("  Cibersegurança & Finanças  "), "ciberseguranca & financas");
    const huge = "a".repeat(5000);
    assert.equal(normalizeSearchText(huge).length, MAX_SEARCH_LENGTH);
  });

  it("filtra por múltiplos termos, categoria e ordenação", () => {
    const dpapiMatches = filterAndSortProjects(catalog.projects, catalog.categories, {
      category: "all",
      toggles: new Set(),
      query: "DPAPI Windows",
    });
    assert.ok(dpapiMatches.some((p) => p.name === "BibleCinemaOS-Studio"));
    assert.ok(dpapiMatches.some((p) => p.name === "omniforge-studio"));

    const newest = filterAndSortProjects(catalog.projects, catalog.categories, {
      category: "all",
      toggles: new Set(),
      query: "",
      sort: "newest",
    });
    assert.equal(newest[0].name, "BibleCinemaOS-Studio");

    const alpha = filterAndSortProjects(catalog.projects, catalog.categories, {
      category: "quant",
      toggles: new Set<ProjectToggle>(["ci"]),
      query: "",
      sort: "alpha",
    });
    assert.ok(alpha.length >= 3);
    assert.ok(alpha.every((p) => p.cat === "quant" && Boolean(p.ci)));
  });

  it("suporta caracteres especiais de regex e payloads XSS na busca sem quebrar", () => {
    const results = filterAndSortProjects(catalog.projects, catalog.categories, {
      category: "all",
      toggles: new Set(),
      query: "<script>alert(.*?)[[[(1)</script>",
    });
    assert.deepEqual(results, []);
  });
});
