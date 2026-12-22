"use client";

import { useLab } from "@/components/LabContext";
import { useState } from "react";

const AXES = [
  {
    id: "low-latency",
    label: "Low-Latency",
    score: 92,
    pt: "C++20, Rust, AVX-512 SIMD, order books determinísticos e profiling de hot path.",
    en: "C++20, Rust, AVX-512 SIMD, deterministic order books, and hot-path profiling.",
  },
  {
    id: "appsec",
    label: "AppSec & Zero Trust",
    score: 94,
    pt: "7 protocolos OWASP/ACID/MASVS/DPAPI, allowlist de URLs, CSP, anti-path-traversal e TDD hostil.",
    en: "7 OWASP/ACID/MASVS/DPAPI protocols, URL allowlists, CSP, anti-path-traversal, and hostile TDD.",
  },
  {
    id: "local-ai",
    label: "Local AI & RAG",
    score: 88,
    pt: "RAG híbrido BM25 + RRF em SQLite FTS5, Ollama, servidor MCP e guardrails determinísticos.",
    en: "Hybrid BM25 + RRF RAG on SQLite FTS5, Ollama, MCP servers, and deterministic guardrails.",
  },
  {
    id: "quant",
    label: "Quant & Risk",
    score: 90,
    pt: "Risk Engine gatekeeper, VaR histórico, Kill-Switch fail-closed, Black-Scholes e zero look-ahead bias.",
    en: "Risk Engine gatekeeper, historical VaR, fail-closed Kill-Switch, Black-Scholes, zero look-ahead bias.",
  },
  {
    id: "backend",
    label: "Backend & Data",
    score: 93,
    pt: "FastAPI, Node/TypeScript, contratos Pydantic/Zod, SQLite WAL/FTS5, PostgreSQL e idempotência.",
    en: "FastAPI, Node/TypeScript, Pydantic/Zod contracts, SQLite WAL/FTS5, PostgreSQL, and idempotency.",
  },
  {
    id: "kernel",
    label: "Systems & Infra",
    score: 85,
    pt: "eBPF maps, roteamento Zstd em Rust, isolamento QEMU/KVM, GitHub Actions CI e Linux.",
    en: "eBPF maps, Rust Zstd log routing, QEMU/KVM isolation, GitHub Actions CI, and Linux.",
  },
];

export function CapabilityRadar() {
  const { lang } = useLab();
  const pt = lang === "pt";
  const [selected, setSelected] = useState(1); // AppSec & Zero Trust

  const cx = 200;
  const cy = 134;
  const R = 74;

  const pointAt = (index: number, pct: number) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / AXES.length;
    const r = (R * pct) / 100;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  const polygonPoints = AXES.map((a, i) => {
    const p = pointAt(i, a.score);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(" ");

  const active = AXES[selected];

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-signal-emerald">
            {pt ? "Matriz de Capacidades (6 Eixos)" : "6-Axis Capability Radar"}
          </span>
          <span className="font-mono text-xs font-bold tabular-nums text-emerald-300">
            {active.score}/100
          </span>
        </div>

        <svg
          viewBox="0 0 400 268"
          className="mx-auto mt-2 w-full max-w-[380px]"
          role="img"
          aria-label={pt ? "Radar de 6 eixos técnicos" : "6-axis technical capability radar"}
        >
          {/* Anéis concêntricos */}
          {[25, 50, 75, 100].map((ring) => {
            const pts = AXES.map((_, i) => {
              const p = pointAt(i, ring);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            }).join(" ");
            return (
              <polygon
                key={ring}
                points={pts}
                fill="none"
                stroke="currentColor"
                className="text-slate-500/20"
                strokeWidth="1"
              />
            );
          })}

          {/* Linhas dos eixos */}
          {AXES.map((a, i) => {
            const outer = pointAt(i, 100);
            return (
              <line
                key={a.id}
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                stroke="currentColor"
                className="text-slate-500/20"
                strokeWidth="1"
              />
            );
          })}

          {/* Polígono de domínio */}
          <polygon
            points={polygonPoints}
            fill="rgba(16, 185, 129, 0.16)"
            stroke="#10b981"
            strokeWidth="2"
          />

          {/* Vértices clicáveis + rótulos */}
          {AXES.map((a, i) => {
            const p = pointAt(i, a.score);
            const lbl = pointAt(i, 118);
            const on = selected === i;
            const anchor = i === 0 || i === 3 ? "middle" : i < 3 ? "start" : "end";
            const dx = i === 0 || i === 3 ? 0 : i < 3 ? 4 : -4;
            const dy = i === 0 ? -4 : i === 3 ? 6 : 0;
            return (
              <g
                key={a.id}
                className="cursor-pointer"
                onClick={() => setSelected(i)}
                onMouseEnter={() => setSelected(i)}
              >
                {on && <circle cx={p.x} cy={p.y} r="9" fill="rgba(16,185,129,0.28)" />}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={on ? 4.8 : 3.4}
                  fill={on ? "#34d399" : "#38bdf8"}
                  stroke="#040508"
                  strokeWidth="1.5"
                />
                <text
                  x={lbl.x + dx}
                  y={lbl.y + dy}
                  textAnchor={anchor}
                  dominantBaseline="central"
                  fill={on ? "#10b981" : "#94a3b8"}
                  fontFamily="monospace"
                  fontSize="9.5"
                  fontWeight={on ? "700" : "500"}
                >
                  {a.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="rounded-xl border border-white/10 bg-obsidian/80 p-3.5">
        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-signal-emerald">
          {active.label} · {active.score}%
        </p>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">
          {pt ? active.pt : active.en}
        </p>
      </div>
    </div>
  );
}
