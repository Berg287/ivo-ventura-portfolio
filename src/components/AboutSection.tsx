import { ABOUT_IVO } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';

/**
 * Dedicated "Conhecer o profissional" section with real portrait,
 * market experience, and link to @ivodomkt.
 */
export function AboutSection() {
  return (
    <section id="sobre" className="about-section">
      <div className="wrap">
        <div className="about-grid">
          <div className="about-portrait">
            <img src={ABOUT_IVO.portraitUrl} alt={ABOUT_IVO.portraitAlt} loading="lazy" />
          </div>

          <div className="about-copy">
            <span className="mono" style={{ color: 'var(--accent)' }}>
              {ABOUT_IVO.eyebrow}
            </span>
            <h2>
              {ABOUT_IVO.headline} <em>{ABOUT_IVO.highlight}</em>
            </h2>

            {ABOUT_IVO.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="about-stats">
              {ABOUT_IVO.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="stat-value">{stat.value}</div>
                  <div className="mono stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Acompanhar no {SITE_CONFIG.handle} →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
