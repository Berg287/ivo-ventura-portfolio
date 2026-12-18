import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

/**
 * 1s shutter / letterbox curtain reveal using transform-only animation.
 * Automatically skipped when prefers-reduced-motion is enabled.
 */
export function IntroCurtain() {
  const [isOpen, setIsOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (isOpen) return;
    const timer = window.setTimeout(() => setIsOpen(true), 850);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  return (
    <div
      className={`intro-overlay${isOpen ? ' open' : ''}`}
      aria-hidden="true"
    >
      <div className="curtain-top" />
      <div className="curtain-bottom" />
      <div className="intro-mark">
        <h2>{SITE_CONFIG.brandName}</h2>
        <span className="mono">{SITE_CONFIG.city}</span>
      </div>
    </div>
  );
}
