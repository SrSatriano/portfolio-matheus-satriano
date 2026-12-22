"use client";

import { Icon } from "@/components/Icon";
import { useLab } from "@/components/LabContext";
import { useEffect, useState } from "react";

const SHORTCUTS = [
  { keys: ["Ctrl", "K"], pt: "Abrir Command Palette (buscar módulos, protocolos e ações)", en: "Open Command Palette (search modules, protocols & actions)" },
  { keys: ["?"], pt: "Abrir / fechar este guia de atalhos", en: "Open / close this shortcuts guide" },
  { keys: ["T"], pt: "Alternar tema Dark (Obsidian) / Light (Technical Paper)", en: "Toggle Dark (Obsidian) / Light (Technical Paper) theme" },
  { keys: ["L"], pt: "Alternar idioma Português (PT) / English (EN)", en: "Toggle Portuguese (PT) / English (EN) language" },
  { keys: ["Esc"], pt: "Fechar Command Palette, Dossiê ou Modal ativo", en: "Close active Command Palette, Drawer, or Modal" },
];

export function ShortcutsModal() {
  const { shortcutsOpen, setShortcutsOpen, lang } = useLab();
  const [showTop, setShowTop] = useState(false);
  const pt = lang === "pt";

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Controles flutuantes discretos no canto inferior direito (estilo Vinicius / Miras) */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setShortcutsOpen(true)}
          aria-label={pt ? "Atalhos de teclado" : "Keyboard shortcuts"}
          title={pt ? "Atalhos de teclado (?)" : "Keyboard shortcuts (?)"}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-obsidian-50/90 font-mono text-sm font-bold text-slate-300 shadow-lg backdrop-blur-md transition hover:border-signal-emerald/60 hover:text-emerald-300"
        >
          ?
        </button>

        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={pt ? "Voltar ao topo" : "Back to top"}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-signal-emerald/40 bg-obsidian-50/90 font-mono text-sm font-bold text-emerald-300 shadow-lg backdrop-blur-md transition hover:bg-signal-emerald/20"
          >
            ↑
          </button>
        )}
      </div>

      {shortcutsOpen && (
        <div
          className="fixed inset-0 z-[115] flex items-center justify-center bg-black/75 px-4 backdrop-blur-md"
          onClick={() => setShortcutsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={pt ? "Atalhos de teclado" : "Keyboard shortcuts"}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-obsidian-50 p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-signal-emerald">
                  Power-User UX
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {pt ? "Atalhos de Teclado" : "Keyboard Shortcuts"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShortcutsOpen(false)}
                aria-label="Fechar"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-slate-400 hover:text-white"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>

            <ul className="mt-4 divide-y divide-white/10">
              {SHORTCUTS.map((s) => (
                <li key={s.keys.join("+")} className="flex items-center justify-between gap-4 py-3">
                  <span className="text-xs text-slate-300 sm:text-sm">{pt ? s.pt : s.en}</span>
                  <span className="flex shrink-0 items-center gap-1">
                    {s.keys.map((k) => (
                      <kbd
                        key={k}
                        className="rounded-md border border-white/15 bg-obsidian px-2 py-1 font-mono text-[11px] font-bold text-white"
                      >
                        {k}
                      </kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
