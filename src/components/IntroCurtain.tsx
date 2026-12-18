import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

interface IntroCurtainProps {
  replayKey?: number;
}

type IntroPhase = 'pillars' | 'shutter-close' | 'shutter-open' | 'done';

const PILLARS = [
  { role: '01 · CAPTAÇÃO', label: 'Videomaker', src: SITE_CONFIG.heroMedia.videomakerUrl },
  { role: '02 · PÓS-PRODUÇÃO', label: 'Editor de Vídeo', src: SITE_CONFIG.heroMedia.editorUrl },
  { role: '03 · OLHAR', label: 'Fotógrafo', src: SITE_CONFIG.heroMedia.photographerUrl },
];

/**
 * Intro cinematográfica cadenciada (~4.2s) com opção discreta de "Pular"
 * e obturador óptico rotativo abrindo para o Hero.
 */
export function IntroCurtain({ replayKey = 0 }: IntroCurtainProps) {
  const [phase, setPhase] = useState<IntroPhase>(() => {
    if (typeof window === 'undefined') return 'done';
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'done' : 'pillars';
  });
  const [visiblePillars, setVisiblePillars] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('done');
      return;
    }

    setPhase('pillars');
    setVisiblePillars(0);

    const t1 = window.setTimeout(() => setVisiblePillars(1), 260);
    const t2 = window.setTimeout(() => setVisiblePillars(2), 1020);
    const t3 = window.setTimeout(() => setVisiblePillars(3), 1780);
    const t4 = window.setTimeout(() => setPhase('shutter-close'), 2950);
    const t5 = window.setTimeout(() => setPhase('shutter-open'), 3550);
    const t6 = window.setTimeout(() => setPhase('done'), 4250);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(t5);
      window.clearTimeout(t6);
    };
  }, [replayKey]);

  if (phase === 'done') return null;

  return (
    <div className={`shutter-intro phase-${phase}`} role="presentation">
      <div className="intro-pillars-stage">
        <div className="intro-top-bar">
          <span>IVO VENTURA</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span>REC ● 24FPS · f/1.4</span>
            <button
              type="button"
              className="intro-skip-btn"
              onClick={() => setPhase('done')}
            >
              Pular
            </button>
          </div>
        </div>

        <div className="intro-pillars-grid">
          {PILLARS.map((pillar, index) => (
            <div
              key={pillar.label}
              className={`intro-pillar${visiblePillars > index ? ' is-in' : ''}`}
            >
              <img src={pillar.src} alt="" />
              <div className="intro-pillar-caption">
                <span className="intro-pillar-role">{pillar.role}</span>
                <span className="intro-pillar-title">{pillar.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="intro-footer-bar">
          <div className="intro-progress-track">
            <div
              className="intro-progress-fill"
              style={{ transform: `scaleX(${(visiblePillars / 3).toFixed(4)})` }}
            />
          </div>
          <span>SALVADOR, BA</span>
        </div>
      </div>

      <div className="camera-iris" aria-hidden="true">
        <svg className="iris-blades-svg" viewBox="0 0 200 200">
          <g className="iris-blades-group" stroke="rgba(255,255,255,0.22)" strokeWidth="0.8" fill="none">
            <circle cx="100" cy="100" r="88" />
            <circle cx="100" cy="100" r="62" strokeDasharray="3 5" />
            <line x1="100" y1="12" x2="100" y2="30" />
            <line x1="100" y1="170" x2="100" y2="188" />
            <line x1="12" y1="100" x2="30" y2="100" />
            <line x1="170" y1="100" x2="188" y2="100" />
          </g>
        </svg>
      </div>
    </div>
  );
}
