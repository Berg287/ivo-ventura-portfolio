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
import { PORTFOLIO_ITEMS, sortPortfolioByDateDesc } from './data/portfolio';
import type { PortfolioItem } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(() =>
    sortPortfolioByDateDesc(PORTFOLIO_ITEMS)
  );
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [introReplayKey, setIntroReplayKey] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  // Carrega feed automatizado do Instagram (/data/instagram-feed.json) em ordem mais recente -> mais antiga
  useEffect(() => {
    let active = true;
    fetch('/data/instagram-feed.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PortfolioItem[] | null) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        setPortfolioItems(sortPortfolioByDateDesc(data));
      })
      .catch(() => {
        // Mantém fallback estático silenciosamente caso o JSON não esteja disponível
      });
    return () => {
      active = false;
    };
  }, []);

  // Single-clock Lenis smooth scroll + interceptação suave de âncoras internas (sem teleporte)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let onTick: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      onTick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    }

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const smoothScrollToY = (targetY: number) => {
      const clampedY = Math.max(0, Math.round(targetY));
      const distance = Math.abs(clampedY - window.scrollY);
      const duration = Math.min(1.65, Math.max(0.75, distance / 2400));

      if (lenisRef.current) {
        lenisRef.current.scrollTo(clampedY, {
          duration,
          easing: easeInOutCubic,
          force: true,
        });
      } else {
        window.scrollTo({
          top: clampedY,
          behavior: prefersReduced ? 'auto' : 'smooth',
        });
      }
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash) return;

      if (hash === '#') {
        e.preventDefault();
        smoothScrollToY(0);
        return;
      }

      const targetEl = document.querySelector<HTMLElement>(hash);
      if (!targetEl) return;

      e.preventDefault();

      // Para seções pinadas pelo GSAP (#timeline), usa o start exato do ScrollTrigger
      let targetY = targetEl.getBoundingClientRect().top + window.scrollY;
      if (hash === '#timeline') {
        const pinTrigger = ScrollTrigger.getById('timeline-pin');
        if (pinTrigger) {
          targetY = pinTrigger.start;
        }
      }

      smoothScrollToY(targetY);
      window.history.pushState(null, '', hash);
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      if (onTick) gsap.ticker.remove(onTick);
      lenis?.destroy();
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

  const handleSelectProjectId = useCallback(
    (projectId: string) => {
      const found = portfolioItems.find((p) => p.id === projectId);
      if (found) setSelectedItem(found);
    },
    [portfolioItems]
  );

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
        <ReelStripSection items={portfolioItems} onSelectItem={setSelectedItem} />
        <PortfolioSection items={portfolioItems} onSelectItem={setSelectedItem} />
      </main>
      <FooterCta />
      <LightboxModal
        item={selectedItem}
        items={portfolioItems}
        onSelectItem={setSelectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </>
  );
}

export default App;
