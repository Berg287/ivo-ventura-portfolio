import { useState } from 'react';
import { PORTFOLIO_ITEMS, filterPortfolio } from '../data/portfolio';
import type { PortfolioCategory, PortfolioItem } from '../data/portfolio';

interface PortfolioSectionProps {
  onSelectItem: (item: PortfolioItem) => void;
}

const TABS: Array<{ id: PortfolioCategory | 'all'; label: string }> = [
  { id: 'all', label: 'Todos' },
  { id: 'edicao', label: 'Edição de Vídeo' },
  { id: 'eventos', label: 'Festas e Corporativos' },
  { id: 'foto', label: 'Fotografia' },
];

/**
 * Runway-style photographic portfolio grid:
 * real @ivodomkt Reel thumbnails where the image IS the card.
 */
export function PortfolioSection({ onSelectItem }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | 'all'>('all');
  const visibleItems = filterPortfolio(PORTFOLIO_ITEMS, activeCategory);

  return (
    <section id="portfolio" className="rw-portfolio">
      <div className="wrap">
        <div className="rw-portfolio-head">
          <h2>Arquivo completo.</h2>
          <div className="rw-tabs" role="group" aria-label="Filtrar portfólio por categoria">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={activeCategory === tab.id}
                className={`rw-tab${activeCategory === tab.id ? ' active' : ''}`}
                onClick={() => setActiveCategory(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rw-grid">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="rw-card"
              onClick={() => onSelectItem(item)}
              aria-label={`Assistir ${item.title}`}
            >
              <div className="rw-card-media">
                <img src={item.coverUrl} alt={item.title} loading="lazy" />
                <span className="rw-card-play" aria-hidden="true">
                  ▶
                </span>
              </div>
              <div className="rw-card-info">
                <span className="rw-micro">{item.badge}</span>
                <h3>{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
