// BLOCKS: academic and administrative buildings.
// Fields per block: location, floors.  Photo: src/assets/images/blocks/<id>.jpg
import { infoRows, makeItem } from '../helpers.js';

const blockInfo = infoRows([
  ['location', 'Location', 'MapPin'],
  ['floors', 'No. of Floors', 'Layers'],
]);

const block = makeItem(blockInfo, 'blocks');

const blocks = {
  id: 'blocks',
  name: 'Blocks',
  description: 'Academic and administrative buildings across the campus.',
  icon: 'Building2',
  subcategories: [
    block('A-Block', 'A Block', 'Vijaya Bhuvanam Block', { icon: 'Building2', location: "Besides Main Gate", floors: 5 }),
    block('H-Block', 'H-Block', 'Visweswaraiah Block', { icon: 'Building2', location: "Opposite of A-Block", floors: 3 }),
    block('N-Block', 'N-Block', 'Nagarjuna Block', { icon: 'Building2', location: "In-Line of Library", floors: 6 }),
    block('P-Block', 'P-Block', 'Pharmacy Block', { icon: 'Building2', location: "Next to Boys Hostel", floors: 3 }),
    block('U-Block', 'U Block', 'Aryabhatta Block', { icon: 'Building2', location: "Back of N-Block", floors: 4 }),
  ],
};

export default blocks;