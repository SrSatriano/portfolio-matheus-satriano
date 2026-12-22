"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type LabContextValue = {
  killSwitch: boolean;
  toggleKillSwitch: () => void;
  setKillSwitch: (val: boolean) => void;
  burstTick: number;
  triggerBurst: () => void;
  toxicTick: number;
  triggerToxic: () => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  activeProtocolId: string;
  setActiveProtocolId: (id: string) => void;
  focusProtocol: (id: string) => void;
};

const LabContext = createContext<LabContextValue | null>(null);

export function LabProvider({ children }: { children: ReactNode }) {
  const [killSwitch, setKillSwitch] = useState(false);
  const [burstTick, setBurstTick] = useState(0);
  const [toxicTick, setToxicTick] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeProtocolId, setActiveProtocolId] = useState("quant-ai");

  const toggleKillSwitch = useCallback(() => setKillSwitch((v) => !v), []);
  const triggerBurst = useCallback(() => setBurstTick((n) => n + 1), []);
  const triggerToxic = useCallback(() => setToxicTick((n) => n + 1), []);

  const focusProtocol = useCallback((id: string) => {
    setActiveProtocolId(id);
    const el = document.getElementById("protocolos");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <LabContext.Provider
      value={{
        killSwitch,
        toggleKillSwitch,
        setKillSwitch,
        burstTick,
        triggerBurst,
        toxicTick,
        triggerToxic,
        paletteOpen,
        setPaletteOpen,
        activeProtocolId,
        setActiveProtocolId,
        focusProtocol,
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
