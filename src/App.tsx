import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IntroCurtain } from './components/IntroCurtain';
import { HeroDepth } from './components/HeroDepth';
import { ScrollStorySection } from './components/ScrollStorySection';
import { AboutSection } from './components/AboutSection';
import { ReelStripSection } from './components/ReelStripSection';
import { PortfolioSection } from './components/PortfolioSection';
import { LightboxModal } from './components/LightboxModal';
import { FooterCta } from './components/FooterCta';
import { PORTFOLIO_ITEMS } from './data/portfolio';
import type { PortfolioItem } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [introReplayKey, setIntroReplayKey] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToPosition = useCallback((targetY: number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 0.75 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'auto' });
    }
  }, []);

  const handleSelectProjectId = useCallback((projectId: string) => {
    const found = PORTFOLIO_ITEMS.find((p) => p.id === projectId);
    if (found) setSelectedItem(found);
  }, []);

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <IntroCurtain replayKey={introReplayKey} />
      <main id="conteudo">
        <HeroDepth
          onReplayIntro={() => setIntroReplayKey((k) => k + 1)}
          onSelectProjectId={handleSelectProjectId}
        />
        <ScrollStorySection onScrollTo={scrollToPosition} />
        <AboutSection />
        <ReelStripSection onSelectItem={setSelectedItem} />
        <PortfolioSection onSelectItem={setSelectedItem} />
      </main>
      <FooterCta />
      <LightboxModal
        item={selectedItem}
        items={PORTFOLIO_ITEMS}
        onSelectItem={setSelectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </>
  );
}

export default App;
