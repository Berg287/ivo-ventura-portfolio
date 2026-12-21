import { useEffect, useRef, useState } from 'react';
import { filterPortfolio } from '../data/portfolio';
import type { PortfolioCategory, PortfolioItem } from '../data/portfolio';

interface PortfolioSectionProps {
  items: PortfolioItem[];
  onSelectItem: (item: PortfolioItem) => void;
}

const TABS: Array<{ id: PortfolioCategory | 'all'; label: string }> = [
  { id: 'all', label: 'Todos' },
  { id: 'edicao', label: 'Edição de Vídeo' },
  { id: 'eventos', label: 'Festas e Corporativos' },
  { id: 'foto', label: 'Fotografia' },
];

/**
 * Reproduz o vídeo inline em loop silencioso quando visível na tela,
 * pausando automaticamente fora da viewport para manter 60fps no celular.
 */
function InlineVideoCardMedia({ item }: { item: PortfolioItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !item.videoUrl) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [item.videoUrl]);

  if (item.videoUrl) {
    return (
      <video
        ref={videoRef}
        src={item.videoUrl}
        poster={item.coverUrl}
        muted
        loop
        playsInline
        preload="metadata"
        className="rw-card-video"
      />
    );
  }

  return <img src={item.coverUrl} alt={item.title} loading="lazy" />;
}

/**
 * Arquivo completo do @ivodomkt em grid editorial assimétrico (Runway)
 * com reprodução inline de vídeos e abas deslizantes usando clip-path (Emil Kowalski).
 */
export function PortfolioSection({ items, onSelectItem }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | 'all'>('all');
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [clipInset, setClipInset] = useState('inset(0 75% 0 0 round 4px)');

  useEffect(() => {
    const updateClip = () => {
      const container = containerRef.current;
      const idx = TABS.findIndex((t) => t.id === activeCategory);
      const activeBtn = btnRefs.current[idx];
      if (!container || !activeBtn) return;

      const cRect = container.getBoundingClientRect();
      const bRect = activeBtn.getBoundingClientRect();
      if (cRect.width === 0) return;

      const leftPct = ((bRect.left - cRect.left) / cRect.width) * 100;
      const rightPct = ((cRect.right - bRect.right) / cRect.width) * 100;
      setClipInset(
        `inset(0 ${Math.max(0, rightPct).toFixed(2)}% 0 ${Math.max(0, leftPct).toFixed(2)}% round 4px)`
      );
    };

    updateClip();
    window.addEventListener('resize', updateClip);
    return () => window.removeEventListener('resize', updateClip);
  }, [activeCategory]);

  const visibleItems = filterPortfolio(items, activeCategory);

  return (
    <section id="portfolio" className="rw-portfolio">
      <div className="wrap">
        <div className="rw-portfolio-head">
          <h2>Arquivo completo</h2>

          <div
            ref={containerRef}
            className="clip-tabs-wrap"
            role="group"
            aria-label="Filtrar portfólio por categoria"
          >
            <div className="clip-tabs-row">
              {TABS.map((tab, idx) => (
                <button
                  key={tab.id}
                  ref={(el) => {
                    btnRefs.current[idx] = el;
                  }}
                  type="button"
                  aria-pressed={activeCategory === tab.id}
                  className="clip-tab-btn"
                  onClick={() => setActiveCategory(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="clip-tabs-overlay" style={{ clipPath: clipInset }} aria-hidden="true">
              {TABS.map((tab) => (
                <span key={tab.id} className="clip-tab-btn is-overlay">
                  {tab.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rw-grid">
          {visibleItems.map((item, idx) => {
            const isFeatured = activeCategory === 'all' && idx < 2;
            return (
              <button
                key={item.id}
                type="button"
                className={`rw-card${isFeatured ? ' rw-card-featured' : ''}`}
                onClick={() => onSelectItem(item)}
                aria-label={`Assistir ${item.title}`}
              >
                <div className="rw-card-media">
                  <InlineVideoCardMedia item={item} />
                  <span className="rw-card-play" aria-hidden="true">
                    ▶
                  </span>
                </div>
                <div className="rw-card-info">
                  <span className="rw-micro">{item.badge}</span>
                  <h3>{item.title}</h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
