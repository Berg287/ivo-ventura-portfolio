import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../data/portfolio';

interface HeroDepthProps {
  onReplayIntro?: () => void;
}

/**
 * 6 frames reais orbitando em um anel largo e inclinado ao redor do tronco/ombros do Ivo.
 * Regra face-safe: nunca cruzam na frente do rosto dele (quando passam pela zona central,
 * ficam sempre na camada de fundo atrás do recorte).
 */
const ORBIT_FRAMES = [
  { src: '/media/work/dasi.jpg', label: 'Campanha DASI', phase: 0.0, yBase: 10 },
  { src: '/media/work/garagem.jpg', label: 'Garagem SSA', phase: 1.05, yBase: 75 },
  { src: '/media/work/aftermovie.jpg', label: 'Aftermovie', phase: 2.1, yBase: -15 },
  { src: '/media/work/tafc-drone.jpg', label: 'TAFC Drone', phase: 3.15, yBase: 95 },
  { src: '/media/work/olodum.jpg', label: 'Pelourinho', phase: 4.2, yBase: 25 },
  { src: '/media/ivo-fotografo.jpg', label: 'Fotografia', phase: 5.25, yBase: 65 },
];

export function HeroDepth({ onReplayIntro }: HeroDepthProps) {
  const lensRef = useRef<HTMLDivElement>(null);
  const cutoutRef = useRef<HTMLImageElement>(null);
  const orbitRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let elapsed = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime / 1000, 0.05);
      elapsed += dt;

      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;

      // 1. Lente cinematográfica ao fundo com parallax profundo
      if (lensRef.current) {
        const breathe = 1.04 + Math.sin(elapsed * 0.45) * 0.012;
        lensRef.current.style.transform = `translate3d(${-pointer.x * 20}px, ${-pointer.y * 12}px, 0) scale(${breathe})`;
      }

      // 2. Ivo ancorado na base (somente deslocamento horizontal sutil para nunca "voar")
      if (cutoutRef.current) {
        cutoutRef.current.style.transform = `translate3d(${pointer.x * 10}px, 0, 0)`;
      }

      // 3. Órbita 3D face-safe: anel amplo ao redor da silhueta, sempre atrás na zona do rosto/centro
      const isCompact = window.innerWidth < 960;
      const radiusX = isCompact ? 150 : 255;
      const radiusZ = 160;

      orbitRefs.current.forEach((node, i) => {
        if (!node) return;
        const frame = ORBIT_FRAMES[i];
        const angle = frame.phase + elapsed * 0.26 + pointer.x * 0.24;

        const x = Math.cos(angle) * radiusX + pointer.x * 14;
        const z = Math.sin(angle) * radiusZ;
        // Inclinação da órbita mantém os frames na altura do tronco/ombros, longe da cabeça
        const y = frame.yBase + Math.sin(angle) * 28 + pointer.y * 8;

        const depthNorm = (z + radiusZ) / (radiusZ * 2); // 0 = fundo, 1 = frente
        const isInCenterSilhouette = Math.abs(x) < (isCompact ? 95 : 145);

        // Face-safe: só fica na frente do Ivo nas laterais externas e abaixo do rosto; no centro vai sempre atrás
        const inFront = z > 30 && !isInCenterSilhouette && y > 35;

        const scale = 0.66 + depthNorm * 0.36;
        const opacity = inFront ? 0.92 : 0.28 + depthNorm * 0.42;
        const blur = inFront ? 0 : Math.max(0.8, (1 - depthNorm) * 3.8);

        node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        node.style.opacity = opacity.toFixed(3);
        node.style.zIndex = inFront ? '14' : '4';
        node.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : 'none';
      });
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  const { brandName, handle, whatsappPhone, heroMedia } = SITE_CONFIG;

  return (
    <section className="cin-hero">
      {/* Lente de cinema ao fundo + vinheta + grain */}
      <div className="cin-lens-wrap" aria-hidden="true">
        <div
          ref={lensRef}
          className="cin-lens-bg"
          style={{ backgroundImage: `url('${heroMedia.cinemaLensUrl}')` }}
        />
        <div className="cin-lens-scrim" />
        <div className="cin-film-grain" />
      </div>

      {/* Viewfinder corners */}
      <div className="vf-corner vf-tl" aria-hidden="true" />
      <div className="vf-corner vf-tr" aria-hidden="true" />
      <div className="vf-corner vf-bl" aria-hidden="true" />
      <div className="vf-corner vf-br" aria-hidden="true" />

      <div className="wrap cin-hero-top">
        <header className="rw-nav">
          <a href="#" className="rw-brand">
            {brandName} <span className="rw-handle">{handle}</span>
          </a>
          <nav className="rw-links" aria-label="Navegação principal">
            <a href="#pilares">Especialidades</a>
            <a href="#reel">Showreel</a>
            <a href="#sobre">Sobre</a>
            <a href="#portfolio">Portfólio</a>
          </nav>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {onReplayIntro ? (
              <button
                type="button"
                className="rw-replay-btn"
                onClick={onReplayIntro}
                aria-label="Rever abertura da câmera"
              >
                ↻ Intro
              </button>
            ) : null}
            <a
              href={buildWhatsAppUrl(whatsappPhone)}
              target="_blank"
              rel="noopener noreferrer"
              className="rw-pill-btn"
            >
              Orçamento
            </a>
          </div>
        </header>
      </div>

      <div className="wrap cin-hero-stage">
        <div className="cin-hero-copy">
          <div className="cin-telemetry">
            <span className="cin-rec-dot" aria-hidden="true" />
            <span>SALVADOR, BA · f/1.4 · 24FPS · 4K</span>
          </div>
          <h1>
            Imagem de cinema,
            <br />
            <span className="rw-muted-line">ritmo que prende.</span>
          </h1>
          <p className="rw-lead">
            Ivo Ventura une 4 anos de mercado e visão publicitária na cobertura de festas,
            eventos corporativos, edição de vídeo e fotografia profissional.
          </p>
          <div className="rw-hero-actions">
            <a
              href={buildWhatsAppUrl(whatsappPhone)}
              target="_blank"
              rel="noopener noreferrer"
              className="rw-btn-solid"
            >
              Pedir orçamento no WhatsApp →
            </a>
            <a href="#portfolio" className="rw-btn-outline">
              Explorar portfólio
            </a>
          </div>
        </div>

        {/* Palco 3D ancorado na base: Ivo nunca flutua e o rosto fica 100% livre */}
        <div className="cin-orbit-stage">
          <div className="cin-rim-glow" aria-hidden="true" />

          {ORBIT_FRAMES.map((frame, i) => (
            <div
              key={frame.label}
              ref={(el) => {
                orbitRefs.current[i] = el;
              }}
              className="cin-orbit-card"
              aria-hidden="true"
            >
              <img src={frame.src} alt="" />
            </div>
          ))}

          <img
            ref={cutoutRef}
            src={heroMedia.cutoutUrl}
            alt="Ivo Ventura, videomaker, editor de vídeo e fotógrafo em Salvador"
            className="cin-ivo-cutout"
          />
        </div>
      </div>

      {/* Vinheta suave na base do Hero para assentar o recorte sem corte seco */}
      <div className="cin-bottom-fade" aria-hidden="true" />
    </section>
  );
}
