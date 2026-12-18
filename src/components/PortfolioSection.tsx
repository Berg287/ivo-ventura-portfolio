import { useState } from 'react';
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
 * Clean masonry/mixed-aspect-ratio portfolio grid with tactile filter tabs.
 */
export function PortfolioSection({ onSelectItem }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | 'all'>('all');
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
              PORTFÓLIO SELECIONADO
            </span>
            <h2>Trabalhos recentes.</h2>
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="Filtrar portfólio por categoria">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === tab.id}
              className={`tab-btn${activeCategory === tab.id ? ' active' : ''}`}
              onClick={() => setActiveCategory(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="work-tile"
              style={{ aspectRatio: item.aspectRatio }}
              onClick={() => onSelectItem(item)}
              aria-label={`Abrir ${item.title}`}
            >
              <img src={item.coverUrl} alt={item.title} loading="lazy" />
              <span className="mono work-pill">{item.badge}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
