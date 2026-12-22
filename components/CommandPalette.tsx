"use client";

import { Icon } from "@/components/Icon";
import { useLab } from "@/components/LabContext";
import { projects, protocols, repoUrl } from "@/data/catalog";
import { profile } from "@/data/projects";
import { MAX_SEARCH_LENGTH, normalizeSearchText } from "@/lib/catalog-contract";
import { safeExternalUrl } from "@/lib/security";
import { useEffect, useMemo, useRef, useState } from "react";

type PaletteItem = {
  id: string;
  group: "Ações do Lab" | "Protocolos AppSec" | "Módulos Open-Source";
  title: string;
  subtitle: string;
  badge: string;
  run: () => void;
};

export function CommandPalette() {
  const {
    paletteOpen,
    setPaletteOpen,
    killSwitch,
    toggleKillSwitch,
    triggerBurst,
    triggerToxic,
    focusProtocol,
  } = useLab();

  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (paletteOpen) {
      setQuery("");
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [paletteOpen]);

  const items = useMemo<PaletteItem[]>(() => {
    const actions: PaletteItem[] = [
      {
        id: "act-kill",
        group: "Ações do Lab",
        title: killSwitch ? "Desarmar Kill-Switch (Retomar Motor)" : "Acionar Kill-Switch (Fail-Closed)",
        subtitle: "Alterna estado de emergência do Matching Engine no Hero",
        badge: killSwitch ? "RE-ARM" : "HALT",
        run: () => {
          toggleKillSwitch();
          document.getElementById("lab")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "act-toxic",
        group: "Ações do Lab",
        title: "Injetar Ordem Tóxica (Simular Ataque)",
        subtitle: "Testa bloqueio do Risk Gatekeeper (NaN / Fat-Finger)",
        badge: "ABUSE",
        run: () => {
          triggerToxic();
          document.getElementById("lab")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "act-burst",
        group: "Ações do Lab",
        title: "Disparar Rajada +500 ord/s",
        subtitle: "Injeta pico de throughput no simulador de microestrutura",
        badge: "BENCH",
        run: () => {
          triggerBurst();
          document.getElementById("lab")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "act-gh",
        group: "Ações do Lab",
        title: "Abrir perfil GitHub @SrSatriano",
        subtitle: profile.github,
        badge: "EXTERNAL",
        run: () => window.open(safeExternalUrl(profile.github), "_blank", "noopener,noreferrer"),
      },
    ];

    const protoItems: PaletteItem[] = protocols.map((p) => ({
      id: `proto-${p.id}`,
      group: "Protocolos AppSec",
      title: `${p.code} · ${p.title}`,
      subtitle: p.standard,
      badge: p.snippetTitle,
      run: () => focusProtocol(p.id),
    }));

    const repoItems: PaletteItem[] = projects.map((p) => ({
      id: `repo-${p.name}`,
      group: "Módulos Open-Source",
      title: p.title,
      subtitle: `${p.lang} · ${p.metric ?? p.stack.slice(0, 3).join(" / ")}`,
      badge: p.ci ? "CI" : "MIT",
      run: () => window.open(repoUrl(p.name), "_blank", "noopener,noreferrer"),
    }));

    const all = [...actions, ...protoItems, ...repoItems];
    const q = normalizeSearchText(query);
    if (!q) return all;
    const terms = q.split(/\s+/).filter(Boolean);
    return all.filter((it) => {
      const hay = normalizeSearchText(`${it.title} ${it.subtitle} ${it.badge} ${it.group}`);
      return terms.every((t) => hay.includes(t));
    });
  }, [query, killSwitch, toggleKillSwitch, triggerBurst, triggerToxic, focusProtocol]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  useEffect(() => {
    if (!paletteOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setPaletteOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setCursor((c) => (items.length ? (c + 1) % items.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setCursor((c) => (items.length ? (c - 1 + items.length) % items.length : 0));
      } else if (e.key === "Enter" && items[cursor]) {
        e.preventDefault();
        items[cursor].run();
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [paletteOpen, items, cursor, setPaletteOpen]);

  if (!paletteOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-md"
      onClick={() => setPaletteOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-obsidian-50 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.95)]"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Icon name="search" className="h-4 w-4 text-signal-emerald" />
          <input
            ref={inputRef}
            type="text"
            maxLength={MAX_SEARCH_LENGTH}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Digite um módulo (C++, Rust, eBPF), protocolo (P-04) ou ação (kill-switch)..."
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setPaletteOpen(false)}
            className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-400 hover:text-white"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {items.length === 0 ? (
            <p className="py-10 text-center font-mono text-xs text-slate-500">
              Nenhum resultado para &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="space-y-1">
              {items.map((item, idx) => {
                const active = idx === cursor;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setCursor(idx)}
                      onClick={() => {
                        item.run();
                        setPaletteOpen(false);
                      }}
                      className={`flex w-full items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left transition ${
                        active ? "bg-signal-emerald/15 text-white" : "text-slate-300 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{item.title}</p>
                        <p className="truncate font-mono text-[11px] text-slate-500">
                          {item.group} · {item.subtitle}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                        {item.badge}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-obsidian px-4 py-2 font-mono text-[10px] text-slate-500">
          <span>↑↓ navegar · Enter executar · Esc fechar</span>
          <span>{items.length} comandos</span>
        </div>
      </div>
    </div>
  );
}
