import assert from "node:assert/strict";
import { describe, it } from "node:test";
import catalogJson from "../data/catalog.json";
import {
  MAX_SEARCH_LENGTH,
  filterAndSortProjects,
  normalizeSearchText,
  validateCatalogData,
} from "../lib/catalog-contract";
import { isSafeExternalUrl, safeExternalUrl, serializeJsonLd } from "../lib/security";

const PRIVATE_PERSONAL_REPOS = [
  "vagas-alerta",
  "rotanorte",
  "loteria-ia",
  "omniforge-studio",
  "videoos",
  "satriano-studio",
];

const FORBIDDEN_SALES_TERMS = [
  "buymeacoffee",
  "r$ 297",
  "corta150",
  "cupom de desconto",
  "cakto",
  "cortalive",
  "biblecinemaos",
  "lhnnexus",
  "afiado games",
];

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

describe("Privacidade, Contratos e Ausência de Conteúdo Comercial", () => {
  it("valida o catalog.json com 12 módulos MIT, 7 protocolos, 5 fases, 4 dossiês privados e 4 leituras", () => {
    const validated = validateCatalogData(catalogJson);
    assert.equal(validated.projects.length, 12);
    assert.equal(validated.protocols.length, 7);
    assert.equal(validated.pipeline.length, 5);
    assert.equal(validated.case_studies.length, 4);
    assert.equal(validated.readings.length, 4);
    assert.ok(validated.projects.every((p) => p.license === "MIT"));
    assert.ok(validated.case_studies.every((c) => c.visibility === "Private Core"));
    assert.ok(validated.case_studies.every((c) => c.diagramNodes.length === 5));
  });

  it("garante que nenhum repositório privado pessoal nem termo comercial esteja no catálogo", () => {
    const rawLower = JSON.stringify(catalogJson).toLowerCase();
    for (const repo of PRIVATE_PERSONAL_REPOS) {
      assert.equal(rawLower.includes(repo), false, `Repo privado encontrado no catálogo: ${repo}`);
    }
    for (const term of FORBIDDEN_SALES_TERMS) {
      assert.equal(rawLower.includes(term), false, `Termo comercial encontrado no catálogo: ${term}`);
    }
  });

  it("rejeita projeto duplicado, URL maliciosa e data inválida", () => {
    const dup = structuredClone(catalogJson);
    dup.projects.push(structuredClone(dup.projects[0]));
    assert.throws(() => validateCatalogData(dup), /duplicado/i);

    const xss = structuredClone(catalogJson);
    (xss.projects[0] as Record<string, unknown>).demo = "javascript:alert(1)";
    assert.throws(() => validateCatalogData(xss), /insegura/i);

    const badDate = structuredClone(catalogJson);
    badDate.projects[0].created = "22/12/2026";
    assert.throws(() => validateCatalogData(badDate), /inválida/i);
  });
});

describe("Motor de Busca, Filtro e Abuso de Input", () => {
  const catalog = validateCatalogData(catalogJson);

  it("normaliza acentos e limita entradas gigantescas", () => {
    assert.equal(normalizeSearchText("  Cibersegurança & Finanças  "), "ciberseguranca & financas");
    assert.equal(normalizeSearchText("a".repeat(5000)).length, MAX_SEARCH_LENGTH);
  });

  it("filtra corretamente por linguagem, frente e flag CI", () => {
    const avx = filterAndSortProjects(catalog.projects, catalog.categories, {
      category: "quant",
      onlyCi: true,
      query: "AVX-512 C++20",
    });
    assert.equal(avx.length, 1);
    assert.equal(avx[0].name, "avx512-options-pricing-engine");

    const alpha = filterAndSortProjects(catalog.projects, catalog.categories, {
      category: "systems",
      query: "",
      sort: "alpha",
    });
    assert.equal(alpha.length, 3);
  });

  it("suporta payloads XSS e caracteres de regex sem quebrar", () => {
    const res = filterAndSortProjects(catalog.projects, catalog.categories, {
      category: "all",
      query: "<script>alert(.*?)[[[(1)</script>",
    });
    assert.deepEqual(res, []);
  });
});
