import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

interface IntroCurtainProps {
  replayKey?: number;
}

type IntroPhase = 'pillars' | 'shutter-close' | 'shutter-open' | 'done';

const PILLARS = [
  { label: 'Videomaker', src: SITE_CONFIG.heroMedia.videomakerUrl },
  { label: 'Editor de Vídeo', src: SITE_CONFIG.heroMedia.editorUrl },
  { label: 'Fotógrafo', src: SITE_CONFIG.heroMedia.photographerUrl },
];

/**
 * Intro cinematográfica em 3 pilares reais (Videomaker, Editor, Fotógrafo)
 * seguida pelo fechamento e abertura do obturador radial da câmera revelando o Hero 3D.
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

    const t1 = window.setTimeout(() => setVisiblePillars(1), 160);
    const t2 = window.setTimeout(() => setVisiblePillars(2), 520);
    const t3 = window.setTimeout(() => setVisiblePillars(3), 880);
    const t4 = window.setTimeout(() => setPhase('shutter-close'), 1550);
    const t5 = window.setTimeout(() => setPhase('shutter-open'), 1920);
    const t6 = window.setTimeout(() => setPhase('done'), 2520);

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
    <div className={`shutter-intro phase-${phase}`} aria-hidden="true">
      {/* 3 Pillars Stage */}
      <div className="intro-pillars-stage">
        <div className="intro-pillars-grid">
          {PILLARS.map((pillar, index) => (
            <div
              key={pillar.label}
              className={`intro-pillar${visiblePillars > index ? ' is-in' : ''}`}
            >
              <img src={pillar.src} alt="" />
              <div className="intro-pillar-caption">
                <span>{pillar.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="intro-footer-bar">
          <span>IVO VENTURA</span>
          <span>SALVADOR, BA</span>
        </div>
      </div>

      {/* Camera Shutter Iris Blades */}
      <div className="camera-iris">
        <div className="iris-ring" />
      </div>
    </div>
  );
}
