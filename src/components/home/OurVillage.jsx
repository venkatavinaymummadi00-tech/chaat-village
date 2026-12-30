import React from 'react';
import { ArrowRight } from 'lucide-react';
import content from '../../data/content.json';
import business from '../../data/business.json';
import { IMAGES } from '../../data/assets';

/**
 * Editorial storytelling section featuring warm-graded authentic restaurant photography.
 * Frames the iconic yellow scooter bamboo corner and clean green welcome entrance.
 */
export default function OurVillage() {
  return (
    <section id="our-village" className="section" aria-labelledby="village-heading" data-reveal>
      <div className="container">
        <div className="experience-layout">
          <div className="experience-media">
            <div className="experience-media__primary">
              <img
                src={IMAGES.interior02.src}
                alt={IMAGES.interior02.alt}
                className={IMAGES.interior02.imgClass}
                loading="lazy"
                decoding="async"
                width="800"
                height="600"
              />
            </div>
            <div className="experience-media__secondary">
              <img
                src={IMAGES.entrance.src}
                alt={IMAGES.entrance.alt}
                className={IMAGES.entrance.imgClass}
                loading="lazy"
                decoding="async"
                width="600"
                height="800"
              />
            </div>
          </div>

          <div className="experience-content">
            <p className="eyebrow">{content.experience.eyebrow}</p>
            <h2 id="village-heading" className="heading-display">
              {content.experience.heading}
            </h2>
            <p className="experience-quote">“{business.tagline}”</p>
            <p className="body-text">{content.experience.body}</p>

            <ul className="experience-highlights">
              {content.experience.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="experience-content__actions">
              <a href="#contact" className="text-link">
                <span>{content.experience.ctaLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
