// DEPARTMENTS: academic departments grouped under the schools.
// Fields per department: floor, hod.  Set `inBlock` to show (and link) its block.
// Photo: src/assets/images/departments/<id>.jpg
import { infoRows, makeItem } from '../helpers.js';

// The "Block" row is added automatically (`showBlockRow: true` below); set `inBlock` to fill it.
const departmentInfo = infoRows([
  ['floor', 'Floor', 'Layers'],
  ['hod', 'Head of Department', 'User'],
]);

const department = makeItem(departmentInfo, 'departments');

const departments = {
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
};

export default departments;