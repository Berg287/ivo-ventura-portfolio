import { buildWhatsAppUrl } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';

export function FooterCta() {
  const { brandName, handle, city, whatsappPhone, agencyName, agencyUrl } = SITE_CONFIG;

  return (
    <div id="contato" className="rw-footer-wrap">
      <div className="wrap">
        <section className="rw-cta">
          <h2>Vamos gravar o próximo projeto?</h2>
          <p>Disponível para festas, eventos corporativos, marcas e edição remota.</p>
          <a
            href={buildWhatsAppUrl(whatsappPhone)}
            target="_blank"
            rel="noopener noreferrer"
            className="rw-btn-solid"
          >
            Chamar no WhatsApp →
          </a>
        </section>

        <footer className="rw-footer">
          <span>
            © {new Date().getFullYear()} {brandName} ({handle}) · {city}
          </span>
          <span>
            Experiência criada por{' '}
            <a
              href={agencyUrl}
              target={agencyUrl.startsWith('http') ? '_blank' : undefined}
              rel={agencyUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="rw-agency-link"
            >
              {agencyName}
            </a>
          </span>
        </footer>
      </div>
    </div>
  );
}
