/**
 * Single source of truth for all campus content.
 *
 * To add a place: add a line to the right category's `subcategories` using that
 * category's helper (block, dignitary, office, seminar, department, other).
 * Each item has its OWN values, so editing one never changes another:
 *
 *   block('N-Block', 'N-Block', 'Nagarjuna Block', { icon: 'Building2', location: 'Near main gate', floors: 4 })
 *
 * To place an item inside a block, add `inBlock` with that block's id, e.g.
 *   office('admissions-office', 'Admissions Office', '...', { inBlock: 'A-Block', floor: 'Ground' })
 * It then appears on that block's page under "Inside this block", and the item's
 * own page links back to the block.
 *
 * Any field you leave out shows "To be updated". Each helper's fields are listed
 * in the `*Info` definitions below. Add or rename a row there to change it for
 * that whole category.
 *
 * To add a category: append a new object to `categories` (use an icon name
 * registered in src/utils/icons.js). Navigation, cards, routing and search
 * pick it up automatically.
 *
 * To use a real photograph: put the file in /public/images/ (or any folder
 * under /public) and set `image` to its path, e.g. '/images/blocks/a-block.jpg'.
 */

export const PLACEHOLDER_IMAGE = '/images/placeholder.svg';

export const siteConfig = {
  name: 'Explore Vignan',
  heroImage: '/images/hero-placeholder.svg', // replace with a campus photograph
  heroAlt: 'Vignan campus (placeholder, replace with a campus photograph)',
  heroTitle: 'Explore Vignan',
  heroSubtitle: 'Discover the Campus. Find Your Destination.',
  intro:
    'Welcome to Explore Vignan, your guide to discovering the campus, its facilities, departments, offices, and important locations. Explore the university and find the information you need with ease.',
  footerTagline: 'Find your way around Vignan’s campus.',
  address:
    'Vignan’s Foundation for Science, Technology & Research (Deemed to be University), Vadlamudi, Guntur 522213',
};

export const TBD = 'To be updated';

// Builds an info-row function from [key, label, icon] triples.
// Values you pass for a key fill that row; missing keys show "To be updated".
const infoRows = (fields) => (values = {}) =>
  fields.map(([key, label, icon]) => ({ label, value: values[key] ?? TBD, icon }));

// What each category shows on its detail pages (edit rows here per category).
const blockInfo = infoRows([
  ['location', 'Location', 'MapPin'],
  ['floors', 'No. of Floors', 'Layers'],
]);
const dignitaryInfo = infoRows([
  ['name', 'Name', 'User'],
  ['designation', 'Designation', 'Landmark'],
  ['office', 'Office', 'MapPin'],
  ['email', 'Email', 'Mail'],
]);
const officeInfo = infoRows([
  ['location', 'Location', 'MapPin'],
  ['floor', 'Floor', 'Layers'],
  ['timings', 'Timings', 'Clock'],
  ['contact', 'Contact', 'Phone'],
]);
// Seminar halls: the block (set with `inBlock`) already tells the location.
const seminarInfo = infoRows([
  ['floor', 'Floor', 'Layers'],
  ['capacity', 'Seating Capacity', 'Users'],
]);
// Departments: the "Block" row is added automatically (showBlockRow below).
const departmentInfo = infoRows([
  ['floor', 'Floor', 'Layers'],
  ['hod', 'Head of Department', 'User'],
]);
const otherInfo = infoRows([
  ['location', 'Location', 'MapPin'],
  ['timings', 'Timings', 'Clock'],
]);

// Item factory: everything except the known keys is treated as a field value for that item.
const makeItem = (buildInfo) => (id, name, description, options = {}) => {
  const { icon, details, image, info, inBlock, ...values } = options;
  return {
    id,
    name,
    description,
    icon,
    blockId: inBlock || null,
    image: image || PLACEHOLDER_IMAGE,
    imageAlt: `${name} (placeholder photograph)`,
    details: details || `Detailed information about ${name} will be added here.`,
    info: info || buildInfo(values), // pass `info: [...]` to fully customise one item
  };
};

const block = makeItem(blockInfo);
const dignitary = makeItem(dignitaryInfo);
const office = makeItem(officeInfo);
const seminar = makeItem(seminarInfo);
const department = makeItem(departmentInfo);
const other = makeItem(otherInfo);

export const categories = [
  {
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
  },
  {
    id: 'internal-dignitaries',
    name: 'Internal Dignitaries',
    description: 'The leadership of the university and where to meet them.',
    icon: 'Users',
    subcategories: [
      dignitary('chairman', 'Chairman', 'Dr. L. Rathaiah, Chairman of Vignan’s Group.', { icon: 'Landmark', name: 'Dr. L. Rathaiah', designation: 'Chairman' }),
      dignitary('chancellor', 'Chancellor', 'Dr. Pavuluri Subbarao.', { icon: 'Landmark', name: 'Dr. Pavuluri Subbarao', designation: 'Chancellor' }),
      dignitary('vice-chancellor', 'Vice-Chancellor', 'Prof. K. V. Krishna Kishore.', { icon: 'GraduationCap', name: 'Prof. K. V. Krishna Kishore', designation: 'Vice-Chancellor' }),
      dignitary('registrar', 'Registrar', 'Dr. P. M. V. Rao.', { icon: 'ClipboardList', name: 'Dr. P. M. V. Rao', designation: 'Registrar' }),
    ],
  },
  {
    id: 'offices',
    name: 'Offices',
    description: 'Administrative and student-service offices.',
    icon: 'Briefcase',
    subcategories: [
      office('admissions-office', 'Admissions Office', 'Enquiries about admissions, eligibility and joining.', { icon: 'ClipboardList' }),
      office('examination-cell', 'Examination Cell', 'Examination schedules, results and assessments.', { icon: 'FileText' }),
      office('accounts-office', 'Accounts and Fee Office', 'Tuition and hostel fee payments and receipts.', { icon: 'Wallet' }),
      office('training-placement-cell', 'Training and Placement Cell', 'Placement drives, training and industry relations.', { icon: 'Briefcase' }),
      office('iqac', 'IQAC', 'Internal Quality Assurance Cell.', { icon: 'ShieldCheck' }),
      office('counselling-centre', 'Student Counselling Centre', 'Confidential counselling for students.', { icon: 'HeartHandshake' }),
    ],
  },
  {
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
  },
  
  {
    id: 'departments',
    name: 'Departments',
    description: 'Academic departments grouped under the schools.',
    icon: 'GraduationCap',
    showBlockRow: true,
    subcategories: [
      department('cse', 'Computer Science and Engineering', 'School of Computing and Informatics.', { icon: 'Cpu' }),
      department('acse', 'Advanced Computer Science and Engineering', 'School of Computing and Informatics.', { icon: 'Cpu' }),
      department('it', 'Information Technology', 'School of Computing and Informatics.', { icon: 'Cpu' }),
      department('ece', 'Electronics and Communication Engineering', 'School of Electrical, Electronics and Communication Engineering.', { icon: 'Radio' }),
      department('eee', 'Electrical and Electronics Engineering', 'School of Electrical, Electronics and Communication Engineering.', { icon: 'Zap' }),
      department('mechanical', 'Mechanical Engineering', 'School of Core Engineering.', { icon: 'Cog' }),
      department('civil', 'Civil Engineering', 'School of Core Engineering.', { icon: 'HardHat' }),
      department('chemical', 'Chemical Engineering', 'School of Core Engineering.', { icon: 'FlaskConical' }),
      department('biotechnology', 'Biotechnology', 'School of Biotechnology and Pharmaceutical Sciences.', { icon: 'Dna' }),
      department('pharmaceutical-sciences', 'Pharmaceutical Sciences', 'School of Biotechnology and Pharmaceutical Sciences.', { icon: 'Pill', inBlock: 'P-Block' }),
      department('management-studies', 'Management Studies', 'School of Law and Management.', { icon: 'LineChart' }),
      department('mathematics-statistics', 'Mathematics and Statistics', 'School of Applied Sciences and Humanities.', { icon: 'Sigma' }),
    ],
  },
  {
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
      other('bank-atm', 'Bank and ATM', 'On-campus banking and cash withdrawal.', { icon: 'Banknote' }),
    ],
  },
];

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

if (import.meta.env?.DEV) {
  categories.forEach((c) =>
    c.subcategories.forEach((s) => {
      if (s.blockId && !getBlock(s.blockId)) {
        console.warn(`[campusData] "${s.name}" has inBlock "${s.blockId}", which is not a block id.`);
      }
    })
  );
}
