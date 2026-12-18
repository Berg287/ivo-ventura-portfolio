import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES, buildWhatsAppUrl } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

function formatTimecode(progress: number): string {
  const totalFrames = Math.round(progress * 24 * 18); // 18s sequence at 24fps
  const frames = totalFrames % 24;
  const totalSeconds = Math.floor(totalFrames / 24);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `00:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

/**
 * Ato 2 — O PICO (Signature Move):
 * Uma ilha de edição cinematográfica controlada pelo scroll do visitante (GSAP ScrollTrigger pin + scrub).
 * O playhead percorre as 3 faixas (Videomaker, Editor, Fotógrafo), atualizando o timecode ao vivo
 * e cortando a tela do monitor entre as 3 fotos reais de ação do Ivo.
 */
interface ScrollStorySectionProps {
  onScrollTo?: (targetY: number) => void;
}

export function ScrollStorySection({ onScrollTo }: ScrollStorySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth <= 820) return;

    const ctx = gsap.context(() => {
      triggerRef.current = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=210%',
        pin: true,
        scrub: 0.4,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setProgress(self.progress);
          const idx = Math.min(2, Math.floor(self.progress * 3));
          setActiveIndex(idx);
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      triggerRef.current = null;
    };
  }, []);

  const jumpToClip = (index: number) => {
    const targetProgress = (index + 0.18) / 3;
    if (triggerRef.current && onScrollTo) {
      const targetScroll =
        triggerRef.current.start +
        (triggerRef.current.end - triggerRef.current.start) * targetProgress;
      onScrollTo(targetScroll);
    } else {
      setActiveIndex(index);
      setProgress(targetProgress);
    }
  };

  const activeService = SERVICES[activeIndex];

  return (
    <section id="timeline" ref={sectionRef} className="tl-section">
      <div className="wrap tl-shell">
        {/* Top Bar of the Cinema Editing Suite */}
        <div className="tl-topbar">
          <div className="tl-topbar-left">
            <span className="cin-rec-dot" aria-hidden="true" />
            <span className="tl-mono">IVO_VENTURA_MASTER.PRPROJ</span>
          </div>
          <div className="tl-timecode" aria-live="off">
            {formatTimecode(progress)}
          </div>
          <div className="tl-mono">24.00 FPS · 4K DCI</div>
        </div>

        {/* Center Monitor + Inspector */}
        <div className="tl-workspace">
          {/* Program Monitor */}
          <div className="tl-monitor">
            {SERVICES.map((service, idx) => (
              <div
                key={service.id}
                className={`tl-monitor-frame${activeIndex === idx ? ' is-active' : ''}`}
              >
                <img src={service.photoUrl} alt={service.photoAlt} />
                <div className="tl-monitor-hud">
                  <span>CAM A · {service.roleLabel.toUpperCase()}</span>
                  <span>CLIP 0{idx + 1} / 03</span>
                </div>
              </div>
            ))}
          </div>

          {/* Right Inspector Panel */}
          <div className="tl-inspector">
            <span className="tl-mono" style={{ color: 'var(--slate-cool)' }}>
              {activeService.roleLabel}
            </span>
            <h2>{activeService.title}</h2>
            <p className="tl-desc">{activeService.description}</p>

            <ul className="tl-tags">
              {activeService.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <a
              href={buildWhatsAppUrl(SITE_CONFIG.whatsappPhone, activeService.whatsappTopic)}
              target="_blank"
              rel="noopener noreferrer"
              className="rw-btn-solid btn-wipe-dark"
            >
              <span>Orçar {activeService.title} →</span>
            </a>
          </div>
        </div>

        {/* Bottom Interactive Multi-Track Timeline */}
        <div className="tl-tracks-wrap">
          <div className="tl-playhead" style={{ left: `${Math.min(99, Math.max(1, progress * 100))}%` }} aria-hidden="true">
            <div className="tl-playhead-cap" />
          </div>

          <div className="tl-track-row">
            <span className="tl-track-label">V1</span>
            <div className="tl-clips-grid">
              {SERVICES.map((service, idx) => (
                <button
                  key={service.id}
                  type="button"
                  className={`tl-clip${activeIndex === idx ? ' is-active' : ''}`}
                  onClick={() => jumpToClip(idx)}
                >
                  <span className="tl-clip-num">0{idx + 1}</span>
                  <span className="tl-clip-name">{service.roleLabel}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="tl-track-row tl-track-audio" aria-hidden="true">
            <span className="tl-track-label">A1</span>
            <div className="tl-waveform" />
          </div>
        </div>
      </div>
    </section>
  );
}
