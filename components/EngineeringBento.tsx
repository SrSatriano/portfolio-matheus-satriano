"use client";

import { Icon } from "@/components/Icon";
import { SpotlightCard } from "@/components/SpotlightCard";
import { projects, protocols, stats } from "@/data/catalog";
import { MAX_SEARCH_LENGTH } from "@/lib/catalog-contract";
import { useState, type FormEvent } from "react";

type ShellEntry = {
  id: number;
  cmd: string;
  out: string[];
};

const QUICK_COMMANDS = ["whoami", "protocols", "bench --avx512", "audit", "ls"];

const AVX_BENCH: Record<"10k" | "100k" | "1M", { scalarMs: number; avxMs: number; speedup: string }> = {
  "10k": { scalarMs: 1.92, avxMs: 0.27, speedup: "7.1x" },
  "100k": { scalarMs: 19.4, avxMs: 2.68, speedup: "7.2x" },
  "1M": { scalarMs: 196.2, avxMs: 26.5, speedup: "7.4x" },
};

const LAYERS = [
  {
    num: "01",
    name: "Ingestão & Contratos",
    role: "Allowlist · DTOs · Schemas",
    tone: "#38bdf8",
    detail:
      "Normaliza feeds (WebSocket/REST/CSV/XML) em contratos imutáveis. Valida tipos, fronteiras numéricas e protocolos de URL antes de cruzar a camada de domínio.",
    modules: ["Order Book Matching Engine", "Fiscal Data OCR Engine"],
  },
  {
    num: "02",
    name: "Features & IA Local",
    role: "Causal · Ollama · RAG RRF",
    tone: "#a78bfa",
    detail:
      "Inferência rodando perto dos dados com SQLite FTS5 + Reciprocal Rank Fusion e zero look-ahead bias. Sem modelo ativo, degrada para evidências rastreáveis sem alucinar.",
    modules: ["Second Mind Local RAG", "infergw · Inference Gateway"],
  },
  {
    num: "03",
    name: "Risk Gatekeeper",
    role: "FAIL-CLOSED · Kill-Switch",
    tone: "#f43f5e",
    detail:
      "Camada determinística obrigatória: intercepta 100% dos sinais/tool-calls validando drawdown diário, margem, trava Fat-Finger, NaN e limites antes de qualquer efeito externo.",
    modules: ["Unified Trading Terminal", "Hypervisor AI Isolation"],
  },
  {
    num: "04",
    name: "Execução & Hot Path",
    role: "C++20 · Rust · AVX-512",
    tone: "#10b981",
    detail:
      "Código mensurável com foco em previsibilidade de latência, operações idempotentes, vetorização SIMD sem GPU e zero alocação desnecessária no caminho crítico.",
    modules: ["AVX-512 Options Pricing", "Order Book Matching Engine"],
  },
  {
    num: "05",
    name: "Telemetria & Auditoria",
    role: "eBPF · Zstd · memorias/",
    tone: "#f59e0b",
    detail:
      "Observabilidade de baixo overhead no kernel (eBPF maps), logs estruturados comprimidos em Zstd, replay determinístico e documentação viva em memorias/.",
    modules: ["logroute · High-Compression Router", "eBPF Financial Latency Tracer"],
  },
];

function evaluateCommand(raw: string): string[] {
  const cmd = raw.trim().slice(0, MAX_SEARCH_LENGTH).toLowerCase();
  if (!cmd || cmd === "help") {
    return [
      "Comandos disponíveis:",
      "  whoami           -> perfil técnico e foco arquitetural",
      "  protocols        -> lista os 7 protocolos de cibersegurança (P-01..P-07)",
      "  bench --avx512   -> comparativo Black-Scholes escalar vs AVX-512 (8-wide)",
      "  audit            -> postura de segurança ativa neste portfólio",
      "  ls               -> lista os 12 módulos open-source MIT",
      "  clear            -> limpa o histórico do terminal",
    ];
  }
  if (cmd === "whoami") {
    return [
      "Matheus Rodrigues Satriano (@SrSatriano)",
      "Foco: Systems Engineering · Low-Latency (C++20/Rust) · Local AI · AppSec",
      "Regra: se o dado não precisa sair da máquina, o sistema nasce local — sob contratos e TDD.",
    ];
  }
  if (cmd === "protocols") {
    return protocols.map((p) => `  ${p.code}  ${p.short.padEnd(18)} :: ${p.standard}`);
  }
  if (cmd.startsWith("bench")) {
    return [
      "avx512-options-pricing-engine (Black-Scholes-Merton, 1.000.000 contratos):",
      "  scalar  (fp64)   : 196.2 ms  | 1.0x",
      "  avx-512 (8-wide) :  26.5 ms  | 7.4x speedup (exp/log/erfc vetoriais próprios, sem GPU)",
    ];
  }
  if (cmd === "audit") {
    return [
      "Security Posture Audit [PASS]:",
      "  [OK] Protocolo P-02: allowlist de URLs (https:, http:, mailto:) ativa",
      "  [OK] CSP estática restritiva (object-src 'none', form-action 'none')",
      "  [OK] JSON-LD serializado contra script-breakout XSS",
      "  [OK] 0 segredos no bundle · 0 repositórios pessoais expostos · 100% open-source MIT",
    ];
  }
  if (cmd === "ls" || cmd === "ls modules" || cmd === "ls repos") {
    return projects.map((p) => `  [${p.ci ? "CI" : "--"}] ${p.lang.padEnd(10)} ${p.name}`);
  }
  return [`comando desconhecido: '${raw.slice(0, 40)}' — digite 'help' para listar opções.`];
}

export function EngineeringBento() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<ShellEntry[]>([
    {
      id: 1,
      cmd: "whoami",
      out: evaluateCommand("whoami"),
    },
  ]);
  const [batch, setBatch] = useState<"10k" | "100k" | "1M">("1M");
  const [selectedLayer, setSelectedLayer] = useState(2); // 03 · Risk Gatekeeper

  const runCommand = (raw: string) => {
    const cleaned = raw.trim();
    if (!cleaned) return;
    if (cleaned.toLowerCase() === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    setHistory((prev) => [
      ...prev.slice(-4),
      { id: Date.now() + Math.random(), cmd: cleaned, out: evaluateCommand(cleaned) },
    ]);
    setInput("");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const benchData = AVX_BENCH[batch];
  const layer = LAYERS[selectedLayer];

  return (
    <section id="arquitetura" className="relative scroll-mt-20 py-24">
      <div className="hairline-divider mx-auto mb-24 h-px max-w-7xl" aria-hidden />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-signal-emerald">
              02 // Interactive Engineering Bento
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
              Arquitetura, performance e CLI ao vivo.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
            Terminal interativo, comparativo vetorial AVX-512 e a topologia em 5
            camadas usada nos sistemas de baixa latência e IA local.
          </p>
        </div>

        {/* Bento Grid Assimétrico (12 colunas) */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Tile 1 (7 colunas): Shell Interativo Real */}
          <SpotlightCard className="flex flex-col overflow-hidden lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-obsidian-100/80 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  satriano@lab:~ — interactive shell
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runCommand(cmd)}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300 transition hover:border-signal-emerald/55 hover:text-emerald-300"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 space-y-4 bg-[#05070b] p-5 font-mono text-xs leading-relaxed">
              {history.length === 0 && (
                <p className="text-slate-500">
                  Terminal limpo. Digite <span className="text-emerald-300">help</span> ou clique em um comando acima.
                </p>
              )}
              {history.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  <p className="text-emerald-300">
                    <span className="text-slate-500">$ </span>
                    {entry.cmd}
                  </p>
                  {entry.out.map((line, idx) => (
                    <p key={`${entry.id}-${idx}`} className="whitespace-pre-wrap text-slate-300">
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-obsidian-100/60 px-4 py-3"
            >
              <span className="font-mono text-xs font-bold text-signal-emerald">$</span>
              <label className="flex-1">
                <span className="sr-only">Digite um comando no terminal interativo</span>
                <input
                  type="text"
                  maxLength={MAX_SEARCH_LENGTH}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Digite 'help', 'protocols', 'bench --avx512', 'audit' ou 'ls'..."
                  className="w-full bg-transparent font-mono text-xs text-white placeholder:text-slate-500 focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="rounded-md border border-signal-emerald/45 bg-signal-emerald/15 px-3 py-1 font-mono text-[10px] font-bold text-emerald-200 transition hover:bg-signal-emerald/25"
              >
                RUN ↵
              </button>
            </form>
          </SpotlightCard>

          {/* Tile 2 (5 colunas): Benchmark Interativo AVX-512 + Métricas Core */}
          <SpotlightCard
            className="flex flex-col justify-between p-6 lg:col-span-5"
            spotColor="rgba(56, 189, 248, 0.12)"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-signal-ice">
                  Hot-Path Benchmark
                </span>
                <div className="flex gap-1 rounded-lg border border-white/10 bg-obsidian p-0.5">
                  {(["10k", "100k", "1M"] as const).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setBatch(size)}
                      aria-pressed={batch === size}
                      className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-bold transition ${
                        batch === size
                          ? "bg-signal-ice/20 text-sky-200"
                          : "text-slate-500 hover:text-slate-200"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                Black-Scholes Scalar vs AVX-512
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Vetorização 8-wide em C++20 sem GPU nem SVML (`exp`, `log`, `erfc`
                implementados direto em registradores ZMM).
              </p>

              {/* Barras comparativas */}
              <div className="mt-6 space-y-4">
                <div>
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-slate-400">Scalar C++20 (fp64)</span>
                    <span className="tabular-nums text-slate-300">{benchData.scalarMs} ms</span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <div className="h-full w-full rounded-full bg-slate-500/80" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-mono text-xs">
                    <span className="font-semibold text-emerald-300">AVX-512 SIMD (8-wide)</span>
                    <span className="font-bold tabular-nums text-emerald-300">
                      {benchData.avxMs} ms
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-signal-emerald to-signal-ice transition-all duration-500"
                      style={{ width: `${Math.max(12, (benchData.avxMs / benchData.scalarMs) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
              <div className="rounded-xl border border-signal-emerald/25 bg-signal-emerald/[0.06] p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300/80">
                  Speedup Vetorial
                </p>
                <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-emerald-300">
                  {benchData.speedup}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-obsidian/80 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Linguagens Core
                </p>
                <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-white">
                  {stats.languageCount}
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Tile 3 (12 colunas): Arquitetura Interativa em 5 Camadas */}
          <SpotlightCard className="p-6 sm:p-8 lg:col-span-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-signal-emerald">
                  Topologia de Referência · Clique para inspecionar cada camada
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  Isolamento em 5 Camadas com Gatekeeper Determinístico
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-500">
                IA sugere · Motor determinístico valida · Auditoria registra
              </span>
            </div>

            <div className="mt-7 grid gap-3 md:grid-cols-5">
              {LAYERS.map((l, idx) => {
                const active = selectedLayer === idx;
                return (
                  <button
                    key={l.num}
                    type="button"
                    onClick={() => setSelectedLayer(idx)}
                    aria-pressed={active}
                    style={{
                      borderColor: active ? `${l.tone}99` : undefined,
                      backgroundColor: active ? `${l.tone}14` : undefined,
                    }}
                    className={`rounded-xl border p-4 text-left transition ${
                      active
                        ? "text-white"
                        : "border-white/10 bg-obsidian/75 text-slate-300 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold" style={{ color: l.tone }}>
                        {l.num}
                      </span>
                      {idx === 2 && (
                        <span className="rounded bg-signal-rose/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-rose-300">
                          GATE
                        </span>
                      )}
                    </div>
                    <p className="mt-3 font-display text-sm font-bold text-white">{l.name}</p>
                    <p className="mt-1 font-mono text-[10px] text-slate-400">{l.role}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 grid gap-4 rounded-xl border border-white/10 bg-obsidian/90 p-5 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider" style={{ color: layer.tone }}>
                  Camada {layer.num} · {layer.name}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{layer.detail}</p>
              </div>
              <div className="border-t border-white/10 pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                  Implementado nos módulos
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {layer.modules.map((m) => (
                    <span
                      key={m}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                    >
                      <Icon name="check" className="h-3 w-3 text-signal-emerald" strokeWidth={2.5} />
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
