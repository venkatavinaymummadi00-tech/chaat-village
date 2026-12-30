import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import content from '../../data/content.json';
import business from '../../data/business.json';
import { IMAGES } from '../../data/assets';
import { getVisitWhatsAppUrl, getDeliveryWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Location, opening hours, and contact hub.
 * Uses a lightweight click-to-load map preview so initial page load stays fast.
 */
export default function LocationContact() {
  const [showMap, setShowMap] = useState(false);
  const directionsUrl = business.maps.verifiedPinUrl || business.maps.directionsUrl;
  const mapQuery = encodeURIComponent(
    `${business.displayName}, ${business.address.full}`
  );

  return (
    <section
      id="contact"
      className="section section--bordered"
      aria-labelledby="contact-heading"
      data-reveal
    >
      <div className="container">
        <div className="contact-layout">
          <div>
            <p className="eyebrow">{content.contact.eyebrow}</p>
            <h2 id="contact-heading" className="heading-display">
              {content.contact.heading}
            </h2>
            <p className="lead-text">{content.contact.description}</p>

            <div className="contact-details">
              <div className="contact-row">
                <span className="contact-row__label">Address</span>
                <span className="contact-row__value">
                  {business.address.line1}, {business.address.landmark},{' '}
                  {business.address.city} {business.address.postalCode}
                </span>
              </div>

              <div className="contact-row">
                <span className="contact-row__label">Hours</span>
                <div className="contact-row__value">
                  {business.openingHours.map((slot) => (
                    <div key={slot.days} className="contact-hours-line">
                      <span>{slot.days}</span>
                      <strong>{slot.hours}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-row__label">Phone</span>
                <span className="contact-row__value">
                  <a href={business.contact.phoneHref} className="text-link">
                    {business.contact.phoneDisplay}
                  </a>
                </span>
              </div>

              <div className="contact-row">
                <span className="contact-row__label">Services</span>
                <span className="contact-row__value">
                  {business.services.join(' · ')}
                </span>
              </div>
            </div>

            <div className="contact-actions">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <MapPin size={16} aria-hidden="true" />
                <span>{content.contact.directionsLabel}</span>
              </a>

              <a href={business.contact.phoneHref} className="btn btn--outline-dark">
                <Phone size={16} aria-hidden="true" />
                <span>{content.contact.callLabel}</span>
              </a>

              <a
                href={getVisitWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--subtle"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>{content.contact.whatsappLabel}</span>
              </a>
            </div>

            <div className="contact-delivery">
              <a
                href={getDeliveryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-link--muted"
              >
                <span>{content.contact.deliveryLabel}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="contact-visual">
            <div className="contact-photo">
              <img
                src={IMAGES.entrance.src}
                alt={IMAGES.entrance.alt}
                className={IMAGES.entrance.imgClass}
                loading="lazy"
                decoding="async"
                width="800"
                height="600"
              />
            </div>

            <div className="map-preview">
              <div>
                <p className="map-preview__text">
                  <strong>Find us above Union Bank</strong> — Dwaraka Nagar / Kaviraj Nagar, Khammam
                </p>
              </div>
              {!showMap ? (
                <button
                  type="button"
                  className="btn btn--outline-dark btn--compact"
                  onClick={() => setShowMap(true)}
                >
                  Load Map
                </button>
              ) : (
                <iframe
                  title="Chaat Village Khammam Location Map"
                  className="map-preview__frame"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
