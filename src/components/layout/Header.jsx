import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle, MapPin } from 'lucide-react';
import business from '../../data/business.json';
import content from '../../data/content.json';
import { IMAGES } from '../../data/assets';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Main site header with accessible desktop navigation and slide-down mobile menu.
 */
export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const toggleRef = useRef(null);

  // Close mobile menu when route or hash changes.
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  // Allow keyboard users to dismiss the mobile menu with Escape.
  useEffect(() => {
    if (!mobileOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  function isActiveLink(to) {
    if (to === '/') {
      return location.pathname === '/' && !location.hash;
    }
    if (to === '/menu') {
      return location.pathname === '/menu';
    }
    if (to.startsWith('/#')) {
      return location.pathname === '/' && location.hash === to.slice(1);
    }
    return false;
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="brand-mark" aria-label={`${business.displayName} — Home`}>
            <img
              src={IMAGES.logo.src}
              alt={business.displayName}
              className="brand-mark__logo"
              width="795"
              height="634"
            />
          </Link>

          <a
            href={business.maps.verifiedPinUrl || business.maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="site-header__location"
            aria-label="Open Chaat Village, Khammam on Google Maps"
          >
            <MapPin size={14} aria-hidden="true" />
            <span>Chaat Village, Khammam</span>
          </a>

          <nav className="site-nav" aria-label="Primary navigation">
            {content.nav.links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`site-nav__link${isActiveLink(link.to) ? ' is-active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="site-header__actions">
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--compact"
              aria-label="Contact Chaat Village on WhatsApp"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>{content.nav.whatsappCta}</span>
            </a>

            <button
              ref={toggleRef}
              type="button"
              className="nav-toggle"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <nav id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation">
          <div className="mobile-menu__links">
            {content.nav.links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`mobile-menu__link${isActiveLink(link.to) ? ' is-active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
            style={{ width: '100%' }}
          >
            <MessageCircle size={17} aria-hidden="true" />
            <span>{content.nav.whatsappCta}</span>
          </a>
        </nav>
      )}
    </>
  );
}
