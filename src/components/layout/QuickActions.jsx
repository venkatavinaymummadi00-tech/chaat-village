import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, UtensilsCrossed, MapPin, MessageCircle } from 'lucide-react';
import business from '../../data/business.json';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Compact mobile bottom navigation (<= 767px) with 4 tabs (Home, Menu, Directions, WhatsApp)
 * and discreet desktop floating WhatsApp button.
 */
export default function QuickActions() {
  const location = useLocation();
  const directionsUrl = business.maps.verifiedPinUrl || business.maps.directionsUrl;
  const isHome = location.pathname === '/';
  const isMenu = location.pathname === '/menu';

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

      <nav className="mobile-quick-bar" aria-label="Mobile bottom navigation">
        <Link
          to="/"
          className={`mobile-quick-bar__item${isHome ? ' is-active' : ''}`}
          aria-current={isHome ? 'page' : undefined}
        >
          <Home size={19} aria-hidden="true" />
          <span>Home</span>
        </Link>
        <Link
          to="/menu"
          className={`mobile-quick-bar__item${isMenu ? ' is-active' : ''}`}
          aria-current={isMenu ? 'page' : undefined}
        >
          <UtensilsCrossed size={19} aria-hidden="true" />
          <span>Menu</span>
        </Link>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-quick-bar__item"
        >
          <MapPin size={19} aria-hidden="true" />
          <span>Directions</span>
        </a>
        <a
          href={getGeneralWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-quick-bar__item mobile-quick-bar__item--accent"
        >
          <MessageCircle size={19} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </nav>
    </>
  );
}
