// OTHERS: library, hostels, food, health, sports, transport and more.
// Fields per place: location, timings.
// Photo: src/assets/images/others/<id>.jpg
import { infoRows, makeItem } from '../helpers.js';

const otherInfo = infoRows([
  ['location', 'Location', 'MapPin'],
  ['timings', 'Timings', 'Clock'],
]);

const other = makeItem(otherInfo, 'others');

const others = {
  id: 'others',
  name: 'Others',
  description: 'Library, hostels, food, health, sports and transport.',
  icon: 'LayoutGrid',
  subcategories: [
    other('library', 'Library', 'Books, journals and quiet study spaces.', { icon: 'BookOpen' }),
    other('hostels', 'Hostels', 'On-campus residence for boys and girls.', { icon: 'Bed' }),
    other('cafeteria', 'Cafeteria and Food Court', 'Meals, snacks and tea on campus.', { icon: 'Utensils' }),
    other('health-care-centre', 'Health Care Centre', 'First aid, check-ups and medical support.', { icon: 'Stethoscope' }),
    other('sports-complex', 'Sports Grounds and Indoor Complex', 'Outdoor grounds, athletics track and indoor games.', { icon: 'Trophy' }),
    other('transport', 'Bus Services', 'University buses to Guntur, Tenali, Vijayawada and nearby towns.', { icon: 'Bus' }),
    other('bank-atm', 'Bank', 'On-campus banking and cash withdrawal.', { icon: 'Banknote' }),
  ],
};

export default others;