// SEMINARS: seminar halls, auditoriums and event venues.
// Fields per hall: floor, capacity.  Set `inBlock` to link a hall to its block.
// Photo: src/assets/images/seminars/<id>.jpg
import { infoRows, makeItem } from '../helpers.js';

// The block (set with `inBlock`) already tells the location, so there is no location row.
const seminarInfo = infoRows([
  ['floor', 'Floor', 'Layers'],
  ['capacity', 'Seating Capacity', 'Users'],
]);

const seminar = makeItem(seminarInfo, 'seminars');

const seminars = {
  id: 'seminars',
  name: 'Seminars',
  description: 'Seminar halls, auditoriums and event venues.',
  icon: 'Presentation',
  subcategories: [
    seminar('sangamam-seminar-hall', 'Sangamam Seminar Hall', 'Seminar hall in A Block used for guest lectures.', { icon: 'Presentation', inBlock: 'A-Block', floor: '5th floor' }),
    seminar('spoorty-seminar-hall', 'Spoorty Seminar Hall', 'Seminar hall in A Block used for Events.', { icon: 'Presentation', inBlock: 'A-Block', floor: '4th floor' }),
    seminar('sangamithra-seminar-hall', 'Sangamithra Seminar Hall', 'Seminar hall in A Block used for Training and Workshops.', { icon: 'Presentation', inBlock: 'A-Block', floor: 'Ground floor' }),
    seminar('visweswaraiah-seminar-hall', 'Visweswaraiah Seminar Hall', 'Seminar and gallery hall in Visweswaraiah Block.', { icon: 'Presentation', inBlock: 'H-Block' }),
    seminar('aryabhatta-gallery-hall', 'Aryabhatta Gallery Hall', 'Seminar and gallery hall in Aryabhatta Block.', { icon: 'Presentation', inBlock: 'U-Block' }),
    seminar('open-air-theatre', 'Open-Air Theatre', 'Outdoor venue for cultural events and festivals.', { icon: 'Theater' }),
  ],
};

export default seminars;