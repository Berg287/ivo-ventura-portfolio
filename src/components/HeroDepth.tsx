import { useRef } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../data/portfolio';

/**
 * Path A Hero: full-bleed 3D multi-plane depth parallax reacting to pointer movement.
 * Falls back cleanly to single-layer depth when foregroundCutoutUrl is omitted.
 */
export function HeroDepth() {
  const bgRef = useRef<HTMLDivElement>(null);
  const subjectRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;

    if (bgRef.current) {
      bgRef.current.style.transform = `scale(1.06) translate3d(${-x * 16}px, ${-y * 12}px, 0)`;
    }
    if (subjectRef.current) {
      subjectRef.current.style.transform = `translate3d(${x * 24}px, ${y * 16}px, 0)`;
    }
  };

  const handlePointerLeave = () => {
    if (bgRef.current) {
      bgRef.current.style.transform = 'scale(1.06) translate3d(0, 0, 0)';
    }
    if (subjectRef.current) {
      subjectRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const { heroMedia, brandName, handle, whatsappPhone, city } = SITE_CONFIG;

  return (
    <section
      className="hero-a"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="depth-stage" aria-hidden="true">
        <div
          ref={bgRef}
          className="depth-layer depth-bg"
          style={{ backgroundImage: `url('${heroMedia.backgroundUrl}')` }}
        />
        {heroMedia.foregroundCutoutUrl ? (
          <div
            ref={subjectRef}
            className="depth-layer depth-subject"
            style={{ backgroundImage: `url('${heroMedia.foregroundCutoutUrl}')` }}
          />
        ) : null}
      </div>
      <div className="hero-scrim" aria-hidden="true" />

      <div className="wrap">
        <header className="site-header">
          <a href="#" className="brand-link">
            <span>{brandName.toUpperCase()}</span>
            <span className="mono" style={{ color: 'var(--muted-light)' }}>
              {handle}
            </span>
          </a>
          <nav className="nav-links" aria-label="Navegação principal">
            <a href="#servicos">Serviços</a>
            <a href="#sobre">Sobre o Ivo</a>
            <a href="#portfolio">Portfólio</a>
          </nav>
        </header>
      </div>

      <div className="wrap">
        <div className="hero-a-content">
          <span className="mono" style={{ color: 'var(--accent)' }}>
            VIDEOMAKER • EDITOR • FOTÓGRAFO
          </span>
          <h1>
            O ritmo do evento, <em>em cada corte.</em>
          </h1>
          <p>
            Edição de vídeo, cobertura de festas e eventos corporativos e fotografia
            profissional em Salvador-BA.
          </p>
          <a
            href={buildWhatsAppUrl(whatsappPhone)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Pedir orçamento no WhatsApp →
          </a>
        </div>
      </div>

      <div className="wrap">
        <div className="hero-meta mono">
          <span>{city}</span>
          <span>SCROLL PARA EXPLORAR ↓</span>
        </div>
      </div>
    </section>
  );
}
