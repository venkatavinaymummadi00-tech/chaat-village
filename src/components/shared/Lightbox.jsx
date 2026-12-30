import React, { useEffect } from 'react';
import { X } from 'lucide-react';

/**
 * Accessible image lightbox triggered only when a visitor clicks a gallery photo.
 * Supports closing via Escape key, close button, or backdrop click.
 */
export default function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox__close"
        onClick={onClose}
        aria-label="Close image preview"
        autoFocus
      >
        <X size={20} />
      </button>

      <figure className="lightbox__figure" onClick={(event) => event.stopPropagation()}>
        <img className="lightbox__image" src={item.src} alt={item.alt} />
        {item.caption && <figcaption className="lightbox__caption">{item.caption}</figcaption>}
      </figure>
    </div>
  );
}
