"use client";

import { Icon } from "@/components/Icon";
import { useLab } from "@/components/LabContext";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useEffect, useRef, useState } from "react";

type TelemetryLog = {
  id: number;
  ts: string;
  kind: "EXEC" | "BLOCK" | "HALT" | "BURST";
  msg: string;
};

const TOXIC_PAYLOADS = [
  "REJECTED [P-04] qty=NaN · non-finite float blocked",
  "REJECTED [P-03] amount=-4500 · negative debit attempt",
  "REJECTED [P-04] lot=920.0 > max_lot(25.0) · Fat-Finger",
  "REJECTED [P-04] daily_drawdown > cap · Circuit Breaker",
];

function nowStamp() {
  const d = new Date();
  return `${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}.${String(
    d.getMilliseconds()
  ).padStart(3, "0")}`;
}

export function MatchingEngineCanvas() {
  const reduced = usePrefersReducedMotion();
  const { killSwitch, toggleKillSwitch, burstTick, triggerBurst, toxicTick, triggerToxic } = useLab();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const killRef = useRef(killSwitch);
  const burstEnergyRef = useRef(0);
  const toxicFlashRef = useRef(0);
  const logIdRef = useRef(4);
  const toxicIdxRef = useRef(0);

  const [metrics, setMetrics] = useState({
    midPrice: 64218.5,
    spreadBps: 0.31,
    p99Us: 0.44,
    opsPerSec: 148_200,
    blockedCount: 3,
  });

  const [logs, setLogs] = useState<TelemetryLog[]>([
    { id: 1, ts: "09:00.112", kind: "EXEC", msg: "LIMIT BUY 1.25 @ 64218.0 · 0.38µs" },
    { id: 2, ts: "09:00.245", kind: "BLOCK", msg: "REJECTED [P-04] qty=NaN · non-finite blocked" },
    { id: 3, ts: "09:00.419", kind: "EXEC", msg: "IOC SELL 0.80 @ 64218.5 · 0.41µs" },
  ]);

  const pushLog = (kind: TelemetryLog["kind"], msg: string) => {
    logIdRef.current += 1;
    const entry: TelemetryLog = { id: logIdRef.current, ts: nowStamp(), kind, msg };
    setLogs((prev) => [entry, ...prev].slice(0, 4));
  };

  useEffect(() => {
    killRef.current = killSwitch;
    if (killSwitch) {
      pushLog("HALT", "KILL-SWITCH ARMED · Cancel-on-Disconnect · 0 orders in flight");
      setMetrics((m) => ({ ...m, opsPerSec: 0, p99Us: 0.0 }));
    } else if (logIdRef.current > 4) {
      toxicFlashRef.current = 0;
      pushLog("EXEC", "SYSTEM RE-ARMED · Risk Gatekeeper online · matching resumed");
      setMetrics((m) => ({ ...m, opsPerSec: 148_200, p99Us: 0.42 }));
    }
  }, [killSwitch]);

  useEffect(() => {
    if (burstTick === 0) return;
    if (killRef.current) {
      pushLog("HALT", "BURST IGNORED · Kill-Switch active (fail-closed)");
      return;
    }
    burstEnergyRef.current = 1.0;
    pushLog("BURST", "BURST +500 ord/s · AVX-512 & lock-free queue absorbed");
  }, [burstTick]);

  useEffect(() => {
    if (toxicTick === 0) return;
    toxicFlashRef.current = 1.0;
    const msg = TOXIC_PAYLOADS[toxicIdxRef.current % TOXIC_PAYLOADS.length];
    toxicIdxRef.current += 1;
    pushLog("BLOCK", msg);
    setMetrics((m) => ({ ...m, blockedCount: m.blockedCount + 1 }));
  }, [toxicTick]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const levels = 8;
    const bids = Array.from({ length: levels }, (_, i) => 0.28 + i * 0.08 + Math.random() * 0.14);
    const asks = Array.from({ length: levels }, (_, i) => 0.25 + i * 0.08 + Math.random() * 0.14);
    const latencyHistory = Array.from({ length: 48 }, () => 0.36 + Math.random() * 0.16);
    let mid = 64218.5;
    let frame = 0;
    let rafId = 0;

    const renderFrame = (animate: boolean) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth || 520;
      const height = canvas.clientHeight || 270;
      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Fundo técnico sutil
      ctx.fillStyle = "#06080d";
      ctx.fillRect(0, 0, width, height);

      // Grade hairline 24px
      ctx.strokeStyle = "rgba(255,255,255,0.035)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < width; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx + 0.5, 0);
        ctx.lineTo(gx + 0.5, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(0, gy + 0.5);
        ctx.lineTo(width, gy + 0.5);
        ctx.stroke();
      }

      const halted = killRef.current;
      const burst = burstEnergyRef.current;
      const toxic = toxicFlashRef.current;

      if (animate && !halted && frame % 3 === 0) {
        const amp = 0.06 + burst * 0.18;
        for (let i = 0; i < levels; i++) {
          bids[i] = Math.min(0.96, Math.max(0.14, bids[i] + (Math.random() - 0.5) * amp));
          asks[i] = Math.min(0.96, Math.max(0.14, asks[i] + (Math.random() - 0.5) * amp));
        }
        mid += (Math.random() - 0.495) * (0.4 + burst * 1.4);
        const nextLat = Math.max(0.24, Math.min(0.98, 0.38 + burst * 0.28 + (Math.random() - 0.45) * 0.14));
        latencyHistory.push(nextLat);
        latencyHistory.shift();
      }

      if (animate) {
        burstEnergyRef.current = Math.max(0, burst - 0.014);
        toxicFlashRef.current = Math.max(0, toxic - 0.035);
      }

      // Seção superior: Order Book Depth (Bids esquerda, Asks direita)
      const bookTop = 18;
      const bookH = 148;
      const rowH = bookH / levels;
      const centerX = width / 2;
      const maxBarW = centerX - 24;

      // Eixo central
      ctx.strokeStyle = halted ? "rgba(244,63,94,0.45)" : "rgba(255,255,255,0.12)";
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(centerX, bookTop - 4);
      ctx.lineTo(centerX, bookTop + bookH);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = "600 10px 'JetBrains Mono', monospace";
      for (let i = 0; i < levels; i++) {
        const y = bookTop + i * rowH;
        const bh = rowH - 4;
        const bw = bids[i] * maxBarW;
        const aw = asks[i] * maxBarW;

        // Bid bar
        ctx.fillStyle = halted
          ? "rgba(100,116,139,0.18)"
          : `rgba(16, 185, 129, ${0.14 + (1 - i / levels) * 0.28})`;
        ctx.fillRect(centerX - 6 - bw, y, bw, bh);
        ctx.fillStyle = halted ? "rgba(148,163,184,0.35)" : "rgba(52, 211, 153, 0.85)";
        ctx.fillRect(centerX - 8, y, 2, bh);

        // Ask bar
        ctx.fillStyle = halted
          ? "rgba(100,116,139,0.14)"
          : `rgba(244, 63, 94, ${0.14 + (1 - i / levels) * 0.26})`;
        ctx.fillRect(centerX + 6, y, aw, bh);
        ctx.fillStyle = halted ? "rgba(148,163,184,0.35)" : "rgba(251, 113, 133, 0.85)";
        ctx.fillRect(centerX + 6, y, 2, bh);

        // Preço discreto nos 3 níveis de topo
        if (i < 4) {
          ctx.fillStyle = halted ? "#64748b" : "#94a3b8";
          ctx.textAlign = "left";
          ctx.fillText((mid - (i + 1) * 0.5).toFixed(1), 12, y + bh - 2);
          ctx.textAlign = "right";
          ctx.fillText((mid + (i + 1) * 0.5).toFixed(1), width - 12, y + bh - 2);
        }
      }

      // Divisor para o gráfico de latência
      const chartTop = bookTop + bookH + 16;
      const chartH = height - chartTop - 16;
      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.beginPath();
      ctx.moveTo(12, chartTop - 6);
      ctx.lineTo(width - 12, chartTop - 6);
      ctx.stroke();

      ctx.fillStyle = "#64748b";
      ctx.textAlign = "left";
      ctx.fillText("MATCHING LATENCY (p99 µs)", 12, chartTop + 7);
      ctx.textAlign = "right";
      ctx.fillStyle = halted ? "#f43f5e" : "#38bdf8";
      ctx.fillText(halted ? "HALTED" : `${latencyHistory[latencyHistory.length - 1].toFixed(2)} µs`, width - 12, chartTop + 7);

      // Curva + área de latência
      const stepX = (width - 24) / (latencyHistory.length - 1);
      ctx.beginPath();
      latencyHistory.forEach((v, idx) => {
        const px = 12 + idx * stepX;
        const py = chartTop + chartH - (v / 1.1) * (chartH - 16);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = halted ? "#f43f5e" : burst > 0.1 ? "#f59e0b" : "#38bdf8";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Área preenchida
      ctx.lineTo(width - 12, chartTop + chartH);
      ctx.lineTo(12, chartTop + chartH);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, chartTop, 0, chartTop + chartH);
      grad.addColorStop(0, halted ? "rgba(244,63,94,0.22)" : "rgba(56,189,248,0.20)");
      grad.addColorStop(1, "rgba(56,189,248,0)");
      ctx.fillStyle = grad;
      ctx.fill();

      // Flash do Gatekeeper ao bloquear ordem tóxica
      if (toxic > 0.02) {
        ctx.fillStyle = `rgba(244, 63, 94, ${toxic * 0.22})`;
        ctx.fillRect(0, 0, width, height);
        ctx.strokeStyle = `rgba(244, 63, 94, ${toxic * 0.9})`;
        ctx.lineWidth = 2;
        ctx.strokeRect(1, 1, width - 2, height - 2);
      }

      // Overlay fail-closed quando Kill-Switch está ativo
      if (halted) {
        ctx.fillStyle = "rgba(4, 5, 8, 0.68)";
        ctx.fillRect(0, 0, width, height);
        ctx.strokeStyle = "rgba(244, 63, 94, 0.7)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(14, 14, width - 28, height - 28);
        ctx.fillStyle = "#fda4af";
        ctx.font = "700 13px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText("KILL-SWITCH ENGAGED · FAIL-CLOSED", width / 2, height / 2 - 6);
        ctx.fillStyle = "#94a3b8";
        ctx.font = "500 11px 'JetBrains Mono', monospace";
        ctx.fillText("All open orders cancelled · Zero external routing", width / 2, height / 2 + 16);
      }

      ctx.restore();

      if (animate && !halted && frame % 18 === 0) {
        const lastLat = latencyHistory[latencyHistory.length - 1];
        const ops = Math.round(142_000 + burst * 490_000 + (Math.random() - 0.5) * 14_000);
        setMetrics((prev) => ({
          ...prev,
          midPrice: mid,
          spreadBps: Number((0.22 + Math.random() * 0.18).toFixed(2)),
          p99Us: Number(lastLat.toFixed(2)),
          opsPerSec: ops,
        }));
      }

      frame += 1;
      if (animate) {
        rafId = window.requestAnimationFrame(() => renderFrame(true));
      }
    };

    if (reduced) {
      renderFrame(false);
      return;
    }

    rafId = window.requestAnimationFrame(() => renderFrame(true));
    return () => window.cancelAnimationFrame(rafId);
  }, [reduced, killSwitch]);

  return (
    <div className="console-island spotlight-card relative overflow-hidden rounded-2xl">
      {/* Cabeçalho do Console */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-obsidian-100/80 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span
            className={`h-2 w-2 rounded-full ${
              killSwitch ? "bg-signal-rose" : "animate-pulse bg-signal-emerald"
            }`}
            aria-hidden
          />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-200">
            OrderBook &amp; Risk Gatekeeper
          </span>
        </div>
        <span
          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
            killSwitch
              ? "border-signal-rose/60 bg-signal-rose/15 text-rose-300"
              : "border-signal-emerald/45 bg-signal-emerald/10 text-emerald-300"
          }`}
        >
          {killSwitch ? "HALTED · FAIL-CLOSED" : "LIVE · 60HZ SIM"}
        </span>
      </div>

      {/* Telemetria numérica instantânea */}
      <div className="grid grid-cols-4 divide-x divide-white/10 border-b border-white/10 bg-obsidian-50/90">
        {[
          { label: "MID", value: metrics.midPrice.toFixed(1), tone: "text-white" },
          { label: "p99 LAT", value: `${metrics.p99Us.toFixed(2)}µs`, tone: "text-signal-ice" },
          { label: "THROUGHPUT", value: killSwitch ? "0/s" : `${Math.round(metrics.opsPerSec / 1000)}k/s`, tone: "text-signal-emerald" },
          { label: "BLOCKED", value: String(metrics.blockedCount), tone: "text-signal-amber" },
        ].map((cell) => (
          <div key={cell.label} className="px-3 py-2.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
              {cell.label}
            </p>
            <p className={`mt-0.5 font-mono text-sm font-bold tabular-nums ${cell.tone}`}>
              {cell.value}
            </p>
          </div>
        ))}
      </div>

      {/* Canvas 60fps */}
      <div className="relative h-[250px] w-full">
        <canvas
          ref={canvasRef}
          className="h-full w-full"
          aria-label="Simulação ao vivo de Order Book, curva de latência e Risk Engine Gatekeeper"
        />
      </div>

      {/* Controles interativos reais */}
      <div className="grid grid-cols-3 gap-2 border-y border-white/10 bg-obsidian-100/70 p-3">
        <button
          type="button"
          onClick={triggerBurst}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-signal-ice/35 bg-signal-ice/10 px-2.5 py-2 font-mono text-[11px] font-semibold text-sky-200 transition hover:border-signal-ice/70 hover:bg-signal-ice/20"
        >
          <Icon name="chart" className="h-3.5 w-3.5" />
          <span>+500 Burst</span>
        </button>
        <button
          type="button"
          onClick={triggerToxic}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-signal-amber/40 bg-signal-amber/10 px-2.5 py-2 font-mono text-[11px] font-semibold text-amber-200 transition hover:border-signal-amber/75 hover:bg-signal-amber/20"
        >
          <Icon name="shield" className="h-3.5 w-3.5" />
          <span>Toxic Order</span>
        </button>
        <button
          type="button"
          onClick={toggleKillSwitch}
          aria-pressed={killSwitch}
          className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 font-mono text-[11px] font-bold transition ${
            killSwitch
              ? "border-signal-emerald/60 bg-signal-emerald/20 text-emerald-200 hover:bg-signal-emerald/30"
              : "border-signal-rose/60 bg-signal-rose/15 text-rose-200 hover:bg-signal-rose/25"
          }`}
        >
          <Icon name="lock" className="h-3.5 w-3.5" />
          <span>{killSwitch ? "RE-ARM" : "KILL-SWITCH"}</span>
        </button>
      </div>

      {/* Stream de auditoria ao vivo */}
      <ul className="divide-y divide-white/5 bg-obsidian/90 px-3.5 py-2 font-mono text-[11px]" aria-live="polite">
        {logs.map((entry) => (
          <li key={entry.id} className="flex items-center gap-2.5 py-1.5">
            <span className="shrink-0 text-slate-600">{entry.ts}</span>
            <span
              className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold ${
                entry.kind === "BLOCK"
                  ? "bg-signal-amber/15 text-amber-300"
                  : entry.kind === "HALT"
                    ? "bg-signal-rose/20 text-rose-300"
                    : entry.kind === "BURST"
                      ? "bg-signal-ice/15 text-sky-300"
                      : "bg-signal-emerald/15 text-emerald-300"
              }`}
            >
              {entry.kind}
            </span>
            <span className="truncate text-slate-300">{entry.msg}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
