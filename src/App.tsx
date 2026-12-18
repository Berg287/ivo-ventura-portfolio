import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IntroCurtain } from './components/IntroCurtain';
import { HeroDepth } from './components/HeroDepth';
import { ReelStripSection } from './components/ReelStripSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { PortfolioSection } from './components/PortfolioSection';
import { LightboxModal } from './components/LightboxModal';
import { FooterCta } from './components/FooterCta';
import type { PortfolioItem } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  // Single-clock Lenis smooth scroll synced to GSAP ticker (disabled under reduced motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <IntroCurtain />
      <main>
        <HeroDepth />
        <ReelStripSection onSelectItem={setSelectedItem} />
        <ServicesSection />
        <AboutSection />
        <BeforeAfterSection />
        <PortfolioSection onSelectItem={setSelectedItem} />
      </main>
      <FooterCta />
      <LightboxModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}

export default App;
