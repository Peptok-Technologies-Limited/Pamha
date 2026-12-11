/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PageId } from './types/pamha';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/home/HeroSection';
import { ProblemSection } from './components/home/ProblemSection';
import { ModuleCards } from './components/home/ModuleCards';
import { ArchitectureDiagram } from './components/home/ArchitectureDiagram';
import { PlatformIndependenceSection } from './components/home/PlatformIndependenceSection';
import { UseCasesSection } from './components/home/UseCasesSection';
import { PeptokReferenceSection } from './components/home/PeptokReferenceSection';
import { ClosingCtaSection } from './components/home/ClosingCtaSection';
import { PlatformView } from './components/platform/PlatformView';
import { TechnologyView } from './components/technology/TechnologyView';
import { SolutionsView } from './components/solutions/SolutionsView';
import { DevelopersView } from './components/developers/DevelopersView';
import { PricingView } from './components/pricing/PricingView';
import { EnterpriseView } from './components/enterprise/EnterpriseView';
import { InvestorsView } from './components/investors/InvestorsView';
import { AboutView } from './components/about/AboutView';
import { ContactView } from './components/contact/ContactView';
import { DocsModal } from './components/docs/DocsModal';
import { TrustSafetyView } from './components/trust/TrustSafetyView';
import { ResourcesView } from './components/resources/ResourcesView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    const hash = window.location.hash.replace('#', '') as PageId;
    const validPages: PageId[] = ['home', 'platform', 'technology', 'solutions', 'developers', 'pricing', 'trust', 'resources', 'enterprise', 'investors', 'about', 'contact'];
    return validPages.includes(hash) ? hash : 'home';
  });

  const [isDocsOpen, setIsDocsOpen] = useState(false);
  const [activeSandboxModule, setActiveSandboxModule] = useState<string>('converse');

  // Sync hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      const validPages: PageId[] = ['home', 'platform', 'technology', 'solutions', 'developers', 'pricing', 'trust', 'resources', 'enterprise', 'investors', 'about', 'contact'];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreModuleInDevs = (moduleId: string) => {
    setActiveSandboxModule(moduleId);
    handleNavigate('developers');
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 flex flex-col font-sans">
      
      {/* Top Navigation Bar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenDocs={() => setIsDocsOpen(true)}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <div>
            <HeroSection onNavigate={handleNavigate} />
            <ProblemSection onNavigate={handleNavigate} />
            <ModuleCards 
              onNavigate={handleNavigate} 
              onExploreModuleInDevs={handleExploreModuleInDevs} 
            />
            <ArchitectureDiagram onNavigate={handleNavigate} />
            <PlatformIndependenceSection onNavigate={handleNavigate} />
            <UseCasesSection onNavigate={handleNavigate} />
            <PeptokReferenceSection onNavigate={handleNavigate} />
            <ClosingCtaSection onNavigate={handleNavigate} />
          </div>
        )}

        {currentPage === 'platform' && (
          <PlatformView onNavigate={handleNavigate} />
        )}

        {currentPage === 'technology' && (
          <TechnologyView onNavigate={handleNavigate} />
        )}

        {currentPage === 'solutions' && (
          <SolutionsView onNavigate={handleNavigate} />
        )}

        {currentPage === 'developers' && (
          <DevelopersView 
            onNavigate={handleNavigate} 
            initialModuleId={activeSandboxModule}
            onOpenDocs={() => setIsDocsOpen(true)}
          />
        )}

        {currentPage === 'pricing' && (
          <PricingView onNavigate={handleNavigate} />
        )}
        {currentPage === 'trust' && (
          <TrustSafetyView onNavigate={handleNavigate} />
        )}
        {currentPage === 'resources' && (
          <ResourcesView onNavigate={handleNavigate} />
        )}

        {currentPage === 'enterprise' && (
          <EnterpriseView onNavigate={handleNavigate} />
        )}

        {currentPage === 'investors' && (
          <InvestorsView onNavigate={handleNavigate} />
        )}

        {currentPage === 'about' && (
          <AboutView onNavigate={handleNavigate} />
        )}

        {currentPage === 'contact' && (
          <ContactView onNavigate={handleNavigate} />
        )}
      </main>

      {/* Corporate Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenDocs={() => setIsDocsOpen(true)}
      />

      {/* Documentation Modal */}
      <DocsModal
        isOpen={isDocsOpen}
        onClose={() => setIsDocsOpen(false)}
      />

    </div>
  );
}
