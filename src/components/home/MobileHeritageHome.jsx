import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import business from '../../data/business.json';
import menuData from '../../data/menu.json';
import { GALLERY_ITEMS, IMAGES } from '../../data/assets';
import { getOpenStatusIST } from '../../utils/dates';
import { filterMenuItems } from '../../utils/menuFilters';
import { getGeneralWhatsAppUrl, getMenuItemWhatsAppUrl } from '../../utils/whatsapp';
import DietaryBadge from '../shared/DietaryBadge';
import Lightbox from '../shared/Lightbox';

/**
 * Mobile-only Bamboo Heritage homepage experience (<= 767px).
 * Desktop renders the existing Home sections untouched.
 */
export default function MobileHeritageHome() {
  const [searchQuery, setSearchQuery] = useState('');
  const [dietFilter, setDietFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxItem, setLightboxItem] = useState(null);
  const galleryRef = useRef(null);

  const directionsUrl = business.maps.verifiedPinUrl || business.maps.directionsUrl;
  const openStatus = useMemo(() => getOpenStatusIST(business.openingHours), []);

  // Resolve a real circular thumbnail for ALL 10 categories without changing menu.json.
  const categoriesWithImages = useMemo(() => {
    return menuData.categories.map((cat) => {
      const directImage = cat.imageKey ? IMAGES.food[cat.imageKey] : null;
      const fallbackItem = !directImage
        ? menuData.items.find((item) => item.categoryId === cat.id && item.imageKey && IMAGES.food[item.imageKey])
        : null;
      const image = directImage || (fallbackItem ? IMAGES.food[fallbackItem.imageKey] : IMAGES.hero);
      return { ...cat, image };
    });
  }, []);

  // Featured dishes strictly from existing client-approved featured items.
  const popularItems = useMemo(() => {
    return menuData.items
      .filter((item) => item.featured)
      .map((item) => ({
        ...item,
        image: item.imageKey ? IMAGES.food[item.imageKey] : null,
      }));
  }, []);

  const isSearching = searchQuery.trim().length > 0 || dietFilter !== 'all';

  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    return filterMenuItems({
      items: menuData.items,
      categories: menuData.categories,
      selectedCategory: 'all',
      dietaryFilter: dietFilter,
      searchQuery,
    });
  }, [isSearching, dietFilter, searchQuery]);

  function handleGalleryScroll() {
    const el = galleryRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || el.clientWidth;
    if (cardWidth <= 0) return;
    const index = Math.round(el.scrollLeft / (cardWidth + 12));
    setActiveSlide(Math.max(0, Math.min(GALLERY_ITEMS.length - 1, index)));
  }

  function scrollToSlide(idx) {
    const el = galleryRef.current;
    if (!el) return;
    const card = el.children[idx];
    if (card) {
      el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' });
      setActiveSlide(idx);
    }
  }

  return (
    <div className="bh-home">
      {/* 1. Compact Hero Section */}
      <section className="bh-hero" aria-label="Welcome to Chaat Village, Khammam">
        <img
          src={IMAGES.hero.src}
          alt={IMAGES.hero.alt}
          className="bh-hero__bg"
          width={IMAGES.hero.width}
          height={IMAGES.hero.height}
          fetchpriority="high"
          decoding="async"
        />
        <div className="bh-hero__overlay" aria-hidden="true" />

        <div className="bh-hero__content">
          <h1 className="bh-hero__title">
            Chaat Village,{' '}
            <br />
            Khammam
          </h1>
          <p className="bh-hero__subtitle">
            Street Food. Village Vibes.{' '}
            <br />A True Khammam Favourite.
          </p>

          <div className="bh-hero__actions">
            <Link to="/menu" className="bh-btn bh-btn--primary">
              <span>Explore Menu</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bh-btn bh-btn--outline"
            >
              <Navigation size={14} aria-hidden="true" />
              <span>Navigate to Restaurant</span>
            </a>
          </div>
        </div>

        <div className="bh-hero__food-accent" aria-hidden="true">
          <img
            src={IMAGES.food.paniPuri.src}
            alt=""
            className="bh-hero__dish bh-hero__dish--main"
            width="120"
            height="90"
            decoding="async"
          />
          <img
            src={IMAGES.food.dahiPuri.src}
            alt=""
            className="bh-hero__dish bh-hero__dish--sub"
            width="88"
            height="66"
            decoding="async"
          />
        </div>
      </section>

      {/* 2. Quick Action Cards */}
      <section className="bh-section bh-quick-actions-wrap" aria-label="Quick contact actions">
        <div className="bh-quick-actions">
          <a href={business.contact.phoneHref} className="bh-action-card">
            <span className="bh-action-card__icon bh-action-card__icon--call" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
                <circle cx="12" cy="12" r="12" fill="#219653" />
                <path
                  d="M16.65 14.32l-1.93-.22a1.1 1.1 0 0 0-.91.32l-1.01 1.01a8.3 8.3 0 0 1-3.63-3.63l1.02-1.02c.24-.24.35-.58.31-.91l-.22-1.91a1.1 1.1 0 0 0-1.09-.97H7.96a1.1 1.1 0 0 0-1.1 1.14c.29 4.76 4.1 8.57 8.86 8.86a1.1 1.1 0 0 0 1.14-1.1v-1.23a1.1 1.1 0 0 0-.21-1.34z"
                  fill="#FFFFFF"
                />
              </svg>
            </span>
            <span className="bh-action-card__label">Call Now</span>
          </a>
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bh-action-card bh-action-card--wa"
          >
            <span className="bh-action-card__icon bh-action-card__icon--brand" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="24" height="24" fill="none">
                <path
                  d="M16 3C8.82 3 3 8.82 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.67-1.71A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3z"
                  fill="#25D366"
                />
                <path
                  d="M22.4 18.88c-.35-.18-2.06-1.02-2.38-1.13-.32-.12-.55-.18-.78.18-.23.35-.9 1.13-1.1 1.36-.2.23-.41.26-.76.09-.35-.18-1.48-.55-2.82-1.74-1.04-.93-1.74-2.07-1.95-2.42-.2-.35-.02-.54.15-.71.16-.16.35-.41.52-.61.18-.2.23-.35.35-.58.12-.23.06-.44-.03-.61-.09-.18-.78-1.89-1.07-2.59-.28-.68-.57-.59-.78-.6h-.67c-.23 0-.61.09-.93.44s-1.22 1.19-1.22 2.9 1.25 3.37 1.42 3.6c.18.23 2.46 3.76 5.96 5.27.83.36 1.48.57 1.99.73.84.27 1.6.23 2.2.14.67-.1 2.06-.84 2.35-1.66.29-.81.29-1.51.2-1.66-.09-.15-.32-.23-.67-.41z"
                  fill="#FFFFFF"
                />
              </svg>
            </span>
            <span className="bh-action-card__label">WhatsApp</span>
          </a>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bh-action-card"
          >
            <span className="bh-action-card__icon bh-action-card__icon--brand" aria-hidden="true">
              <svg viewBox="0 0 92.3 132.3" width="26" height="34" fill="none">
                <path fill="#1A73E8" d="M60.2 2.2C55.8.8 51 0 46.1 0 32 0 19.3 6.4 10.8 16.5l21.8 18.3L60.2 2.2z" />
                <path fill="#EA4335" d="M10.8 16.5C4.1 24.5 0 34.9 0 46.1c0 8.7 1.7 15.7 4.6 22l28-33.3-21.8-18.3z" />
                <path fill="#4285F4" d="M46.2 28.5c9.8 0 17.7 7.9 17.7 17.7 0 4.3-1.6 8.3-4.2 11.4 0 0 13.9-16.6 27.5-32.7-5.6-10.8-15.3-19-27-22.7L32.6 34.8c3.3-3.8 8.1-6.3 13.6-6.3" />
                <path fill="#FBBC04" d="M46.2 63.8c-9.8 0-17.7-7.9-17.7-17.7 0-4.3 1.5-8.3 4.1-11.3l-28 33.3c4.8 10.6 12.8 19.2 21 29.9l34.1-40.5c-3.3 3.9-8.1 6.3-13.5 6.3" />
                <path fill="#34A853" d="M59.1 109.2c15.4-24.1 33.3-35 33.3-63 0-7.7-1.9-14.9-5.2-21.3L25.6 98c2.6 3.4 5.3 7.3 7.9 11.3 9.4 14.5 6.8 23.1 12.8 23.1s3.4-8.7 12.8-23.2" />
              </svg>
            </span>
            <span className="bh-action-card__label">Directions</span>
          </a>
        </div>
      </section>

      {/* 3. Restaurant Information Card */}
      <section className="bh-section" aria-label="Restaurant location and hours">
        <div className="bh-info-card">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bh-info-row"
          >
            <span className="bh-info-row__icon">
              <MapPin size={18} aria-hidden="true" />
            </span>
            <div className="bh-info-row__body">
              <span className="bh-info-row__label">Our Location</span>
              <span className="bh-info-row__value">Chaat Village, Khammam, Telangana</span>
              <span className="bh-info-row__meta">{business.address.landmark}</span>
            </div>
            <ArrowRight size={15} className="bh-info-row__arrow" aria-hidden="true" />
          </a>

          <div className="bh-info-divider" />

          <div className="bh-info-row">
            <span className="bh-info-row__icon">
              <Clock size={18} aria-hidden="true" />
            </span>
            <div className="bh-info-row__body">
              <div className="bh-info-row__head">
                <span className="bh-info-row__label">Open Hours</span>
                {openStatus && (
                  <span
                    className={`bh-status-pill ${
                      openStatus.isOpen ? 'bh-status-pill--open' : 'bh-status-pill--closed'
                    }`}
                  >
                    {openStatus.label}
                  </span>
                )}
              </div>
              {business.openingHours.map((slot) => (
                <span key={slot.days} className="bh-info-row__hours">
                  <strong>{slot.days}:</strong> {slot.hours}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Menu Search */}
      <section className="bh-section" aria-label="Search menu items">
        <div className="bh-search-bar">
          <Search size={17} className="bh-search-bar__icon" aria-hidden="true" />
          <label htmlFor="bh-menu-search" className="sr-only">
            Search menu items
          </label>
          <input
            id="bh-menu-search"
            type="search"
            className="bh-search-bar__input"
            placeholder="Search menu items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="bh-search-bar__clear"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className={`bh-search-bar__filter${showFilters || dietFilter !== 'all' ? ' is-active' : ''}`}
            aria-label="Filter menu items"
            aria-expanded={showFilters}
            onClick={() => setShowFilters((prev) => !prev)}
          >
            <SlidersHorizontal size={16} aria-hidden="true" />
          </button>
        </div>

        {showFilters && (
          <div className="bh-filter-chips" role="group" aria-label="Filter by dietary preference">
            {[
              { id: 'all', label: 'All' },
              { id: 'veg', label: 'Veg' },
              { id: 'nonveg', label: 'Non-Veg' },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                className={`bh-chip${dietFilter === option.id ? ' is-active' : ''}`}
                aria-pressed={dietFilter === option.id}
                onClick={() => setDietFilter(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}

        {isSearching && (
          <div className="bh-search-results">
            <div className="bh-search-results__head">
              <span>
                {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'}
              </span>
              <button
                type="button"
                className="bh-text-btn"
                onClick={() => {
                  setSearchQuery('');
                  setDietFilter('all');
                }}
              >
                Clear all
              </button>
            </div>

            {searchResults.length === 0 ? (
              <div className="bh-empty-state">
                <p>No dishes matched &ldquo;{searchQuery || dietFilter}&rdquo;.</p>
                <button
                  type="button"
                  className="bh-btn bh-btn--primary"
                  onClick={() => {
                    setSearchQuery('');
                    setDietFilter('all');
                  }}
                >
                  Reset Search
                </button>
              </div>
            ) : (
              <div className="bh-result-list">
                {searchResults.slice(0, 12).map((item) => {
                  const img = item.imageKey ? IMAGES.food[item.imageKey] : null;
                  return (
                    <div key={item.id} className="bh-result-item">
                      {img && (
                        <img
                          src={img.src}
                          alt={img.alt || item.name}
                          className="bh-result-item__img"
                          width="56"
                          height="42"
                          loading="lazy"
                        />
                      )}
                      <div className="bh-result-item__body">
                        <div className="bh-result-item__title">
                          <DietaryBadge dietary={item.dietary} containsEgg={item.containsEgg} />
                          <span>{item.name}</span>
                        </div>
                        <span className="bh-result-item__price">
                          {menuData.currency}
                          {item.price}
                        </span>
                      </div>
                      <a
                        href={getMenuItemWhatsAppUrl(item.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bh-result-item__wa"
                        aria-label={`Enquire about ${item.name} on WhatsApp`}
                      >
                        <MessageCircle size={15} aria-hidden="true" />
                      </a>
                    </div>
                  );
                })}
                {searchResults.length > 12 && (
                  <Link
                    to={`/menu?${new URLSearchParams({
                      ...(dietFilter !== 'all' ? { diet: dietFilter } : {}),
                      ...(searchQuery.trim() ? { q: searchQuery.trim() } : {}),
                    }).toString()}`}
                    className="bh-see-all-link"
                  >
                    View all {searchResults.length} matching items in Menu →
                  </Link>
                )}
              </div>
            )}
          </div>
        )}
      </section>

      {/* 5. Browse by Category (ALL 10 categories) */}
      <section className="bh-section bh-section--bleed" aria-labelledby="bh-categories-heading">
        <div className="bh-section__head">
          <h2 id="bh-categories-heading" className="bh-heading">
            Browse by Category
          </h2>
          <Link to="/menu" className="bh-section__link">
            See all
          </Link>
        </div>

        <div className="bh-category-row">
          {categoriesWithImages.map((cat) => (
            <Link
              key={cat.id}
              to={`/menu?category=${cat.id}`}
              className="bh-cat-card"
            >
              <span className="bh-cat-card__thumb">
                <img
                  src={cat.image.src}
                  alt={cat.name}
                  className="bh-cat-card__img"
                  width="64"
                  height="64"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="bh-cat-card__label">{cat.shortLabel || cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Popular at Chaat Village (2-column grid of approved featured items) */}
      <section className="bh-section" aria-labelledby="bh-popular-heading">
        <div className="bh-section__head">
          <h2 id="bh-popular-heading" className="bh-heading">
            Popular at Chaat Village
          </h2>
          <Link to="/menu" className="bh-section__link">
            Full Menu
          </Link>
        </div>

        <div className="bh-popular-grid">
          {popularItems.map((item) => (
            <Link
              key={item.id}
              to={`/menu?category=${item.categoryId}&q=${encodeURIComponent(item.displayName || item.name)}`}
              className="bh-food-card"
            >
              <div className="bh-food-card__media">
                {item.image && (
                  <img
                    src={item.image.src}
                    alt={item.image.alt || item.name}
                    className="bh-food-card__img"
                    width="240"
                    height="180"
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>
              <div className="bh-food-card__body">
                <div className="bh-food-card__meta">
                  <DietaryBadge dietary={item.dietary} containsEgg={item.containsEgg} />
                  <h3 className="bh-food-card__name">{item.displayName || item.name}</h3>
                </div>
                <span className="bh-food-card__price">
                  {menuData.currency}
                  {item.price}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. Our Village Ambience (swipeable gallery with pagination dots + lightbox) */}
      <section className="bh-section bh-section--bleed" aria-labelledby="bh-ambience-heading">
        <div className="bh-section__head">
          <h2 id="bh-ambience-heading" className="bh-heading">
            Our Village Ambience
          </h2>
        </div>

        <div
          ref={galleryRef}
          className="bh-ambience-track"
          onScroll={handleGalleryScroll}
        >
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="bh-ambience-card"
              onClick={() => setLightboxItem(item)}
              aria-label={`View larger photo: ${item.caption}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="bh-ambience-card__img"
                width="320"
                height="210"
                loading="lazy"
                decoding="async"
              />
              <span className="bh-ambience-card__caption">{item.caption}</span>
            </button>
          ))}
        </div>

        <div className="bh-dots" role="tablist" aria-label="Gallery slides">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeSlide === idx}
              aria-label={`Go to slide ${idx + 1}`}
              className={`bh-dot${activeSlide === idx ? ' is-active' : ''}`}
              onClick={() => scrollToSlide(idx)}
            />
          ))}
        </div>
      </section>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
