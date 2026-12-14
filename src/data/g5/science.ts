import { Course } from '../../types'
import { G5_SCIENCE_UNITS } from './science/units'

export const G5_SCIENCE_COURSE: Course = {
  id: 'g5-science',
  subject: 'science',
  grade: 5,
  title: 'Grade 5 Science (CK-12 FlexBook)',
  subtitle: 'CK-12 Fifth Grade Science: Matter, Earth Systems, Space Science & Ecosystems',
  credits: 1.0,
  color: '#059669',
  icon: '🔬',
  curriculumProvider: 'ck12',
  attribution: 'Adapted from CK-12 Fifth Grade Science FlexBook 2.0 (CC BY-NC), CK-12 Foundation.',
  externalCourseLinks: [
    {
      label: 'CK-12: Fifth Grade Science FlexBook 2.0',
      url: 'https://flexbooks.ck12.org/cbook/ck-12-fifth-grade-science/',
    },
    {
      label: 'CK-12: Elementary Science Portal',
      url: 'https://www.ck12.org/elementary-science/',
    },
  ],
  units: G5_SCIENCE_UNITS,
}
