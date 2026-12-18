import { useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

/**
 * Interactive color grading comparison slider using clip-path on Ivo's real photo.
 */
export function BeforeAfterSection() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [splitPct, setSplitPct] = useState(52);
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

  return (
    <section id="comparativo" className="rw-compare">
      <div className="wrap">
        <div className="rw-strip-head">
          <h2>Do arquivo bruto ao corte final.</h2>
          <p>Arraste a linha para comparar o perfil plano (LOG) com o color grading finalizado.</p>
        </div>

        <div
          ref={boxRef}
          className="rw-compare-box"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => setDragging(false)}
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
    </section>
  );
}
