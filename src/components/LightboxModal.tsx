import { useEffect, useState } from 'react';
import { clampGalleryIndex } from '../data/portfolio';
import type { PortfolioItem } from '../data/portfolio';

interface LightboxModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

/**
 * Accessible Lightbox supporting single images, multi-photo galleries, and MP4 video.
 * Enters from scale(0.95) and closes on Escape or backdrop click.
 */
export function LightboxModal({ item, onClose }: LightboxModalProps) {
  const [mediaIndex, setMediaIndex] = useState(0);

  useEffect(() => {
    setMediaIndex(0);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (item.media.length > 1 && e.key === 'ArrowRight') {
        setMediaIndex((prev) => clampGalleryIndex(prev + 1, item.media.length));
      } else if (item.media.length > 1 && e.key === 'ArrowLeft') {
        setMediaIndex((prev) => clampGalleryIndex(prev - 1, item.media.length));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  const currentAsset = item ? item.media[clampGalleryIndex(mediaIndex, item.media.length)] : null;
  const hasMultiple = Boolean(item && item.media.length > 1);

  return (
    <div
      className={`modal-backdrop${item ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={item ? item.title : 'Visualização de portfólio'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {item && currentAsset ? (
        <div className="modal-card">
          <div className="modal-head">
            <div>
              <span className="mono" style={{ color: 'var(--accent)' }}>
                {item.badge}
              </span>
              <h3 style={{ fontSize: 20, marginTop: 4 }}>{item.title}</h3>
            </div>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: '8px 16px', minHeight: 38, fontSize: 13 }}
              onClick={onClose}
            >
              Fechar (Esc)
            </button>
          </div>

          <div className="modal-media-wrap">
            {currentAsset.type === 'video' ? (
              <video
                key={currentAsset.src}
                src={currentAsset.src}
                poster={currentAsset.poster}
                controls
                playsInline
              />
            ) : (
              <img src={currentAsset.src} alt={currentAsset.alt} />
            )}
          </div>

          {hasMultiple ? (
            <div className="modal-nav">
              <button
                type="button"
                className="btn btn-ghost"
                style={{ padding: '8px 16px', minHeight: 38, fontSize: 13 }}
                onClick={() =>
                  setMediaIndex((prev) => clampGalleryIndex(prev - 1, item.media.length))
                }
              >
                ← Anterior
              </button>
              <span className="mono" style={{ color: 'var(--muted-light)' }}>
                {mediaIndex + 1} / {item.media.length}
              </span>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ padding: '8px 16px', minHeight: 38, fontSize: 13 }}
                onClick={() =>
                  setMediaIndex((prev) => clampGalleryIndex(prev + 1, item.media.length))
                }
              >
                Próxima →
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
