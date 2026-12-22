import { About } from "@/components/About";
import { Chapters } from "@/components/Chapters";
import { Contact } from "@/components/Contact";
import { CortaLive } from "@/components/CortaLive";
import { EcosystemShowcase } from "@/components/EcosystemShowcase";
import { EngineeringProtocols } from "@/components/EngineeringProtocols";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { FlagshipLHN } from "@/components/FlagshipLHN";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Numbers } from "@/components/Numbers";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { Stack } from "@/components/Stack";

export default function Home() {
  return (
    <>
      <a
        href="#projetos"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-ink"
      >
        Pular para os projetos
      </a>
      <Nav />
      <main>
        <ErrorBoundary sectionName="Hero">
          <Hero />
        </ErrorBoundary>
        <ErrorBoundary sectionName="Protocolos de Engenharia">
          <EngineeringProtocols />
        </ErrorBoundary>
        <ErrorBoundary sectionName="Ecossistema de Produtos">
          <EcosystemShowcase />
        </ErrorBoundary>
        <ErrorBoundary sectionName="CortaLive">
          <CortaLive />
        </ErrorBoundary>
        <ErrorBoundary sectionName="LHN Sovereign V90">
          <FlagshipLHN />
        </ErrorBoundary>
        <ErrorBoundary sectionName="Explorador de Projetos">
          <ProjectExplorer />
        </ErrorBoundary>
        <ErrorBoundary sectionName="Em Números">
          <Numbers />
        </ErrorBoundary>
        <ErrorBoundary sectionName="Capítulos">
          <Chapters />
        </ErrorBoundary>
        <ErrorBoundary sectionName="Sobre">
          <About />
        </ErrorBoundary>
        <ErrorBoundary sectionName="Stack">
          <Stack />
        </ErrorBoundary>
        <ErrorBoundary sectionName="Contato">
          <Contact />
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
