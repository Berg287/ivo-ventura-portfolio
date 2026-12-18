import { buildWhatsAppUrl } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';

/**
 * Direct WhatsApp conversion block and discrete 1-line agency portfolio credit.
 */
export function FooterCta() {
  const { brandName, handle, city, whatsappPhone, agencyName, agencyUrl } = SITE_CONFIG;

  return (
    <div className="wrap" id="contato">
      <section className="footer-cta">
        <span className="mono" style={{ color: 'var(--accent)' }}>
          DISPONÍVEL PARA SALVADOR E REGIÃO
        </span>
        <h2>
          Vamos gravar o próximo <em>projeto?</em>
        </h2>
        <a
          href={buildWhatsAppUrl(whatsappPhone)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          Chamar no WhatsApp →
        </a>
      </section>

      <footer className="site-footer">
        <span>
          © {new Date().getFullYear()} {brandName} ({handle}) — {city}
        </span>
        <span>
          Experiência desenvolvida por{' '}
          <a
            href={agencyUrl}
            target={agencyUrl.startsWith('http') ? '_blank' : undefined}
            rel={agencyUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="agency-link"
          >
            {agencyName}
          </a>
        </span>
      </footer>
    </div>
  );
}
