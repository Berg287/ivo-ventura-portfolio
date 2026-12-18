import { useState } from 'react';
import { IntroCurtain } from './components/IntroCurtain';
import { HeroDepth } from './components/HeroDepth';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { AboutSection } from './components/AboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { LightboxModal } from './components/LightboxModal';
import { FooterCta } from './components/FooterCta';
import type { PortfolioItem } from './data/portfolio';

export function App() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  return (
    <>
      <IntroCurtain />
      <main>
        <HeroDepth />
        <ServicesSection />
        <BeforeAfterSection />
        <AboutSection />
        <PortfolioSection onSelectItem={setSelectedItem} />
      </main>
      <FooterCta />
      <LightboxModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}

export default App;
