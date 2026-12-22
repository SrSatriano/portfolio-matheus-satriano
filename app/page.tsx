import { CommandPalette } from "@/components/CommandPalette";
import { EngineeringBento } from "@/components/EngineeringBento";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Footer } from "@/components/Footer";
import { HeroLab } from "@/components/HeroLab";
import { LabProvider } from "@/components/LabContext";
import { ModuleRegistry } from "@/components/ModuleRegistry";
import { Nav } from "@/components/Nav";
import { ProtocolWorkbench } from "@/components/ProtocolWorkbench";
import { TechContact } from "@/components/TechContact";

export default function Home() {
  return (
    <LabProvider>
      <a
        href="#modulos"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-lg focus:bg-signal-emerald focus:px-4 py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-obsidian"
      >
        Pular para os módulos
      </a>
      <Nav />
      <CommandPalette />
      <main>
        <ErrorBoundary sectionName="Hero Lab">
          <HeroLab />
        </ErrorBoundary>
        <ErrorBoundary sectionName="Security & Governance Workbench">
          <ProtocolWorkbench />
        </ErrorBoundary>
        <ErrorBoundary sectionName="Interactive Engineering Bento">
          <EngineeringBento />
        </ErrorBoundary>
        <ErrorBoundary sectionName="Open-Source Module Registry">
          <ModuleRegistry />
        </ErrorBoundary>
        <ErrorBoundary sectionName="Contato Técnico">
          <TechContact />
        </ErrorBoundary>
      </main>
      <Footer />
    </LabProvider>
  );
}
