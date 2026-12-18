import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { PORTFOLIO_ITEMS, filterPortfolio } from '../data/portfolio';
import type { PortfolioCategory, PortfolioItem } from '../data/portfolio';

interface PortfolioSectionProps {
  onSelectItem: (item: PortfolioItem) => void;
}

const TABS: Array<{ id: PortfolioCategory | 'all'; label: string }> = [
  { id: 'all', label: 'Todos' },
  { id: 'edicao', label: 'Edição de Vídeo' },
  { id: 'eventos', label: 'Festas & Corporativos' },
  { id: 'foto', label: 'Fotografia' },
];

/**
 * Portfólio real do @ivodomkt com filtros táteis, reveal em clip-path e tilt 3D no hover.
 */
export function PortfolioSection({ onSelectItem }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | 'all'>('all');
  const [revealed, setRevealed] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleTileMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
  };

  const handleTileLeave = (e: ReactPointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0)';
  };

  const visibleItems = filterPortfolio(PORTFOLIO_ITEMS, activeCategory);

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="wrap">
        <div className="section-header" style={{ marginBottom: 28 }}>
          <div>
            <span
              className="mono"
              style={{ color: 'var(--accent)', display: 'block', marginBottom: 8 }}
            >
              PORTFÓLIO REAL • @IVODOMKT
            </span>
            <h2>Trabalhos publicados no Instagram.</h2>
          </div>
          <p style={{ maxWidth: 340, color: 'var(--muted-light)', fontSize: 14 }}>
            Clique em qualquer projeto para assistir ao Reel original direto aqui na página.
          </p>
        </div>

        <div className="tabs" role="group" aria-label="Filtrar portfólio por categoria">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeCategory === tab.id}
              className={`tab-btn${activeCategory === tab.id ? ' active' : ''}`}
              onClick={() => setActiveCategory(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div ref={gridRef} className={`portfolio-grid-3d${revealed ? ' is-revealed' : ''}`}>
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="work-tile-3d"
              style={{
                aspectRatio: item.aspectRatio,
                transitionDelay: `${idx * 45}ms`,
              }}
              onPointerMove={handleTileMove}
              onPointerLeave={handleTileLeave}
              onClick={() => onSelectItem(item)}
              aria-label={`Assistir ${item.title}`}
            >
              <div className="work-bg" style={{ background: item.accentGradient }} />
              <img src={item.coverUrl} alt={item.title} className="work-cover-blend" loading="lazy" />
              <div className="work-tile-overlay">
                <div className="work-tile-top">
                  <span className="mono work-pill">{item.badge}</span>
                  <span className="work-play" aria-hidden="true">
                    ▶
                  </span>
                </div>
                <div>
                  <h3 className="work-title">{item.title}</h3>
                  <p className="work-sub">{item.subtitle}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
