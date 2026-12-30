/**
 * Filtering and search logic for the digital menu.
 * Matches dish names, category names, and common spelling aliases
 * (for example: "chat" matches "chaat", "papdi" matches "papadi").
 */

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function filterMenuItems({ items, categories, selectedCategory, dietaryFilter, searchQuery }) {
  const categoryMap = new Map(categories.map((cat) => [cat.id, cat]));
  const query = normalizeText(searchQuery);
  // Treat common "chat" / "chaat" spelling variants equivalently.
  const relaxedQuery = query.replace(/chaat/g, 'chat').replace(/pop\s+corn/g, 'popcorn');

  return items.filter((item) => {
    if (item.available === false) return false;

    if (selectedCategory && selectedCategory !== 'all' && item.categoryId !== selectedCategory) {
      return false;
    }

    if (dietaryFilter === 'veg' && item.dietary !== 'veg') {
      return false;
    }

    if (dietaryFilter === 'nonveg' && item.dietary !== 'nonveg') {
      return false;
    }

    if (!query) return true;

    const category = categoryMap.get(item.categoryId);
    const searchableParts = [
      item.name,
      item.displayName || '',
      category?.name || '',
      ...(item.aliases || []),
      ...(category?.aliases || []),
    ];

    const combined = normalizeText(searchableParts.join(' '));
    const relaxedCombined = combined.replace(/chaat/g, 'chat').replace(/pop\s+corn/g, 'popcorn');

    return combined.includes(query) || relaxedCombined.includes(relaxedQuery);
  });
}

export function groupItemsByCategory(items, categories) {
  return categories
    .map((category) => ({
      ...category,
      items: items.filter((item) => item.categoryId === category.id),
    }))
    .filter((group) => group.items.length > 0);
}
