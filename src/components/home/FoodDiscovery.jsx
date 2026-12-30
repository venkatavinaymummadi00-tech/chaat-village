import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import content from '../../data/content.json';
import menuData from '../../data/menu.json';
import { IMAGES } from '../../data/assets';

/**
 * Asymmetric editorial Bento grid for food discovery.
 * Uses 5 completely distinct category photos (zero repetition with Village Favourites)
 * plus a rich charcoal directory tile linking directly to the remaining 5 categories.
 */
export default function FoodDiscovery() {
  const featuredCategories = menuData.categories.filter((cat) => cat.featured);
  const otherCategories = menuData.categories.filter((cat) => !cat.featured);
  const totalItems = menuData.items.filter((item) => item.available !== false).length;

  function getCategoryCount(categoryId) {
    return menuData.items.filter(
      (item) => item.categoryId === categoryId && item.available !== false
    ).length;
  }

  return (
    <section className="section" aria-labelledby="discovery-heading" data-reveal>
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <p className="eyebrow">{content.discovery.eyebrow}</p>
            <h2 id="discovery-heading" className="heading-display">
              {content.discovery.heading}
            </h2>
            <p className="lead-text">{content.discovery.description}</p>
          </div>

          <Link to="/menu" className="text-link">
            <span>{content.discovery.viewAllLabel}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="bento-grid">
          {featuredCategories.map((category, index) => {
            const image = IMAGES.food[category.imageKey];
            const count = getCategoryCount(category.id);

            return (
              <Link
                key={category.id}
                to={`/menu?category=${category.id}`}
                className={`bento-tile bento-tile--${index}`}
              >
                {image && (
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="bento-tile__img"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <div className="bento-tile__scrim" aria-hidden="true" />
                <div className="bento-tile__content">
                  <div>
                    <h3 className="bento-tile__title">{category.shortLabel}</h3>
                    <span className="bento-tile__meta">
                      {count} {count === 1 ? 'dish' : 'dishes'}
                    </span>
                  </div>
                  <span className="bento-tile__icon" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            );
          })}

          <div className="bento-directory">
            <div>
              <p className="bento-directory__eyebrow">More from the kitchen</p>
              <h3 className="bento-directory__title">
                {totalItems} freshly prepared items across 10 categories.
              </h3>
            </div>

            <div className="bento-directory__links" aria-label="Additional menu categories">
              {otherCategories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/menu?category=${cat.id}`}
                  className="bento-directory__chip"
                >
                  {cat.name}
                </Link>
              ))}
            </div>

            <Link to="/menu" className="btn btn--primary btn--compact" style={{ alignSelf: 'flex-start' }}>
              <span>Explore Full Menu</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
