import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES, buildWhatsAppUrl } from '../data/portfolio';
import { SITE_CONFIG } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

/**
 * Narrativa interativa controlada pelo scroll (GSAP ScrollTrigger):
 * À medida que o visitante rola pelos 3 pilares (Videomaker, Editor, Fotógrafo),
 * o palco visual fixo faz transição cinematográfica entre as 3 fotos reais do Ivo em ação.
 */
export function ScrollStorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    stepRefs.current.forEach((stepEl, index) => {
      if (!stepEl) return;
      const trigger = ScrollTrigger.create({
        trigger: stepEl,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveIndex(index),
        onEnterBack: () => setActiveIndex(index),
      });
      triggers.push(trigger);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section id="pilares" className="story-section">
      <div className="wrap">
        <div className="story-header">
          <h2>Três frentes, um só padrão de entrega.</h2>
          <p>
            Da captação estabilizada no evento à finalização na timeline — cada etapa pensada para
            transmitir autoridade e confiança para sua marca ou evento.
          </p>
        </div>

        <div className="story-grid">
          {/* Sticky visual frame that morphs across the 3 real action photos on scroll */}
          <div className="story-visual-col">
            <div className="story-sticky-frame">
              {SERVICES.map((service, index) => (
                <div
                  key={service.id}
                  className={`story-photo-layer${activeIndex === index ? ' is-active' : ''}`}
                >
                  <img src={service.photoUrl} alt={service.photoAlt} loading="lazy" />
                  <div className="story-photo-tag">
                    <span>{service.roleLabel}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Scrolling chapters */}
          <div className="story-steps-col">
            {SERVICES.map((service, index) => (
              <div
                key={service.id}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                className={`story-step${activeIndex === index ? ' is-active' : ''}`}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <span className="story-role">{service.roleLabel}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <ul className="story-highlights">
                  {service.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <a
                  href={buildWhatsAppUrl(SITE_CONFIG.whatsappPhone, service.whatsappTopic)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rw-srv-link"
                  aria-label={`Orçar ${service.title} no WhatsApp`}
                >
                  Solicitar orçamento →
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
