// INTERNAL DIGNITARIES: the university's leadership.
// Fields per person: name, designation, office, email.  Photo: src/assets/images/internal-dignitaries/<id>.jpg
import { infoRows, makeItem } from '../helpers.js';

const dignitaryInfo = infoRows([
  ['name', 'Name', 'User'],
  ['designation', 'Designation', 'Landmark'],
  ['office', 'Office', 'MapPin'],
  ['email', 'Email', 'Mail'],
]);

const dignitary = makeItem(dignitaryInfo, 'internal-dignitaries');

const dignitaries = {
  id: 'internal-dignitaries',
  name: 'Internal Dignitaries',
  description: 'The leadership of the university and where to meet them.',
  icon: 'Users',
  subcategories: [
    dignitary('chairman', 'Chairman', 'Dr. L. Rathaiah, Chairman of Vignan’s Group.', { icon: 'Landmark', name: 'Dr. L. Rathaiah', designation: 'Chairman' }),
    dignitary('vice-chairman', 'Vice-Chairman', 'Shri Lavu Sri Krishna Devarayalu, Vice-Chairman of Vignan’s Group.', { icon: 'Landmark', name: 'Shri Lavu Sri Krishna Devarayalu', designation: 'Vice-Chairman' }),
    dignitary('chancellor', 'Chancellor', 'Dr. Pavuluri Subbarao.', { icon: 'Landmark', name: 'Dr. Pavuluri Subbarao', designation: 'Chancellor' }),
    dignitary('vice-chancellor', 'Vice-Chancellor', 'Prof. K. V. Krishna Kishore.', { icon: 'GraduationCap', name: 'Prof. K. V. Krishna Kishore', designation: 'Vice-Chancellor' }),
    dignitary('registrar', 'Registrar', 'Dr. P. M. V. Rao.', { icon: 'ClipboardList', name: 'Dr. P. M. V. Rao', designation: 'Registrar' }),
    dignitary('ceo', 'Chief Executive Officer', 'Dr. Koorapati Meghana, Chief Executive Officer of Vignan’s Group.', { icon: 'Landmark', name: 'Dr. Koorapati Meghana', designation: 'Chief Executive Officer' }),
    dignitary('dean-student-affairs', 'Dean Student Affairs', 'Dr. M.S.S.Rukmini , Dean Student Affairs of Vignan’s Group.', { icon: 'Landmark', name: 'Dr. M.S.S.Rukmini', designation: 'Dean Student Affairs' }),
  ],
};

export default dignitaries;