import React, { useState } from 'react';
import content from '../../data/content.json';
import { GALLERY_ITEMS } from '../../data/assets';
import Lightbox from '../shared/Lightbox';

/**
 * Editorial 3-photo architectural mosaic showcasing genuine warm-graded
 * corners of Chaat Village with accessible click-to-enlarge lightbox.
 */
export default function GallerySection() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section className="section" aria-labelledby="gallery-heading" data-reveal>
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">{content.gallery.eyebrow}</p>
          <h2 id="gallery-heading" className="heading-display">
            {content.gallery.heading}
          </h2>
          <p className="lead-text">{content.gallery.description}</p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-item gallery-item--${index}`}
              onClick={() => setSelectedItem(item)}
              aria-label={`View larger photo: ${item.caption}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className={item.imgClass || ''}
                loading="lazy"
                decoding="async"
              />
              <span className="gallery-item__caption">{item.caption}</span>
            </button>
          ))}
        </div>
      </div>

      <Lightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}
