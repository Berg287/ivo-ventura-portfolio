import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface HeroDepthProps {
  onReplayIntro?: () => void;
  onSelectProjectId?: (projectId: string) => void;
}

/**
 * 4 frames reais posicionados nas laterais inferiores (100% face-safe e title-safe),
 * agora clicáveis para abrir o Reel correspondente direto no Lightbox.
 */
const WING_FRAMES = [
  { id: 'dasi-campanha', src: '/media/work/dasi.jpg', label: 'DASI', side: -1, xBase: -435, yBase: 105, depth: 0.85 },
  { id: 'garagem-ssa', src: '/media/work/garagem.jpg', label: 'Garagem SSA', side: 1, xBase: 435, yBase: 115, depth: 0.85 },
  { id: 'aftermovie-festa', src: '/media/work/aftermovie.jpg', label: 'Aftermovie', side: -1, xBase: -305, yBase: 190, depth: 0.55 },
  { id: 'tafc-drone', src: '/media/work/tafc-drone.jpg', label: 'TAFC Drone', side: 1, xBase: 310, yBase: 195, depth: 0.55 },
];

/**
 * Ato 1 — Hero Dimensional em Pôster (4 Planos Independentes com continuidade para a Timeline).
 */
export function HeroDepth({ onReplayIntro, onSelectProjectId }: HeroDepthProps) {
  const heroRef = useRef<HTMLElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const titlePlaneRef = useRef<HTMLDivElement>(null);
  const cutoutRef = useRef<HTMLImageElement>(null);
  const wingRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let elapsed = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const ctx = gsap.context(() => {
      if (heroRef.current) {
        ScrollTrigger.create({
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        });
      }
      if (titlePlaneRef.current && heroRef.current) {
        gsap.to(titlePlaneRef.current, {
          yPercent: -30,
          opacity: 0.35,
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
      const sp = scrollProgressRef.current;
      if (sp >= 1) return;

      const dt = Math.min(deltaTime / 1000, 0.05);
      elapsed += dt;

      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;

      // Plano 0: Lente de cinema faz zoom óptico contínuo conforme rola para a Timeline
      if (lensRef.current) {
        const breathe = 1.04 + Math.sin(elapsed * 0.45) * 0.012 + sp * 0.14;
        lensRef.current.style.transform = `translate3d(${-pointer.x * 20}px, ${-pointer.y * 12}px, 0) scale(${breathe.toFixed(4)})`;
      }

      // Plano 2: Recorte ancorado na base
      if (cutoutRef.current) {
        cutoutRef.current.style.transform = `translate3d(${pointer.x * 10}px, 0, 0)`;
      }

      // Plano 3: Frames laterais abrem caminho suavemente para fora no scroll (adaptados até 390px)
      const vw = window.innerWidth;
      const scaleFactor = vw <= 640 ? Math.max(0.32, vw / 1180) : Math.min(1, vw / 1280);
      const yMobileOffset = vw <= 640 ? -36 : 0;
      wingRefs.current.forEach((node, i) => {
        if (!node) return;
        const f = WING_FRAMES[i];
        const floatY = Math.sin(elapsed * 0.8 + i * 1.4) * (vw <= 640 ? 6 : 10);
        const spreadOut = f.side * sp * 90;
        const x = f.xBase * scaleFactor + spreadOut + pointer.x * (24 * f.depth);
        const y = f.yBase * (vw <= 640 ? 0.62 : 1) + yMobileOffset + floatY + pointer.y * (14 * f.depth);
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
      <div className="cin-lens-wrap" aria-hidden="true">
        <div
          ref={lensRef}
          className="cin-lens-bg poster-lens-center"
          style={{ backgroundImage: `url('${heroMedia.cinemaLensUrl}')` }}
        />
        <div className="poster-lens-scrim" />
      </div>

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

      <div className="poster-stage">
        <div className="poster-telemetry">
          <span className="cin-rec-dot" aria-hidden="true" />
          <span>SALVADOR, BA · f/1.4 · 24FPS · 4K</span>
        </div>

        {/* Plano 1: Tipografia monumental atrás do recorte */}
        <div ref={titlePlaneRef} className="poster-back-type" aria-hidden="true">
          <span>IVO VENTURA</span>
        </div>

        {/* Plano 3: Frames laterais clicáveis (face-safe e title-safe) */}
        <div className="poster-wings">
          {WING_FRAMES.map((frame, i) => (
            <button
              key={frame.id}
              ref={(el) => {
                wingRefs.current[i] = el;
              }}
              type="button"
              className={`poster-wing-card${frame.depth < 0.7 ? ' is-deep' : ''}`}
              onClick={() => onSelectProjectId?.(frame.id)}
              aria-label={`Assistir ${frame.label}`}
            >
              <img src={frame.src} alt={frame.label} />
              <span className="poster-wing-label">{frame.label}</span>
            </button>
          ))}
        </div>

        {/* Plano 2: Recorte PNG ancorado na base */}
        <div className="poster-subject-wrap">
          <img
            ref={cutoutRef}
            src={heroMedia.cutoutUrl}
            alt="Ivo Ventura, videomaker, editor de vídeo e fotógrafo em Salvador"
            className="poster-ivo-cutout"
          />
        </div>
      </div>

      <div className="poster-bottom-bar">
        <div className="wrap poster-bottom-inner">
          <div className="poster-copy">
            <h1>Videomaker, editor de vídeo e fotógrafo</h1>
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
