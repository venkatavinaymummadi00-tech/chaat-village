import React from 'react';
import { MessageCircle } from 'lucide-react';
import DietaryBadge from '../shared/DietaryBadge';
import { IMAGES } from '../../data/assets';
import { getMenuItemWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Clean typography-first menu item row with optional dish thumbnail,
 * FSSAI dietary mark, direct restaurant price, and contextual WhatsApp enquiry icon button.
 */
export default function MenuItemRow({ item, currency = '₹' }) {
  const image = item.imageKey ? IMAGES.food[item.imageKey] : null;

  return (
    <div className="menu-item">
      <div className="menu-item__info">
        {image && (
          <div className="menu-item__thumb">
            <img
              src={image.src}
              alt={image.alt || item.name}
              className="menu-item__thumb-img"
              width="72"
              height="54"
              loading="lazy"
              decoding="async"
            />
          </div>
        )}
        <div className="menu-item__badge-wrap">
          <DietaryBadge dietary={item.dietary} containsEgg={item.containsEgg} />
        </div>
        <div>
          <h3 className="menu-item__name">{item.name}</h3>
          {item.containsEgg && <span className="menu-item__note">Contains egg</span>}
        </div>
      </div>

      <div className="menu-item__right">
        <span className="menu-item__price">
          {currency}
          {item.price}
        </span>
        <a
          href={getMenuItemWhatsAppUrl(item.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="menu-item__wa"
          aria-label={`Enquire about ${item.name} on WhatsApp`}
          title={`Enquire about ${item.name}`}
        >
          <MessageCircle size={15} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
