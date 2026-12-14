import { Course } from '../../types'
import { G4_SCIENCE_UNITS } from './science/units'

export const G4_SCIENCE_COURSE: Course = {
  id: 'g4-science',
  subject: 'science',
  grade: 4,
  title: 'Grade 4 Science (CK-12 FlexBook)',
  subtitle: 'CK-12 Fourth Grade Science: Physical, Earth & Life Science + Optional Ohio Geology',
  credits: 1.0,
  color: '#059669',
  icon: '⚡',
  curriculumProvider: 'ck12',
  attribution: 'Adapted from CK-12 Fourth Grade Science FlexBook 2.0 (CC BY-NC), CK-12 Foundation.',
  externalCourseLinks: [
    {
      label: 'CK-12: Fourth Grade Science FlexBook 2.0',
      url: 'https://flexbooks.ck12.org/cbook/ck-12-fourth-grade-science/',
    },
    {
      label: 'CK-12: Elementary Science Portal',
      url: 'https://www.ck12.org/elementary-science/',
    },
  ],
  units: G4_SCIENCE_UNITS,
}
