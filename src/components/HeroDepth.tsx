import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface HeroDepthProps {
  onReplayIntro?: () => void;
}

/**
 * 4 frames reais distribuídos nas laterais externas do pôster (100% face-safe:
 * nunca cruzam o centro/rosto do Ivo).
 */
const WING_FRAMES = [
  { src: '/media/work/dasi.jpg', label: 'Campanha DASI', side: -1, xBase: -390, yBase: -40, depth: 0.9 },
  { src: '/media/work/garagem.jpg', label: 'Garagem SSA', side: 1, xBase: 390, yBase: -10, depth: 0.85 },
  { src: '/media/work/aftermovie.jpg', label: 'Aftermovie', side: -1, xBase: -295, yBase: 120, depth: 0.6 },
  { src: '/media/work/tafc-drone.jpg', label: 'TAFC Drone', side: 1, xBase: 300, yBase: 135, depth: 0.65 },
];

/**
 * Ato 1 — Hero Dimensional em Pôster (4 Planos Independentes no Scroll + Mouse):
 * Plano 0: Lente cinematográfica apontada para o usuário
 * Plano 1: Tipografia monumental "IVO VENTURA" passando POR TRÁS do recorte dele
 * Plano 2: Recorte PNG transparente do Ivo ancorado rente à base (bottom: 0)
 * Plano 3: Frames fotográficos laterais em profundidade de campo (face-safe)
 */
export function HeroDepth({ onReplayIntro }: HeroDepthProps) {
  const heroRef = useRef<HTMLElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const titlePlaneRef = useRef<HTMLDivElement>(null);
  const cutoutRef = useRef<HTMLImageElement>(null);
  const wingRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let elapsed = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Scroll-driven separation of the 4 planes
    const ctx = gsap.context(() => {
      if (titlePlaneRef.current && heroRef.current) {
        gsap.to(titlePlaneRef.current, {
          yPercent: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime / 1000, 0.05);
      elapsed += dt;

      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;

      // Plano 0: Lente de cinema ao fundo
      if (lensRef.current) {
        const breathe = 1.04 + Math.sin(elapsed * 0.45) * 0.012;
        lensRef.current.style.transform = `translate3d(${-pointer.x * 20}px, ${-pointer.y * 12}px, 0) scale(${breathe})`;
      }

      // Plano 2: Recorte ancorado na base (somente eixo X sutil)
      if (cutoutRef.current) {
        cutoutRef.current.style.transform = `translate3d(${pointer.x * 10}px, 0, 0)`;
      }

      // Plano 3: Frames laterais com flutuação suave e parallax por profundidade
      const scaleFactor = Math.min(1, window.innerWidth / 1280);
      wingRefs.current.forEach((node, i) => {
        if (!node) return;
        const f = WING_FRAMES[i];
        const floatY = Math.sin(elapsed * 0.8 + i * 1.4) * 10;
        const x = f.xBase * scaleFactor + pointer.x * (24 * f.depth);
        const y = f.yBase + floatY + pointer.y * (14 * f.depth);
        const rotY = f.side * -10 + pointer.x * 6;
        node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateY(${rotY.toFixed(1)}deg)`;
      });
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('pointermove', onPointerMove);
      ctx.revert();
    };
  }, []);

  const { brandName, handle, whatsappPhone, heroMedia } = SITE_CONFIG;

  return (
    <section ref={heroRef} className="poster-hero">
      {/* Plano 0: Lente cinematográfica apontada para o usuário */}
      <div className="cin-lens-wrap" aria-hidden="true">
        <div
          ref={lensRef}
          className="cin-lens-bg poster-lens-center"
          style={{ backgroundImage: `url('${heroMedia.cinemaLensUrl}')` }}
        />
        <div className="poster-lens-scrim" />
        <div className="cin-film-grain" />
      </div>

      {/* Viewfinder corners */}
      <div className="vf-corner vf-tl" aria-hidden="true" />
      <div className="vf-corner vf-tr" aria-hidden="true" />
      <div className="vf-corner vf-bl" aria-hidden="true" />
      <div className="vf-corner vf-br" aria-hidden="true" />

      {/* Minimal Runway Nav */}
      <div className="wrap cin-hero-top">
        <header className="rw-nav">
          <a href="#" className="rw-brand">
            {brandName} <span className="rw-handle">{handle}</span>
          </a>
          <nav className="rw-links" aria-label="Navegação principal">
            <a href="#timeline" className="emil-link">
              <span>Timeline</span>
            </a>
            <a href="#sobre" className="emil-link">
              <span>Sobre</span>
            </a>
            <a href="#reel" className="emil-link">
              <span>Showreel</span>
            </a>
            <a href="#portfolio" className="emil-link">
              <span>Portfólio</span>
            </a>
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
              className="rw-pill-btn btn-wipe"
            >
              <span>Orçamento</span>
            </a>
          </div>
        </header>
      </div>

      {/* Centro Dimensional: Plano 1 (Nome gigante atrás) + Plano 2 (Ivo ancorado na base) + Plano 3 (Frames laterais) */}
      <div className="poster-stage">
        <div className="poster-telemetry">
          <span className="cin-rec-dot" aria-hidden="true" />
          <span>SALVADOR, BA · f/1.4 · 24FPS · 4K</span>
        </div>

        {/* Plano 1: Tipografia monumental passando POR TRÁS do recorte */}
        <div ref={titlePlaneRef} className="poster-back-type" aria-hidden="true">
          <span>IVO VENTURA</span>
        </div>

        {/* Plano 3: Frames fotográficos laterais (face-safe) */}
        <div className="poster-wings" aria-hidden="true">
          {WING_FRAMES.map((frame, i) => (
            <div
              key={frame.label}
              ref={(el) => {
                wingRefs.current[i] = el;
              }}
              className={`poster-wing-card${frame.depth < 0.7 ? ' is-deep' : ''}`}
            >
              <img src={frame.src} alt="" />
            </div>
          ))}
        </div>

        {/* Plano 2: Recorte PNG do Ivo ancorado na base */}
        <div className="poster-subject-wrap">
          <div className="cin-rim-glow" aria-hidden="true" />
          <img
            ref={cutoutRef}
            src={heroMedia.cutoutUrl}
            alt="Ivo Ventura, videomaker, editor de vídeo e fotógrafo em Salvador"
            className="poster-ivo-cutout"
          />
        </div>
      </div>

      {/* Rodapé do Pôster: H1 acessível + posicionamento + CTAs com preenchimento direcional */}
      <div className="poster-bottom-bar">
        <div className="wrap poster-bottom-inner">
          <div className="poster-copy">
            <h1>Videomaker, editor de vídeo e fotógrafo.</h1>
            <p>
              4 anos em Salvador, BA transformando festas, eventos corporativos e marcas em
              imagens de cinema.
            </p>
          </div>
          <div className="rw-hero-actions">
            <a
              href={buildWhatsAppUrl(whatsappPhone)}
              target="_blank"
              rel="noopener noreferrer"
              className="rw-btn-solid btn-wipe-dark"
            >
              <span>Pedir orçamento no WhatsApp →</span>
            </a>
            <a href="#portfolio" className="rw-btn-outline btn-wipe">
              <span>Ver portfólio</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
