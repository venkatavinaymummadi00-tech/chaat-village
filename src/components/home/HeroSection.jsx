import React from 'react';
import { Link } from 'react-router-dom';
import content from '../../data/content.json';
import business from '../../data/business.json';
import { IMAGES } from '../../data/assets';

/**
 * Full-width immersive hero featuring the authentic bamboo interior of Chaat Village.
 * Keeps copy centered, legible, and immediately visible even if animations are disabled.
 */
export default function HeroSection() {
  return (
    <section className="hero" aria-label="Welcome to Chaat Village">
      <picture className="hero__picture">
        <img
          src={IMAGES.hero.src}
          alt={IMAGES.hero.alt}
          width={IMAGES.hero.width}
          height={IMAGES.hero.height}
          className="hero__image"
          fetchpriority="high"
          decoding="async"
        />
      </picture>

      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__content" data-hero-animate>
        <p className="hero__eyebrow">{content.hero.eyebrow}</p>
        <h1 className="heading-hero">
          {content.hero.headingLine1}
          <br />
          {content.hero.headingLine2}
        </h1>
        <p className="hero__description">{content.hero.description}</p>

        <div className="hero__actions">
          <Link to="/menu" className="btn btn--primary">
            {content.hero.primaryCta}
          </Link>
          <a href="#contact" className="btn btn--outline-light">
            {content.hero.secondaryCta}
          </a>
        </div>

        <div className="hero__meta" aria-label="Quick details">
          <span>{business.city}, {business.state}</span>
          <span className="hero__meta-dot" aria-hidden="true" />
          <span>Approx. {business.approxCostPerPerson} per person</span>
          <span className="hero__meta-dot" aria-hidden="true" />
          <span>{business.tagline}</span>
        </div>
      </div>
    </section>
  );
}
