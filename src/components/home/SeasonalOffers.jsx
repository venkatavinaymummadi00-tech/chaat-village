import React from 'react';
import { MessageCircle } from 'lucide-react';
import content from '../../data/content.json';
import offersData from '../../data/offers.json';
import { getActiveOffers, formatValidityRange } from '../../utils/dates';
import { getOfferWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Seasonal offers ledger driven strictly by src/data/offers.json.
 * Only displays approved, enabled, and currently active offers (checked in IST).
 * Automatically hides the entire section if no active offers remain.
 */
export default function SeasonalOffers() {
  const activeOffers = getActiveOffers(offersData.offers);

  if (activeOffers.length === 0) {
    return null;
  }

  const validityText = formatValidityRange(activeOffers) || content.offers.validityLabel;

  return (
    <section
      id="offers"
      className="section section--warm section--bordered"
      aria-labelledby="offers-heading"
      data-reveal
    >
      <div className="container">
        <div className="offers-layout">
          <div>
            <p className="eyebrow">{content.offers.eyebrow}</p>
            <h2 id="offers-heading" className="heading-display">
              {content.offers.heading}
            </h2>
            <p className="lead-text">{content.offers.description}</p>
            <p className="offers-validity">{validityText}</p>
          </div>

          <div className="offers-list">
            {activeOffers.map((offer) => (
              <div key={offer.id} className="offer-row">
                <div>
                  <h3 className="offer-row__name">{offer.name}</h3>
                  {offer.description && <p className="offer-row__desc">{offer.description}</p>}
                </div>

                <span className="offer-row__price">₹{offer.price}</span>

                <a
                  href={getOfferWhatsAppUrl(offer.name, offer.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--subtle btn--compact offer-row__cta"
                  aria-label={`Enquire about ${offer.name} for ₹${offer.price} on WhatsApp`}
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>Enquire</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
