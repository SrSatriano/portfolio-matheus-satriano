"use client";

import { Icon } from "@/components/Icon";
import { useLab } from "@/components/LabContext";
import { profile } from "@/data/projects";
import { safeExternalUrl } from "@/lib/security";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "#lab", pt: "Lab", en: "Lab" },
  { href: "#estudos", pt: "Estudos", en: "Cases" },
  { href: "#protocolos", pt: "Protocolos", en: "Protocols" },
  { href: "#arquitetura", pt: "Arquitetura", en: "Architecture" },
  { href: "#modulos", pt: "Módulos", en: "Modules" },
  { href: "#contato", pt: "Contato", en: "Contact" },
];

export function Nav() {
  const { killSwitch, setPaletteOpen, theme, toggleTheme, lang, toggleLang } = useLab();
  const pt = lang === "pt";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-obsidian/88 backdrop-blur-xl"
          : "bg-gradient-to-b from-obsidian/90 to-transparent"
      }`}
    >
      <nav
        aria-label={pt ? "Principal" : "Primary"}
        className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-3.5"
      >
        <a
          href="#lab"
          className="flex shrink-0 items-center gap-3 font-display text-base font-extrabold tracking-tight text-white"
        >
          <span>
            MRS<span className="text-signal-emerald">.</span>
          </span>
          <span
            className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider sm:inline-flex ${
              killSwitch
                ? "border-signal-rose/50 bg-signal-rose/15 text-rose-300"
                : "border-white/10 bg-white/[0.04] text-slate-300"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                killSwitch ? "bg-signal-rose" : "bg-signal-emerald"
              }`}
              aria-hidden
            />
            {killSwitch ? "HALTED" : "ARMED"}
          </span>
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-xs uppercase tracking-wider text-slate-400 transition hover:text-white"
              >
                {pt ? l.pt : l.en}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={pt ? "Mudar idioma para inglês (L)" : "Switch language to Portuguese (L)"}
            title={pt ? "Alternar PT / EN (atalho L)" : "Toggle PT / EN (shortcut L)"}
            className="inline-flex h-8 items-center rounded-lg border border-white/12 bg-obsidian-100/90 px-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300 transition hover:border-signal-emerald/55 hover:text-white"
          >
            <span className={pt ? "text-emerald-300" : "text-slate-500"}>PT</span>
            <span className="mx-1 text-slate-500">/</span>
            <span className={!pt ? "text-emerald-300" : "text-slate-500"}>EN</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? pt
                  ? "Ativar tema claro (T)"
                  : "Switch to light theme (T)"
                : pt
                  ? "Ativar tema escuro (T)"
                  : "Switch to dark theme (T)"
            }
            title={pt ? "Alternar tema Dark / Light (atalho T)" : "Toggle Dark / Light theme (shortcut T)"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-obsidian-100/90 text-slate-300 transition hover:border-signal-emerald/55 hover:text-emerald-300"
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label={pt ? "Abrir Command Palette" : "Open Command Palette"}
            className="inline-flex h-8 items-center gap-2 rounded-lg border border-white/12 bg-obsidian-100/90 px-2.5 font-mono text-xs text-slate-300 transition hover:border-signal-emerald/55 hover:text-white"
          >
            <Icon name="search" className="h-3.5 w-3.5 text-slate-400" />
            <span className="hidden sm:inline">{pt ? "Buscar" : "Search"}</span>
            <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 text-[10px] text-slate-400">
              ⌘K
            </kbd>
          </button>

          <a
            href={safeExternalUrl(profile.github)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-8 items-center rounded-lg border border-signal-emerald/40 bg-signal-emerald/10 px-3 font-mono text-xs font-semibold text-emerald-300 transition hover:bg-signal-emerald/20 sm:inline-flex"
          >
            GitHub
          </a>

          <button
            type="button"
            className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/15 text-white lg:hidden"
            aria-expanded={open}
            aria-label={open ? (pt ? "Fechar menu" : "Close menu") : pt ? "Abrir menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`h-0.5 w-4 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-4 bg-current transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-4 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-obsidian/95 lg:hidden">
          <ul className="flex flex-col gap-1 px-6 py-5">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 font-display text-base font-semibold text-white"
                >
                  {pt ? l.pt : l.en}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
