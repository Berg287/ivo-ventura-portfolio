import { buildWhatsAppUrl } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';

/**
 * Ato 5 — Fechamento Cinematográfico (Resolution & Hold):
 * Retorno sutil da lente de cinema + contatos reais do Ivo (WhatsApp, E-mail, Instagram) + assinatura da empresa.
 */
export function FooterCta() {
  const {
    brandName,
    handle,
    instagramUrl,
    email,
    phoneDisplay,
    city,
    whatsappPhone,
    agencyName,
    agencyUrl,
    heroMedia,
  } = SITE_CONFIG;

  return (
    <div id="contato" className="res-footer-wrap">
      <div
        className="res-lens-bg"
        style={{ backgroundImage: `url('${heroMedia.cinemaLensUrl}')` }}
        aria-hidden="true"
      />
      <div className="res-lens-scrim" aria-hidden="true" />

      <div className="wrap res-footer-inner">
        <section className="rw-cta">
          <p className="tl-mono" style={{ color: 'var(--muted-gray)', marginBottom: 16 }}>
            DISPONÍVEL PARA SALVADOR E REGIÃO
          </p>
          <h2>Vamos gravar o próximo projeto?</h2>
          <p className="res-sub">
            Festas, eventos corporativos, fotografia profissional e edição remota.
          </p>
          <a
            href={buildWhatsAppUrl(whatsappPhone)}
            target="_blank"
            rel="noopener noreferrer"
            className="rw-btn-solid btn-wipe-dark"
          >
            <span>Chamar no WhatsApp · {phoneDisplay} →</span>
          </a>

          <div className="res-contacts">
            <a href={`mailto:${email}`} className="emil-link">
              {email}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="emil-link"
            >
              {handle}
            </a>
          </div>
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
