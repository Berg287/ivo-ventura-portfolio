import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../data/portfolio';

interface HeroDepthProps {
  onReplayIntro?: () => void;
}

const ORBIT_FRAMES = [
  { src: '/media/work/dasi.jpg', label: 'Campanha DASI', phase: 0.2, yOffset: -95 },
  { src: '/media/work/garagem.jpg', label: 'Garagem SSA', phase: 1.25, yOffset: 65 },
  { src: '/media/work/aftermovie.jpg', label: 'Aftermovie', phase: 2.3, yOffset: -45 },
  { src: '/media/work/tafc-drone.jpg', label: 'TAFC Drone', phase: 3.35, yOffset: 85 },
  { src: '/media/work/olodum.jpg', label: 'Pelourinho', phase: 4.4, yOffset: -70 },
  { src: '/media/ivo-fotografo.jpg', label: 'Fotografia', phase: 5.45, yOffset: 30 },
];

/**
 * Hero 3D cinematográfico:
 * - Fundo: lente de câmera cinematográfica apontada para o usuário com parallax
 * - Centro-direita: foto principal recortada do Ivo (PNG transparente)
 * - Órbita 3D real: frames fotográficos circulando na frente e atrás dele com profundidade de campo
 */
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

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      // 1. Cinema lens deep background parallax + subtle optical breathing
      if (lensRef.current) {
        const breathe = 1.04 + Math.sin(elapsed * 0.55) * 0.015;
        lensRef.current.style.transform = `translate3d(${-pointer.x * 22}px, ${-pointer.y * 14}px, 0) scale(${breathe})`;
      }

      // 2. Ivo cutout foreground parallax
      if (cutoutRef.current) {
        cutoutRef.current.style.transform = `translate3d(${pointer.x * 14}px, ${pointer.y * 8}px, 0)`;
      }

      // 3. True 3D elliptical orbit of photography frames circling Ivo (front & back depth)
      const isCompact = window.innerWidth < 960;
      const radiusX = isCompact ? 135 : 225;
      const radiusZ = 150;

      orbitRefs.current.forEach((node, i) => {
        if (!node) return;
        const frame = ORBIT_FRAMES[i];
        const angle = frame.phase + elapsed * 0.34 + pointer.x * 0.32;

        const x = Math.cos(angle) * radiusX + pointer.x * 16;
        const z = Math.sin(angle) * radiusZ;
        const y = frame.yOffset + Math.sin(angle * 1.4 + elapsed * 0.4) * 14 + pointer.y * 10;

        // Normalize depth from [-1, 1] to drive scale, opacity, blur, and front/back stacking
        const depthNorm = (z + radiusZ) / (radiusZ * 2); // 0 = far back, 1 = close front
        const scale = 0.68 + depthNorm * 0.42;
        const opacity = 0.34 + depthNorm * 0.66;
        const blur = depthNorm < 0.42 ? (0.42 - depthNorm) * 4.5 : 0;

        node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        node.style.opacity = opacity.toFixed(3);
        node.style.zIndex = z >= 0 ? '16' : '4';
        node.style.filter = blur > 0.1 ? `blur(${blur.toFixed(1)}px)` : 'none';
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
      {/* Deep Background: Cinema Camera Lens pointed at the viewer */}
      <div className="cin-lens-wrap" aria-hidden="true">
        <div
          ref={lensRef}
          className="cin-lens-bg"
          style={{ backgroundImage: `url('${heroMedia.cinemaLensUrl}')` }}
        />
        <div className="cin-lens-scrim" />
      </div>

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
          <p className="rw-micro cin-kicker">Salvador, BA · Videomaker · Editor · Fotógrafo</p>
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

        {/* 3D Orbiting Photos + Ivo Transparent PNG Cutout */}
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

      <div className="wrap cin-hero-bottom">
        <span className="rw-micro">Direção · Captação · Pós-produção</span>
        <span className="rw-micro">Role para conhecer ↓</span>
      </div>
    </section>
  );
}
