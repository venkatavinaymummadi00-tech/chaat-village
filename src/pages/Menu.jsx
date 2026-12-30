import React, { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Clock, RotateCcw } from 'lucide-react';
import business from '../data/business.json';
import content from '../data/content.json';
import menuData from '../data/menu.json';
import MenuControls from '../components/menu/MenuControls';
import MenuItemRow from '../components/menu/MenuItemRow';
import { filterMenuItems, groupItemsByCategory } from '../utils/menuFilters';

/**
 * Complete digital menu at /menu.
 * Supports URL query parameter category selection (?category=chaats),
 * combined search + dietary filtering, and instant WhatsApp enquiries.
 */
export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();

  const validCategoryIds = useMemo(
    () => new Set(menuData.categories.map((cat) => cat.id)),
    []
  );

  const rawCategory = searchParams.get('category') || 'all';
  const selectedCategory = validCategoryIds.has(rawCategory) ? rawCategory : 'all';
  const rawDiet = searchParams.get('diet') || 'all';
  const dietaryFilter = ['veg', 'nonveg'].includes(rawDiet) ? rawDiet : 'all';
  const searchQuery = searchParams.get('q') || '';

  useEffect(() => {
    document.title = business.seo.menuTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', business.seo.menuDescription);
    }
  }, []);

  function updateParams(updates) {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (!value || value === 'all') {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    setSearchParams(next, { replace: true });
  }

  function handleClearFilters() {
    setSearchParams({}, { replace: true });
  }

  const filteredItems = useMemo(
    () =>
      filterMenuItems({
        items: menuData.items,
        categories: menuData.categories,
        selectedCategory,
        dietaryFilter,
        searchQuery,
      }),
    [selectedCategory, dietaryFilter, searchQuery]
  );

  const groupedCategories = useMemo(
    () => groupItemsByCategory(filteredItems, menuData.categories),
    [filteredItems]
  );

  const hasActiveFilters =
    selectedCategory !== 'all' || dietaryFilter !== 'all' || searchQuery.trim().length > 0;

  return (
    <div>
      <section className="menu-intro" aria-labelledby="menu-heading">
        <div className="container">
          <p className="eyebrow">{content.menuPage.eyebrow}</p>
          <h1 id="menu-heading" className="heading-display">
            {content.menuPage.heading}
          </h1>
          <p className="lead-text">{content.menuPage.description}</p>

          <div className="menu-intro__meta">
            <span>Approx. {business.approxCostPerPerson} per person</span>
            {business.showPrepTimeNote && business.prepTimeNote && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Clock size={15} aria-hidden="true" />
                {business.prepTimeNote}
              </span>
            )}
          </div>
        </div>
      </section>

      <MenuControls
        categories={menuData.categories}
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => updateParams({ category: cat })}
        dietaryFilter={dietaryFilter}
        onSelectDietary={(diet) => updateParams({ diet })}
        searchQuery={searchQuery}
        onSearchChange={(q) => updateParams({ q })}
      />

      <div className="container menu-content">
        <div className="menu-status-bar">
          <p className="meta-text" aria-live="polite">
            Showing <strong>{filteredItems.length}</strong>{' '}
            {filteredItems.length === 1 ? 'dish' : 'dishes'}
            {selectedCategory !== 'all'
              ? ` in ${menuData.categories.find((c) => c.id === selectedCategory)?.name}`
              : ''}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              className="text-link text-link--muted"
              style={{ background: 'none', borderTop: 0, borderLeft: 0, borderRight: 0, cursor: 'pointer' }}
              onClick={handleClearFilters}
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>{content.menuPage.resetLabel}</span>
            </button>
          )}
        </div>

        {groupedCategories.length === 0 ? (
          <div className="menu-empty">
            <h2 className="heading-section">{content.menuPage.emptyTitle}</h2>
            <p className="body-text" style={{ marginInline: 'auto' }}>
              {content.menuPage.emptyDescription}
            </p>
            <div style={{ marginTop: '1.5rem' }}>
              <button type="button" className="btn btn--primary" onClick={handleClearFilters}>
                {content.menuPage.resetLabel}
              </button>
            </div>
          </div>
        ) : (
          groupedCategories.map((group) => (
            <section
              key={group.id}
              id={`category-${group.id}`}
              className="menu-group"
              aria-labelledby={`heading-${group.id}`}
            >
              <div className="menu-group__header">
                <h2 id={`heading-${group.id}`} className="menu-group__title">
                  {group.name}
                </h2>
                <span className="menu-group__count">
                  {group.items.length} {group.items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="menu-list">
                {group.items.map((item) => (
                  <MenuItemRow key={item.id} item={item} currency={menuData.currency} />
                ))}
              </div>
            </section>
          ))
        )}

        <div className="menu-footnote">
          <span>All prices shown in Indian Rupees (₹). Dine-in &amp; takeaway prices may differ from delivery platforms.</span>
          <span>Tap the message icon beside any item to confirm availability on WhatsApp.</span>
        </div>
      </div>
    </div>
  );
}
