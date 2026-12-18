import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_IVO } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

/**
 * Ato 3 — Respiro Editorial Branco Puro (#FFFFFF):
 * Quebra de ritmo total após a Timeline escura, apresentando quem é o Ivo
 * + comparativo interativo Bruto (LOG) vs. Color Final integrado.
 */
export function AboutSection() {
  const imgRef = useRef<HTMLImageElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [splitPct, setSplitPct] = useState(52);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale: 1.1, yPercent: -4 },
        {
          scale: 1.0,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const updateFromClientX = (clientX: number) => {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    const pct = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
    setSplitPct(pct);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  return (
    <section id="sobre" className="ed-white-act">
      <div className="wrap">
        <div className="ed-about-grid">
          <div className="ed-about-media">
            <img
              ref={imgRef}
              src={ABOUT_IVO.portraitUrl}
              alt={ABOUT_IVO.portraitAlt}
              loading="lazy"
            />
          </div>

          <div className="ed-about-copy">
            <h2>{ABOUT_IVO.headline}</h2>
            {ABOUT_IVO.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}

            <blockquote className="ed-mission">{ABOUT_IVO.mission}</blockquote>

            <div className="ed-clients" aria-label="Clientes e projetos selecionados">
              {ABOUT_IVO.clients.map((client) => (
                <span key={client}>{client}</span>
              ))}
            </div>

            <div className="ed-about-stats">
              {ABOUT_IVO.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="ed-stat-val">{stat.value}</div>
                  <div className="ed-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="rw-hero-actions">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn-dark btn-wipe-light"
              >
                <span>Instagram {SITE_CONFIG.handle} ↗</span>
              </a>
              <a
                href={SITE_CONFIG.personalInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn-outline"
              >
                Pessoal {SITE_CONFIG.personalHandle} ↗
              </a>
            </div>
          </div>
        </div>

        {/* Comparativo LOG vs Color Grading integrado no respiro editorial */}
        <div id="comparativo" className="ed-compare-block">
          <div className="ed-compare-head">
            <h3>Do arquivo bruto ao corte final</h3>
            <p>Arraste a linha para comparar o perfil plano (LOG) com a finalização de cor.</p>
          </div>

          <div
            ref={boxRef}
            className="rw-compare-box ed-compare-frame"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            onDragStart={(e) => e.preventDefault()}
            role="slider"
            aria-label="Comparativo entre arquivo bruto e color grading finalizado"
            aria-valuemin={8}
            aria-valuemax={92}
            aria-valuenow={Math.round(splitPct)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') setSplitPct((p) => Math.max(8, p - 4));
              if (e.key === 'ArrowRight') setSplitPct((p) => Math.min(92, p + 4));
            }}
          >
            <div className="rw-compare-layer rw-raw">
              <img
                src={SITE_CONFIG.heroMedia.gradingSampleUrl}
                alt="Arquivo bruto sem tratamento de cor"
                draggable={false}
              />
              <span className="rw-compare-tag rw-tag-right">BRUTO (LOG)</span>
            </div>

            <div
              className="rw-compare-layer rw-graded"
              style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
            >
              <img
                src={SITE_CONFIG.heroMedia.gradingSampleUrl}
                alt="Imagem com color grading e contraste final"
                draggable={false}
              />
              <span className="rw-compare-tag rw-tag-left">COLOR FINAL</span>
            </div>

            <div className="rw-compare-line" style={{ left: `${splitPct}%` }}>
              <div className="rw-compare-knob" aria-hidden="true">
                ↔
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
