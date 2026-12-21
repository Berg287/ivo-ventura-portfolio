import { useEffect, useRef, useState } from 'react';
import { clampGalleryIndex, shouldHandleLightboxKey } from '../data/portfolio';
import type { PortfolioItem } from '../data/portfolio';

interface LightboxModalProps {
  item: PortfolioItem | null;
  items: PortfolioItem[];
  onSelectItem: (item: PortfolioItem) => void;
  onClose: () => void;
}

/**
 * Accessible Lightbox supporting Instagram Reels/Posts embeds, MP4 video,
 * and seamless prev/next navigation across all portfolio projects.
 */
export function LightboxModal({ item, items, onSelectItem, onClose }: LightboxModalProps) {
  const [mediaIndex, setMediaIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const projectIndex = item ? items.findIndex((p) => p.id === item.id) : -1;

  useEffect(() => {
    setMediaIndex(0);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab' && cardRef.current) {
        const focusable = Array.from(
          cardRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], iframe, video[controls], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
        return;
      }

      const targetTag = e.target instanceof HTMLElement ? e.target.tagName : undefined;
      const action = shouldHandleLightboxKey(
        e.key,
        targetTag,
        Boolean(document.fullscreenElement),
        e.defaultPrevented
      );

      if (action === 'close') {
        onClose();
      } else if (action === 'next') {
        if (item.media.length > 1) {
          setMediaIndex((prev) => clampGalleryIndex(prev + 1, item.media.length));
        } else if (items.length > 1 && projectIndex >= 0) {
          onSelectItem(items[clampGalleryIndex(projectIndex + 1, items.length)]);
        }
      } else if (action === 'prev') {
        if (item.media.length > 1) {
          setMediaIndex((prev) => clampGalleryIndex(prev - 1, item.media.length));
        } else if (items.length > 1 && projectIndex >= 0) {
          onSelectItem(items[clampGalleryIndex(projectIndex - 1, items.length)]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [item, items, projectIndex, onSelectItem, onClose]);

  const currentAsset = item ? item.media[clampGalleryIndex(mediaIndex, item.media.length)] : null;
  const canSwitchProjects = items.length > 1 && projectIndex >= 0;

  return (
    <div
      className={`modal-backdrop${item ? ' open' : ''}`}
      role={item ? 'dialog' : undefined}
      aria-modal={item ? 'true' : undefined}
      aria-hidden={item ? undefined : 'true'}
      aria-label={item ? item.title : undefined}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {item && currentAsset ? (
        <div ref={cardRef} className="modal-card">
          <div className="modal-head">
            <div>
              <span className="rw-micro">{item.badge}</span>
              <h3 style={{ fontSize: 18, marginTop: 4 }}>{item.title}</h3>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <a
                href={item.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Abrir no Instagram ↗
              </a>
              <button ref={closeBtnRef} type="button" className="btn-ghost" onClick={onClose}>
                Fechar (Esc)
              </button>
            </div>
          </div>

          <div className="modal-media-wrap">
            {item.videoUrl ? (
              <video
                key={item.videoUrl}
                src={item.videoUrl}
                poster={item.coverUrl}
                controls
                autoPlay
                playsInline
                className="modal-native-video"
              />
            ) : currentAsset.type === 'instagram' ? (
              <iframe
                key={currentAsset.src}
                src={currentAsset.src}
                title={currentAsset.alt}
                className="modal-ig-iframe"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : currentAsset.type === 'video' ? (
              <video
                key={currentAsset.src}
                src={currentAsset.src}
                poster={currentAsset.poster}
                controls
                autoPlay
                playsInline
                className="modal-native-video"
              />
            ) : (
              <img src={currentAsset.src} alt={currentAsset.alt} />
            )}
          </div>

          {canSwitchProjects ? (
            <div className="modal-nav">
              <button
                type="button"
                className="btn-ghost"
                onClick={() =>
                  onSelectItem(items[clampGalleryIndex(projectIndex - 1, items.length)])
                }
              >
                ← Projeto anterior
              </button>
              <span className="tl-mono">
                {projectIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                className="btn-ghost"
                onClick={() =>
                  onSelectItem(items[clampGalleryIndex(projectIndex + 1, items.length)])
                }
              >
                Próximo projeto →
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
