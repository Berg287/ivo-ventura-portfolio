import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES, buildWhatsAppUrl } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

const AUDIO_BARS = [
  0.35, 0.72, 0.5, 0.9, 0.42, 0.65, 0.84, 0.3, 0.58, 0.95, 0.48, 0.76, 0.38, 0.62,
  0.88, 0.44, 0.7, 0.52, 0.92, 0.36, 0.68, 0.8, 0.45, 0.6, 0.86, 0.4, 0.74, 0.5,
];

function formatTimecode(progress: number): string {
  const totalFrames = Math.round(progress * 24 * 18);
  const frames = totalFrames % 24;
  const totalSeconds = Math.floor(totalFrames / 24);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `00:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

interface ScrollStorySectionProps {
  onScrollTo?: (targetY: number) => void;
}

/**
 * Ato 2 — O PICO (Signature Move):
 * Ilha de edição controlada pelo scroll, clique ou arraste direto do playhead,
 * com push-in contínuo no monitor e medidor de áudio A1 reativo à velocidade do scroll.
 */
export function ScrollStorySection({ onScrollTo }: ScrollStorySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const tracksRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [audioEnergy, setAudioEnergy] = useState(0.25);
  const [scrubbing, setScrubbing] = useState(false);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 721px)', () => {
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
          const vel = Math.min(1, Math.abs(self.getVelocity()) / 1800);
          setAudioEnergy(0.25 + vel * 0.75);
        },
      });
      return () => {
        triggerRef.current = null;
      };
    });

    mm.add('(max-width: 720px)', () => {
      triggerRef.current = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=160%',
        pin: true,
        scrub: 0.4,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setProgress(self.progress);
          const idx = Math.min(2, Math.floor(self.progress * 3));
          setActiveIndex(idx);
          const vel = Math.min(1, Math.abs(self.getVelocity()) / 1800);
          setAudioEnergy(0.25 + vel * 0.75);
        },
      });
      return () => {
        triggerRef.current = null;
      };
    });

    return () => {
      mm.revert();
      triggerRef.current = null;
    };
  }, []);

  const scrubToProgress = (nextProgress: number, smooth = true) => {
    const clamped = Math.max(0.01, Math.min(0.99, nextProgress));
    if (triggerRef.current && onScrollTo) {
      const targetScroll =
        triggerRef.current.start +
        (triggerRef.current.end - triggerRef.current.start) * clamped;
      if (smooth) {
        onScrollTo(targetScroll);
      } else {
        window.scrollTo({ top: targetScroll, behavior: 'auto' });
      }
    } else {
      setProgress(clamped);
      setActiveIndex(Math.min(2, Math.floor(clamped * 3)));
    }
  };

  const jumpToClip = (index: number) => {
    scrubToProgress((index + 0.18) / 3, true);
  };

  const handleTrackPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.preventDefault();
    setScrubbing(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    scrubToProgress((e.clientX - rect.left) / rect.width, false);
  };

  const handleTrackPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!scrubbing || !tracksRef.current) return;
    const rect = tracksRef.current.getBoundingClientRect();
    scrubToProgress((e.clientX - rect.left) / rect.width, false);
  };

  const activeService = SERVICES[activeIndex];
  const clipLocalProgress = Math.max(0, Math.min(1, progress * 3 - activeIndex));
  const monitorScale = 1 + clipLocalProgress * 0.065;

  return (
    <section id="timeline" ref={sectionRef} className="tl-section">
      <div className="wrap tl-shell">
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

        <div className="tl-workspace">
          <div className="tl-monitor">
            {SERVICES.map((service, idx) => (
              <div
                key={service.id}
                className={`tl-monitor-frame${activeIndex === idx ? ' is-active' : ''}`}
              >
                <img
                  src={service.photoUrl}
                  alt={service.photoAlt}
                  style={
                    activeIndex === idx
                      ? { transform: `scale(${monitorScale.toFixed(4)})` }
                      : undefined
                  }
                />
                <div className="tl-monitor-hud">
                  <span>CAM A · {service.roleLabel.toUpperCase()}</span>
                  <span>CLIP 0{idx + 1} / 03</span>
                </div>
              </div>
            ))}
          </div>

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

        <div
          ref={tracksRef}
          className="tl-tracks-wrap"
          onPointerDown={handleTrackPointerDown}
          onPointerMove={handleTrackPointerMove}
          onPointerUp={() => setScrubbing(false)}
          onPointerCancel={() => setScrubbing(false)}
        >
          <div
            className="tl-playhead"
            style={{ left: `${Math.min(99, Math.max(1, progress * 100))}%` }}
            aria-hidden="true"
          >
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
            <div className="tl-vu-bars">
              {AUDIO_BARS.map((baseHeight, i) => {
                const barPos = i / AUDIO_BARS.length;
                const nearHead = Math.max(0, 1 - Math.abs(barPos - progress) * 5);
                const heightScale = Math.min(1, baseHeight * (0.45 + audioEnergy * 0.55 + nearHead * 0.45));
                return (
                  <span
                    key={i}
                    className={`tl-vu-bar${barPos <= progress ? ' is-played' : ''}`}
                    style={{ transform: `scaleY(${heightScale.toFixed(2)})` }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
