import React from 'react';

/**
 * Standard Indian FSSAI-style Vegetarian / Non-Vegetarian symbol.
 * Always includes accessible screen-reader text so dietary meaning
 * is never communicated by colour alone.
 */
export default function DietaryBadge({ dietary = 'veg', containsEgg = false }) {
  const isNonVeg = dietary === 'nonveg';
  const label = containsEgg
    ? 'Contains Egg (Non-vegetarian)'
    : isNonVeg
      ? 'Non-vegetarian'
      : 'Vegetarian';

  return (
    <span
      className={`dietary-badge${isNonVeg ? ' dietary-badge--nonveg' : ''}`}
      role="img"
      aria-label={label}
      title={label}
    />
  );
}
