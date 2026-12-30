import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, MapPin, MessageCircle } from 'lucide-react';
import business from '../../data/business.json';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Compact mobile bottom action bar (<= 767px) and discreet desktop floating WhatsApp button.
 * Only one floating control is visible per screen size to avoid overlapping content.
 */
export default function QuickActions() {
  const directionsUrl = business.maps.verifiedPinUrl || business.maps.directionsUrl;

  return (
    <>
      <a
        href={getGeneralWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa"
        aria-label="Chat with Chaat Village on WhatsApp"
      >
        <MessageCircle size={22} aria-hidden="true" />
      </a>

      <nav className="mobile-quick-bar" aria-label="Quick actions">
        <Link to="/menu" className="mobile-quick-bar__item">
          <UtensilsCrossed size={18} aria-hidden="true" />
          <span>Menu</span>
        </Link>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-quick-bar__item"
        >
          <MapPin size={18} aria-hidden="true" />
          <span>Directions</span>
        </a>
        <a
          href={getGeneralWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-quick-bar__item mobile-quick-bar__item--accent"
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </nav>
    </>
  );
}
