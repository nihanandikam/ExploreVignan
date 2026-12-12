import { TBD } from '../data/campusData.js';

// First filled-in detail of an item (e.g. "No. of Floors: 5"), shown in bold on list rows.
export function getPrimaryMeta(item) {
  const row = item.info?.find((r) => r.value !== undefined && r.value !== null && r.value !== '' && r.value !== TBD);
  return row ? `${row.label}: ${row.value}` : null;
}
