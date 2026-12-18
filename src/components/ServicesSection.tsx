import { useState } from 'react';
import { SERVICES, buildWhatsAppUrl } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';

/**
 * Pure-white Runway editorial contrast band for the 3 services
 * with live photographic preview on hover/focus.
 */
export function ServicesSection() {
  const [activePreview, setActivePreview] = useState(SERVICES[0].previewUrl);

  return (
    <section id="servicos" className="rw-services">
      <div className="wrap">
        <div className="rw-services-head">
          <h2>Três frentes de entrega.</h2>
          <p>Captação ágil no evento e finalização com ritmo para redes sociais e campanhas.</p>
        </div>

        <div className="rw-services-layout">
          <div className="rw-services-list">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="rw-srv-row"
                onMouseEnter={() => setActivePreview(service.previewUrl)}
                onFocus={() => setActivePreview(service.previewUrl)}
              >
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <a
                  href={buildWhatsAppUrl(SITE_CONFIG.whatsappPhone, service.whatsappTopic)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rw-srv-link"
                  aria-label={`Orçar ${service.title} no WhatsApp`}
                >
                  Orçar →
                </a>
              </div>
            ))}
          </div>

          <div className="rw-services-preview" aria-hidden="true">
            <img key={activePreview} src={activePreview} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
