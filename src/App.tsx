/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SiteContentProvider, useSiteContent } from './context/SiteContentContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { StandardsAndProofSection } from './components/StandardsAndProofSection';
import { FacilitySectorsSection } from './components/FacilitySectorsSection';
import { BookingAndFaqSection } from './components/BookingAndFaqSection';
import { Footer } from './components/Footer';
import { SiteEditorDrawer } from './components/SiteEditorDrawer';

function SiteShell() {
  const { content } = useSiteContent();
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    content.modules[0]?.id || ''
  );
  const [selectedSectorId, setSelectedSectorId] = useState<string>(
    content.sectors[0]?.id || ''
  );

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectModuleForDemo = (moduleId: string) => {
    setSelectedModuleId(moduleId);
    scrollToBooking();
  };

  const handleSelectSector = (sectorId: string) => {
    setSelectedSectorId(sectorId);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFB] text-[#0C1F2E]">
      <Navbar onBookClick={scrollToBooking} />

      <main className="flex-1">
        <HeroSection onPrimaryCta={scrollToBooking} />
        <ServicesSection onSelectModuleForDemo={handleSelectModuleForDemo} />
        <StandardsAndProofSection />
        <FacilitySectorsSection onSelectSector={handleSelectSector} />
        <BookingAndFaqSection
          selectedModuleId={selectedModuleId}
          selectedSectorId={selectedSectorId}
        />
      </main>

      <Footer />
      <SiteEditorDrawer />
    </div>
  );
}

export default function App() {
  return (
    <SiteContentProvider>
      <SiteShell />
    </SiteContentProvider>
  );
}
