/**
 * Searches category and subcategory names, descriptions, details and info values.
 * Every word typed must appear somewhere in the item (so "cse block" narrows).
 * `categoryId` (optional) limits results to one category; with an empty query it
 * lists everything in that category.
 */
export function searchCampus(categories, query, categoryId = null) {
  const q = query.trim().toLowerCase();
  const blocks = categories.find((c) => c.id === 'blocks')?.subcategories || [];

  const subResult = (cat, sub, score) => ({
    key: `${cat.id}-${sub.id}`,
    type: 'subcategory',
    name: sub.name,
    description: sub.description,
    categoryId: cat.id,
    categoryName: cat.name,
    icon: sub.icon || cat.icon,
    to: `/category/${cat.id}/${sub.id}`,
    score,
  });

  if (!q) {
    const cat = categories.find((c) => c.id === categoryId);
    return cat ? cat.subcategories.map((sub) => subResult(cat, sub, 0)) : [];
  }

  const terms = q.split(/\s+/);
  const results = [];

  const score = (name, haystack) => {
    if (!terms.every((t) => haystack.includes(t))) return 0;
    const n = name.toLowerCase();
    if (n === q) return 100;
    if (n.startsWith(q)) return 80;
    if (n.includes(q)) return 60;
    if (terms.every((t) => n.includes(t))) return 40;
    return 10;
  };

  categories.forEach((cat) => {
    if (categoryId && cat.id !== categoryId) return;

    if (!categoryId) {
      const catScore = score(cat.name, `${cat.name} ${cat.description}`.toLowerCase());
      if (catScore) {
        results.push({
          key: `cat-${cat.id}`,
          type: 'category',
          name: cat.name,
          description: cat.description,
          categoryId: cat.id,
          categoryName: 'Category',
          icon: cat.icon,
          to: `/category/${cat.id}`,
          score: catScore,
        });
      }
    }

    cat.subcategories.forEach((sub) => {
      const parent = blocks.find((b) => b.id === sub.blockId);
      const haystack = [
        parent ? `${parent.name} ${parent.description}` : '',
        sub.name,
        sub.description,
        sub.details,
        cat.name,
        ...(sub.info || []).map((i) => `${i.label} ${i.value}`),
      ]
        .join(' ')
        .toLowerCase();
      const s = score(sub.name, haystack);
      if (s) results.push(subResult(cat, sub, s));
    });
  });

  return results.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}
