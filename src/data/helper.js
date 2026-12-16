/**
 * Shared helpers for the data files. You normally don't need to edit this file.
 *
 * - findPhoto: finds pictures in src/assets/images by "<folder>/<name>" (no extension).
 * - infoRows:  turns a list of [key, label, icon] into the rows shown on a detail page.
 * - makeItem:  builds the helper used in each category file (block(...), office(...), ...).
 */

export const PLACEHOLDER_IMAGE = '/images/placeholder.svg';
export const TBD = 'To be updated';

// Every picture inside src/assets/images, indexed by "folder/name" (no extension, lower case).
const photoFiles = import.meta.glob('../assets/images/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
});
const photoIndex = Object.entries(photoFiles).map(([path, url]) => [
  path.split('/assets/images/')[1].replace(/\.[^.]+$/, '').toLowerCase(),
  url,
]);
export const findPhoto = (key) => photoIndex.find(([k]) => k === key.toLowerCase())?.[1] || null;

// Builds an info-row function from [key, label, icon] triples.
// Values you pass for a key fill that row; missing keys show "To be updated".
export const infoRows = (fields) => (values = {}) =>
  fields.map(([key, label, icon]) => ({ label, value: values[key] ?? TBD, icon }));

// Item factory: everything except the known keys is treated as a field value for that item.
// `folder` is the category id, used to find the photo src/assets/images/<folder>/<id>.<ext>.
export const makeItem = (buildInfo, folder) => (id, name, description, options = {}) => {
  const { icon, details, image, info, inBlock, ...values } = options;
  const photo = image ? null : findPhoto(`${folder}/${id}`);
  const hasPhoto = Boolean(image || photo);
  return {
    id,
    name,
    description,
    icon,
    blockId: inBlock || null,
    image: image || photo || PLACEHOLDER_IMAGE,
    imageAlt: hasPhoto ? name : `${name} (placeholder photograph)`,
    details: details || `Detailed information about ${name} will be added here.`,
    info: info || buildInfo(values), // pass `info: [...]` to fully customise one item
  };
};