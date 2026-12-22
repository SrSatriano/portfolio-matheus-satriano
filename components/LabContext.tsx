"use client";

import type { CaseStudy, Project } from "@/data/catalog";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type ThemeMode = "dark" | "light";
export type LangMode = "pt" | "en";

export type DrawerPayload =
  | { kind: "case-study"; data: CaseStudy }
  | { kind: "module"; data: Project }
  | null;

type LabContextValue = {
  theme: ThemeMode;
  toggleTheme: () => void;
  lang: LangMode;
  toggleLang: () => void;
  killSwitch: boolean;
  toggleKillSwitch: () => void;
  burstTick: number;
  triggerBurst: () => void;
  toxicTick: number;
  triggerToxic: () => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  shortcutsOpen: boolean;
  setShortcutsOpen: (open: boolean) => void;
  activeProtocolId: string;
  setActiveProtocolId: (id: string) => void;
  focusProtocol: (id: string) => void;
  drawer: DrawerPayload;
  openDrawer: (payload: DrawerPayload) => void;
  closeDrawer: () => void;
};

const LabContext = createContext<LabContextValue | null>(null);

export function LabProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [lang, setLang] = useState<LangMode>("pt");
  const [killSwitch, setKillSwitch] = useState(false);
  const [burstTick, setBurstTick] = useState(0);
  const [toxicTick, setToxicTick] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [activeProtocolId, setActiveProtocolId] = useState("quant-ai");
  const [drawer, setDrawer] = useState<DrawerPayload>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  const toggleLang = useCallback(() => {
    setLang((l) => (l === "pt" ? "en" : "pt"));
  }, []);

  const toggleKillSwitch = useCallback(() => setKillSwitch((v) => !v), []);
  const triggerBurst = useCallback(() => setBurstTick((n) => n + 1), []);
  const triggerToxic = useCallback(() => setToxicTick((n) => n + 1), []);
  const openDrawer = useCallback((payload: DrawerPayload) => setDrawer(payload), []);
  const closeDrawer = useCallback(() => setDrawer(null), []);

  const focusProtocol = useCallback((id: string) => {
    setActiveProtocolId(id);
    const el = document.getElementById("protocolos");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setShortcutsOpen(false);
        setPaletteOpen((open) => !open);
        return;
      }

      if (e.key === "Escape") {
        if (paletteOpen) setPaletteOpen(false);
        else if (shortcutsOpen) setShortcutsOpen(false);
        else if (drawer) setDrawer(null);
        return;
      }

      if (typing || paletteOpen || shortcutsOpen || drawer) return;

      if (e.key === "?") {
        e.preventDefault();
        setShortcutsOpen(true);
      } else if (e.key.toLowerCase() === "t" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        toggleTheme();
      } else if (e.key.toLowerCase() === "l" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        toggleLang();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [paletteOpen, shortcutsOpen, drawer, toggleTheme, toggleLang]);

  return (
    <LabContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        toggleLang,
        killSwitch,
        toggleKillSwitch,
        burstTick,
        triggerBurst,
        toxicTick,
        triggerToxic,
        paletteOpen,
        setPaletteOpen,
        shortcutsOpen,
        setShortcutsOpen,
        activeProtocolId,
        setActiveProtocolId,
        focusProtocol,
        drawer,
        openDrawer,
        closeDrawer,
      }}
    >
      {children}
    </LabContext.Provider>
  );
}

export function useLab() {
  const ctx = useContext(LabContext);
  if (!ctx) throw new Error("useLab deve ser usado dentro de LabProvider");
  return ctx;
}
