import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import content from '../data/content.json';

/**
 * Clean not-found page keeping visitors oriented with clear links home and to the menu.
 */
export default function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found | Chaat Village Khammam';
  }, []);

  return (
    <section className="not-found">
      <div className="container">
        <p className="eyebrow" style={{ justifyContent: 'center' }}>
          {content.notFound.eyebrow}
        </p>
        <h1 className="heading-display">{content.notFound.heading}</h1>
        <p className="lead-text" style={{ marginInline: 'auto' }}>
          {content.notFound.description}
        </p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--primary">
            {content.notFound.homeCta}
          </Link>
          <Link to="/menu" className="btn btn--outline-dark">
            {content.notFound.menuCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
