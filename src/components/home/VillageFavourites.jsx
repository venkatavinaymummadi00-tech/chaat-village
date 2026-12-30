import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import content from '../../data/content.json';
import menuData from '../../data/menu.json';
import { IMAGES } from '../../data/assets';
import DietaryBadge from '../shared/DietaryBadge';
import { getMenuItemWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Refined 2-column horizontal tasting-menu showcase of six representative dishes.
 * Uses a distinctly different layout and imagery from Food Discovery so scrolling feels varied.
 */
export default function VillageFavourites() {
  const categoryMap = new Map(menuData.categories.map((cat) => [cat.id, cat.name]));
  const featuredItems = menuData.items.filter((item) => item.featured && item.available !== false);

  return (
    <section className="section section--warm section--bordered" aria-labelledby="favourites-heading" data-reveal>
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <p className="eyebrow">{content.favourites.eyebrow}</p>
            <h2 id="favourites-heading" className="heading-display">
              {content.favourites.heading}
            </h2>
            <p className="lead-text">{content.favourites.description}</p>
          </div>

          <Link to="/menu" className="btn btn--outline-dark">
            <span>{content.favourites.ctaLabel}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="tasting-grid">
          {featuredItems.map((item) => {
            const label = item.displayName || item.name;
            const image = item.imageKey ? IMAGES.food[item.imageKey] : null;
            const categoryName = categoryMap.get(item.categoryId) || '';

            return (
              <article key={item.id} className="tasting-card">
                <div className="tasting-card__media">
                  {image && (
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="tasting-card__img"
                      loading="lazy"
                      decoding="async"
                      width="320"
                      height="240"
                    />
                  )}
                </div>

                <div className="tasting-card__body">
                  <div className="tasting-card__top">
                    <span className="tasting-card__category">{categoryName}</span>
                    <DietaryBadge dietary={item.dietary} containsEgg={item.containsEgg} />
                  </div>

                  <h3 className="tasting-card__name">{label}</h3>

                  <div className="tasting-card__bottom">
                    <span className="tasting-card__price">
                      {menuData.currency}
                      {item.price}
                    </span>
                    <a
                      href={getMenuItemWhatsAppUrl(item.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="enquiry-link"
                      aria-label={`Enquire about ${item.name} on WhatsApp`}
                    >
                      <MessageCircle size={14} aria-hidden="true" />
                      <span>Enquire</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
