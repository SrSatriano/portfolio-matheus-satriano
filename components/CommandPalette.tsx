"use client";

import { Icon } from "@/components/Icon";
import { useLab } from "@/components/LabContext";
import { caseStudies, projects, protocols } from "@/data/catalog";
import { profile } from "@/data/projects";
import { MAX_SEARCH_LENGTH, normalizeSearchText } from "@/lib/catalog-contract";
import { safeExternalUrl } from "@/lib/security";
import { useEffect, useMemo, useRef, useState } from "react";

type PaletteItem = {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  badge: string;
  run: () => void;
};

export function CommandPalette() {
  const {
    paletteOpen,
    setPaletteOpen,
    theme,
    toggleTheme,
    lang,
    toggleLang,
    killSwitch,
    toggleKillSwitch,
    triggerBurst,
    triggerToxic,
    focusProtocol,
    openDrawer,
  } = useLab();
  const pt = lang === "pt";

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
        id: "act-theme",
        group: pt ? "Ações do Lab" : "Lab Actions",
        title:
          theme === "dark"
            ? pt
              ? "Ativar Tema Claro (Swiss Technical Paper)"
              : "Switch to Light Theme (Swiss Technical Paper)"
            : pt
              ? "Ativar Tema Escuro (Obsidian Cyber-Quant)"
              : "Switch to Dark Theme (Obsidian Cyber-Quant)",
        subtitle: pt ? "Atalho rápido: tecla T" : "Quick shortcut: key T",
        badge: theme === "dark" ? "LIGHT" : "DARK",
        run: () => toggleTheme(),
      },
      {
        id: "act-lang",
        group: pt ? "Ações do Lab" : "Lab Actions",
        title: pt ? "Mudar Idioma para English (EN)" : "Switch Language to Português (PT)",
        subtitle: pt ? "Atalho rápido: tecla L" : "Quick shortcut: key L",
        badge: pt ? "EN" : "PT",
        run: () => toggleLang(),
      },
      {
        id: "act-kill",
        group: pt ? "Ações do Lab" : "Lab Actions",
        title: killSwitch
          ? pt
            ? "Desarmar Kill-Switch (Retomar Motor)"
            : "Disarm Kill-Switch (Resume Engine)"
          : pt
            ? "Acionar Kill-Switch (Fail-Closed)"
            : "Engage Kill-Switch (Fail-Closed)",
        subtitle: pt
          ? "Alterna estado de emergência do Matching Engine no Hero"
          : "Toggles emergency fail-closed state of the Hero Matching Engine",
        badge: killSwitch ? "RE-ARM" : "HALT",
        run: () => {
          toggleKillSwitch();
          document.getElementById("lab")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "act-toxic",
        group: pt ? "Ações do Lab" : "Lab Actions",
        title: pt
          ? "Injetar Ordem Tóxica (Simular Ataque)"
          : "Inject Toxic Order (Attack Simulation)",
        subtitle: pt
          ? "Testa bloqueio do Risk Gatekeeper (NaN / Fat-Finger)"
          : "Tests Risk Gatekeeper blocking (NaN / Fat-Finger)",
        badge: "ABUSE",
        run: () => {
          triggerToxic();
          document.getElementById("lab")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "act-burst",
        group: pt ? "Ações do Lab" : "Lab Actions",
        title: pt ? "Disparar Rajada +500 ord/s" : "Trigger +500 ord/s Burst",
        subtitle: pt
          ? "Injeta pico de throughput no simulador de microestrutura"
          : "Injects throughput spike into the microstructure simulator",
        badge: "BENCH",
        run: () => {
          triggerBurst();
          document.getElementById("lab")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "act-gh",
        group: pt ? "Ações do Lab" : "Lab Actions",
        title: pt ? "Abrir perfil GitHub @SrSatriano" : "Open GitHub Profile @SrSatriano",
        subtitle: profile.github,
        badge: "EXTERNAL",
        run: () => window.open(safeExternalUrl(profile.github), "_blank", "noopener,noreferrer"),
      },
    ];

    const caseItems: PaletteItem[] = caseStudies.map((cs) => ({
      id: `case-${cs.id}`,
      group: pt ? "Dossiês Privados (Escopo)" : "Private Core Scopes",
      title: `${cs.code} · ${cs.title}`,
      subtitle: `${cs.domain} · ${cs.metrics.join(" · ")}`,
      badge: "PRIVATE SCOPE",
      run: () => openDrawer({ kind: "case-study", data: cs }),
    }));

    const protoItems: PaletteItem[] = protocols.map((p) => ({
      id: `proto-${p.id}`,
      group: pt ? "Protocolos AppSec" : "AppSec Protocols",
      title: `${p.code} · ${p.title}`,
      subtitle: p.standard,
      badge: p.snippetTitle,
      run: () => focusProtocol(p.id),
    }));

    const repoItems: PaletteItem[] = projects.map((p) => ({
      id: `repo-${p.name}`,
      group: pt ? "Módulos Open-Source (MIT)" : "Open-Source Modules (MIT)",
      title: p.title,
      subtitle: `${p.lang} · ${p.metric ?? p.stack.slice(0, 3).join(" / ")}`,
      badge: p.ci ? "CI" : "MIT",
      run: () => openDrawer({ kind: "module", data: p }),
    }));

    const all = [...actions, ...caseItems, ...protoItems, ...repoItems];
    const q = normalizeSearchText(query);
    if (!q) return all;
    const terms = q.split(/\s+/).filter(Boolean);
    return all.filter((it) => {
      const hay = normalizeSearchText(`${it.title} ${it.subtitle} ${it.badge} ${it.group}`);
      return terms.every((t) => hay.includes(t));
    });
  }, [
    query,
    pt,
    theme,
    toggleTheme,
    toggleLang,
    killSwitch,
    toggleKillSwitch,
    triggerBurst,
    triggerToxic,
    focusProtocol,
    openDrawer,
  ]);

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
            placeholder={
              pt
                ? "Buscar dossiê (CS-01), módulo (C++, Rust, eBPF), protocolo (P-04) ou ação..."
                : "Search case study (CS-01), module (C++, Rust, eBPF), protocol (P-04), or action..."
            }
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
              {pt ? `Nenhum resultado para "${query}".` : `No results for "${query}".`}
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
          <span>
            {pt
              ? "↑↓ navegar · Enter executar · Esc fechar"
              : "↑↓ navigate · Enter run · Esc close"}
          </span>
          <span>
            {items.length} {pt ? "comandos" : "commands"}
          </span>
        </div>
      </div>
    </div>
  );
}
