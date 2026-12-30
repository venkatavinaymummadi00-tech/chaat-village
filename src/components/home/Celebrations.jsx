import React from 'react';
import { MessageCircle } from 'lucide-react';
import content from '../../data/content.json';
import { IMAGES } from '../../data/assets';
import { getPartySpaceWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Full-bleed atmospheric celebration & party space enquiry band.
 * Uses the glowing bamboo dining space as an immersive backdrop with a rich warm scrim.
 */
export default function Celebrations() {
  return (
    <section className="celebrations-band" aria-labelledby="celebrations-heading" data-reveal>
      <img
        src={IMAGES.hero.src}
        alt=""
        aria-hidden="true"
        className="celebrations-band__bg"
        loading="lazy"
        decoding="async"
      />
      <div className="celebrations-band__scrim" aria-hidden="true" />

      <div className="container celebrations-band__inner">
        <div className="celebrations-band__content">
          <p className="eyebrow">{content.celebrations.eyebrow}</p>
          <h2 id="celebrations-heading" className="heading-display">
            {content.celebrations.heading}
          </h2>
          <p className="lead-text">{content.celebrations.description}</p>
          <div className="celebrations-band__actions">
            <a
              href={getPartySpaceWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>{content.celebrations.ctaLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
