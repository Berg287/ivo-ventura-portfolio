import { useRef } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../data/portfolio';

/**
 * Hero 3D interativo com a imagem real do Ivo Ventura em primeiro plano,
 * camadas com translateZ(24px / 44px) e brilho especular reativo ao mouse.
 */
export function HeroDepth() {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const bgGlowRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;

    if (cardRef.current) {
      cardRef.current.style.transform = `rotateY(${nx * 18}deg) rotateX(${-ny * 16}deg)`;
    }
    if (sheenRef.current) {
      const px = (nx + 0.5) * 100;
      const py = (ny + 0.5) * 100;
      sheenRef.current.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(229, 169, 60, 0.28), transparent 55%)`;
    }
    if (bgGlowRef.current) {
      bgGlowRef.current.style.transform = `translate3d(${-nx * 36}px, ${-ny * 26}px, 0)`;
    }
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'rotateY(-6deg) rotateX(4deg)';
    }
    if (bgGlowRef.current) {
      bgGlowRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const { heroMedia, brandName, handle, whatsappPhone, city } = SITE_CONFIG;

  return (
    <section
      className="hero-a"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div ref={bgGlowRef} className="hero-ambient-glow" aria-hidden="true" />

      <div className="wrap">
        <header className="site-header">
          <a href="#" className="brand-link">
            <span>{brandName.toUpperCase()}</span>
            <span className="mono" style={{ color: 'var(--accent)' }}>
              {handle}
            </span>
          </a>
          <nav className="nav-links" aria-label="Navegação principal">
            <a href="#servicos">Serviços</a>
            <a href="#comparativo">Color &amp; Corte</a>
            <a href="#sobre">Sobre o Ivo</a>
            <a href="#portfolio">Portfólio</a>
          </nav>
        </header>
      </div>

      <div className="wrap hero-3d-grid">
        <div className="hero-a-content">
          <div className="hero-kicker mono">
            <span className="rec-pulse" aria-hidden="true" />
            <span>VIDEOMAKER • EDITOR • FOTÓGRAFO</span>
          </div>

          <h1>
            Ivo Ventura, <em>ritmo e imagem</em> direto de Salvador.
          </h1>

          <p>
            Publicitário com 4 anos de mercado transformando festas, eventos corporativos e
            marcas em vídeos com corte preciso e fotografia profissional.
          </p>

          <div className="hero-pills mono" aria-label="Especialidades">
            <span>EDIÇÃO DE VÍDEO</span>
            <span>FESTAS &amp; CORPORATIVOS</span>
            <span>FOTOGRAFIA</span>
            <span>DRONE</span>
          </div>

          <div className="hero-actions">
            <a
              href={buildWhatsAppUrl(whatsappPhone)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Pedir orçamento no WhatsApp →
            </a>
            <a href="#portfolio" className="btn btn-ghost">
              Ver trabalhos do @ivodomkt
            </a>
          </div>
        </div>

        {/* 3D Interactive Portrait Stage */}
        <div className="hero-3d-stage">
          <div ref={cardRef} className="ivo-3d-card">
            <img
              src={heroMedia.portraitUrl}
              alt="Ivo Ventura — Videomaker e Editor de Vídeo em Salvador-BA"
              className="ivo-3d-photo"
            />
            <div ref={sheenRef} className="ivo-3d-sheen" aria-hidden="true" />

            {/* Floating 3D Depth HUD Layers */}
            <div className="ivo-3d-hud-top" aria-hidden="true">
              <span className="mono hud-chip">REC ● {handle}</span>
              <span className="mono hud-chip hud-accent">4 ANOS EXP</span>
            </div>

            <div className="ivo-3d-hud-bottom">
              <div className="mono" style={{ color: 'var(--accent)' }}>
                {city}
              </div>
              <div className="serif" style={{ fontSize: 28, lineHeight: 1.05 }}>
                Ivo Ventura
              </div>
              <div className="mono" style={{ color: 'rgba(244,240,232,0.72)', marginTop: 4 }}>
                MOBILE MAKER • SOCIAL MEDIA • DRONE
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="hero-meta mono">
          <span>MOVA O MOUSE SOBRE O PALCO 3D</span>
          <span>SCROLL PARA EXPLORAR ↓</span>
        </div>
      </div>
    </section>
  );
}
