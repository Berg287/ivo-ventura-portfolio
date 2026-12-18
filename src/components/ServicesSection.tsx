import { SERVICES, buildWhatsAppUrl } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';

/**
 * Warm solar editorial band highlighting the 3 core services
 * with pre-filled WhatsApp quote actions.
 */
export function ServicesSection() {
  return (
    <section id="servicos" className="section-warm">
      <div className="wrap">
        <div className="section-header">
          <div>
            <span
              className="mono"
              style={{ color: 'var(--muted-dark)', display: 'block', marginBottom: 8 }}
            >
              SERVIÇOS
            </span>
            <h2>Simplicidade no que importa.</h2>
          </div>
          <p style={{ maxWidth: 340, color: 'var(--muted-dark)', fontSize: 15 }}>
            Da captação ágil no evento à finalização com cor e ritmo para redes sociais e marcas.
          </p>
        </div>

        <div>
          {SERVICES.map((service) => (
            <div key={service.number} className="srv-row">
              <span className="mono">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a
                href={buildWhatsAppUrl(SITE_CONFIG.whatsappPhone, service.whatsappTopic)}
                target="_blank"
                rel="noopener noreferrer"
                className="srv-cta"
              >
                Orçar →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
