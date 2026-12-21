import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { PortfolioItem } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface ReelStripSectionProps {
  items: PortfolioItem[];
  onSelectItem: (item: PortfolioItem) => void;
}

/**
 * Faixa horizontal controlada pelo scroll exibindo os frames reais do @ivodomkt
 * sempre ordenados da postagem mais recente para a mais antiga.
 */
export function ReelStripSection({ items, onSelectItem }: ReelStripSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 15%',
          end: () => `+=${Math.max(500, getScrollAmount())}`,
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [items.length]);

  return (
    <section id="reel" ref={sectionRef} className="rw-strip-section">
      <div className="wrap rw-strip-head">
        <h2>Frames reais do @ivodomkt</h2>
        <p>
          Ordenados da publicação mais recente para a mais antiga. Role para percorrer ou clique
          para assistir.
        </p>
      </div>

      <div className="rw-strip-viewport">
        <div ref={trackRef} className="rw-strip-track">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className="rw-strip-card"
              onClick={() => onSelectItem(item)}
              aria-label={`Assistir ${item.title}`}
            >
              {item.videoUrl ? (
                <video
                  src={item.videoUrl}
                  poster={item.coverUrl}
                  muted
                  loop
                  playsInline
                  autoPlay
                  preload="metadata"
                />
              ) : (
                <img src={item.coverUrl} alt={item.title} loading="lazy" />
              )}
              <div className="rw-strip-overlay">
                <span className="rw-micro">{item.badge}</span>
                <span className="rw-strip-title">{item.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
