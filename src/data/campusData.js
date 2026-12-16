/**
 * Assembles all campus data. The content itself lives in separate files:
 *
 *   src/data/siteConfig.js              site name, intro, footer, banner
 *   src/data/categories/blocks.js       Blocks
 *   src/data/categories/dignitaries.js  Internal Dignitaries
 *   src/data/categories/offices.js      Offices
 *   src/data/categories/seminars.js     Seminars
 *   src/data/categories/departments.js  Departments
 *   src/data/categories/others.js       Others
 *   src/data/helpers.js                 shared helpers (rarely edited)
 *
 * To update a place, open that category's file and edit its line.
 *
 * To add a NEW category:
 *   1. Copy any file in src/data/categories/ and edit it (new id, name, icon, items).
 *   2. Import it below and add it to the `categories` list. The list order is the
 *      order of the navigation chips and homepage sections.
 *   3. Register any new icon name in src/utils/icons.js.
 */

import blocks from './categories/blocks.js';
import dignitaries from './categories/dignitaries.js';
import offices from './categories/offices.js';
import seminars from './categories/seminars.js';
import departments from './categories/departments.js';
import others from './categories/others.js';

export { PLACEHOLDER_IMAGE, TBD } from './helpers.js';
export { siteConfig } from './siteConfig.js';

export const categories = [blocks, dignitaries, offices, seminars, departments, others];

export const getCategory = (categoryId) => categories.find((c) => c.id === categoryId);

export const getSubcategory = (categoryId, subId) =>
  getCategory(categoryId)?.subcategories.find((s) => s.id === subId);

export const getBlock = (blockId) => getSubcategory('blocks', blockId);

// Everything placed inside a block, grouped by category (blocks themselves excluded).
export const getBlockContents = (blockId) =>
  categories
    .filter((c) => c.id !== 'blocks')
    .map((category) => ({ category, items: category.subcategories.filter((s) => s.blockId === blockId) }))
    .filter((group) => group.items.length > 0);

// Development-only checks that catch typos in the data files.
if (import.meta.env?.DEV) {
  const seen = new Set();
  categories.forEach((c) =>
    c.subcategories.forEach((s) => {
      const key = `${c.id}/${s.id}`;
      if (seen.has(key)) console.warn(`[campusData] Duplicate id "${s.id}" in ${c.name}.`);
      seen.add(key);
      if (s.blockId && !getBlock(s.blockId)) {
        console.warn(`[campusData] "${s.name}" has inBlock "${s.blockId}", which is not a block id.`);
      }
    })
  );
}