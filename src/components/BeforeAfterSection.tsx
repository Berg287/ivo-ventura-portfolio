import { useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

/**
 * Momento interativo Awwwards / Emil Kowalski:
 * slider com clip-path comparando imagem em perfil plano (LOG/Bruto) vs. finalizada com cor.
 */
export function BeforeAfterSection() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [splitPct, setSplitPct] = useState(54);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    const pct = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
    setSplitPct(pct);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  return (
    <section id="comparativo" className="compare-section">
      <div className="wrap">
        <div className="section-header" style={{ marginBottom: 32 }}>
          <div>
            <span
              className="mono"
              style={{ color: 'var(--accent)', display: 'block', marginBottom: 8 }}
            >
              PROVA VISUAL • EDIÇÃO &amp; COLOR GRADING
            </span>
            <h2>Do arquivo bruto ao corte final.</h2>
          </div>
          <span className="mono" style={{ color: 'var(--muted-light)' }}>
            ARRASTE A BARRA PARA COMPARAR
          </span>
        </div>

        <div
          ref={boxRef}
          className="compare-box"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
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
          <div className="compare-layer compare-raw">
            <img src={SITE_CONFIG.heroMedia.secondaryUrl} alt="Arquivo bruto sem tratamento de cor" />
            <span className="mono compare-badge compare-badge-right">BRUTO (LOG)</span>
          </div>

          <div
            className="compare-layer compare-graded"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            <img
              src={SITE_CONFIG.heroMedia.secondaryUrl}
              alt="Imagem com color grading quente e contraste final"
            />
            <span className="mono compare-badge compare-badge-left">COLOR + FINALIZAÇÃO</span>
          </div>

          <div className="compare-divider" style={{ left: `${splitPct}%` }}>
            <div className="compare-knob" aria-hidden="true">
              ↔
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
