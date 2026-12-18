import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_IVO } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

/**
 * About Ivo section with GSAP scroll-scrubbed portrait depth
 * and authentic Salvador / Publicidade story.
 */
export function AboutSection() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale: 1.12, yPercent: -4 },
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

  return (
    <section id="sobre" className="rw-about">
      <div className="wrap rw-about-grid">
        <div className="rw-about-media">
          <img
            ref={imgRef}
            src={ABOUT_IVO.portraitUrl}
            alt={ABOUT_IVO.portraitAlt}
            loading="lazy"
          />
        </div>

        <div className="rw-about-copy">
          <h2>{ABOUT_IVO.headline}</h2>
          {ABOUT_IVO.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}

          <div className="rw-about-stats">
            {ABOUT_IVO.stats.map((stat) => (
              <div key={stat.label}>
                <div className="rw-stat-val">{stat.value}</div>
                <div className="rw-micro">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="rw-hero-actions">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rw-btn-outline"
            >
              Instagram {SITE_CONFIG.handle} ↗
            </a>
            <a
              href={SITE_CONFIG.personalInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rw-btn-outline"
            >
              Pessoal {SITE_CONFIG.personalHandle} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
