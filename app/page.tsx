import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { CommandPalette } from "@/components/CommandPalette";
import { EngineeringBento } from "@/components/EngineeringBento";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Footer } from "@/components/Footer";
import { HeroLab } from "@/components/HeroLab";
import { LabProvider } from "@/components/LabContext";
import { ModuleRegistry } from "@/components/ModuleRegistry";
import { Nav } from "@/components/Nav";
import { ProjectDrawer } from "@/components/ProjectDrawer";
import { ProtocolWorkbench } from "@/components/ProtocolWorkbench";
import { ShortcutsModal } from "@/components/ShortcutsModal";
import { TechContact } from "@/components/TechContact";
import { TechMarquee } from "@/components/TechMarquee";

export default function Home() {
  return (
    <LabProvider>
      <a
        href="#estudos"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-lg focus:bg-signal-emerald focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-obsidian"
      >
        Pular para o conteúdo técnico
      </a>
      <Nav />
      <CommandPalette />
      <ProjectDrawer />
      <ShortcutsModal />
      <main>
        <ErrorBoundary sectionName="Hero Lab">
          <HeroLab />
        </ErrorBoundary>
        <TechMarquee />
        <ErrorBoundary sectionName="Private Systems Case Studies">
          <CaseStudiesSection />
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
        <ErrorBoundary sectionName="Ficha Técnica & Contato">
          <TechContact />
        </ErrorBoundary>
      </main>
      <Footer />
    </LabProvider>
  );
}
