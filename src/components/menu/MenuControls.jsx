import React from 'react';
import { Search, X } from 'lucide-react';
import content from '../../data/content.json';

/**
 * Sticky search bar, dietary toggles (All / Veg / Non-Veg), and category tabs
 * for the digital menu page.
 */
export default function MenuControls({
  categories,
  selectedCategory,
  onSelectCategory,
  dietaryFilter,
  onSelectDietary,
  searchQuery,
  onSearchChange,
}) {
  return (
    <div className="menu-controls">
      <div className="container">
        <div className="menu-controls__top">
          <div className="menu-search">
            <Search size={16} className="menu-search__icon" aria-hidden="true" />
            <label htmlFor="menu-search-input" className="sr-only">
              Search menu items or categories
            </label>
            <input
              id="menu-search-input"
              type="search"
              className="menu-search__input"
              placeholder={content.menuPage.searchPlaceholder}
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="menu-search__clear"
                aria-label="Clear search"
                onClick={() => onSearchChange('')}
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="menu-filters" role="group" aria-label="Dietary filter">
            <button
              type="button"
              className={`filter-btn${dietaryFilter === 'all' ? ' is-active' : ''}`}
              aria-pressed={dietaryFilter === 'all'}
              onClick={() => onSelectDietary('all')}
            >
              All
            </button>
            <button
              type="button"
              className={`filter-btn filter-btn--veg${dietaryFilter === 'veg' ? ' is-active' : ''}`}
              aria-pressed={dietaryFilter === 'veg'}
              onClick={() => onSelectDietary('veg')}
            >
              Veg
            </button>
            <button
              type="button"
              className={`filter-btn filter-btn--nonveg${dietaryFilter === 'nonveg' ? ' is-active' : ''}`}
              aria-pressed={dietaryFilter === 'nonveg'}
              onClick={() => onSelectDietary('nonveg')}
            >
              Non-Veg
            </button>
          </div>
        </div>

        <div className="category-tabs" role="tablist" aria-label="Menu categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            className={`category-tab${selectedCategory === 'all' ? ' is-active' : ''}`}
            onClick={() => onSelectCategory('all')}
          >
            All Categories
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              className={`category-tab${selectedCategory === category.id ? ' is-active' : ''}`}
              onClick={() => onSelectCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
