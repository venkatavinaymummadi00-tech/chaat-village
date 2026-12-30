import React from 'react';
import { Link } from 'react-router-dom';
import business from '../../data/business.json';
import { IMAGES } from '../../data/assets';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Minimal brand footer containing verified business contact details,
 * key links, opening hours, and a dynamic copyright year.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();
  const verifiedPlatforms = Object.values(business.platforms).filter((item) => item.url);
  const availableDeliveryText = [
    business.platforms.swiggy.available ? 'Swiggy' : null,
    business.platforms.zomato.available ? 'Zomato' : null,
  ]
    .filter(Boolean)
    .join(' & ');

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-mark">
              <span className="brand-mark__accent desktop-only" aria-hidden="true" />
              <span className="desktop-only">{business.name}</span>
              <img
                src={IMAGES.logo.src}
                alt={business.displayName}
                className="brand-mark__logo mobile-only"
                width="795"
                height="634"
              />
            </Link>
            <p className="footer-brand__tagline">{business.tagline}</p>
            <p className="footer-brand__desc">{business.shortDescription}</p>
          </div>

          <div>
            <h2 className="footer-col__title">Explore</h2>
            <ul className="footer-links">
              <li>
                <Link to="/menu">Menu</Link>
              </li>
              <li>
                <Link to="/#our-village">Our Village</Link>
              </li>
              <li>
                <Link to="/#offers">Offers</Link>
              </li>
              <li>
                <Link to="/#contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-col__title">Visit Us</h2>
            <p className="footer-info">{business.address.line1}</p>
            <p className="footer-info">{business.address.landmark}</p>
            <p className="footer-info">
              {business.address.city}, {business.address.state} {business.address.postalCode}
            </p>
            <p className="footer-info">
              <a
                href={business.maps.verifiedPinUrl || business.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
            </p>
            <p className="footer-info" style={{ marginTop: '0.75rem' }}>
              <a href={business.contact.phoneHref}>{business.contact.phoneDisplay}</a>
            </p>
            <p className="footer-info">
              <a href={getGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                WhatsApp Enquiry
              </a>
            </p>
          </div>

          <div>
            <h2 className="footer-col__title">Opening Hours</h2>
            {business.openingHours.map((slot) => (
              <p key={slot.days} className="footer-info">
                <strong>{slot.days}</strong>
                <br />
                {slot.hours}
              </p>
            ))}

            {availableDeliveryText && (
              <p className="footer-platforms">Also listed on {availableDeliveryText}</p>
            )}

            {verifiedPlatforms.length > 0 && (
              <ul className="footer-links" style={{ marginTop: '0.75rem' }}>
                {verifiedPlatforms.map((platform) => (
                  <li key={platform.label}>
                    <a href={platform.url} target="_blank" rel="noopener noreferrer">
                      {platform.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <p style={{ margin: 0 }}>
            © {currentYear} {business.displayName}, {business.city}. All rights reserved.
          </p>
          <p style={{ margin: 0 }}>Approx. {business.approxCostPerPerson} per person</p>
        </div>
      </div>
    </footer>
  );
}
