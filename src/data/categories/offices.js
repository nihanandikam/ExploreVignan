// OFFICES: administrative and student-service offices.
// Fields per office: location, floor, timings, contact.  Add `inBlock: 'A-Block'` to place one inside a block.
// Photo: src/assets/images/offices/<id>.jpg
import { infoRows, makeItem } from '../helpers.js';

const officeInfo = infoRows([
  ['location', 'Location', 'MapPin'],
  ['floor', 'Floor', 'Layers'],
  ['timings', 'Timings', 'Clock'],
  ['contact', 'Contact', 'Phone'],
]);

const office = makeItem(officeInfo, 'offices');

const offices = {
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
};

export default offices;