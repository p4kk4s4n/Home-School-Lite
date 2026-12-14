import { Course } from '../../types'
import { CKHG_G5_ATTR, G5_SOCIAL_UNITS_A } from './social/unitsA'
import { G5_SOCIAL_UNITS_B } from './social/unitsB'

export const G5_SOCIAL_COURSE: Course = {
  id: 'g5-social',
  subject: 'social',
  grade: 5,
  title: 'Grade 5 History & Geography (CKHG)',
  subtitle: 'Core Knowledge Grade 5: World Lakes, Maya/Aztec/Inca, Renaissance, Exploration, Russia, Japan & US Civil War',
  credits: 1.0,
  color: '#b45309',
  icon: '🌎',
  curriculumProvider: 'ckhg',
  attribution: CKHG_G5_ATTR,
  externalCourseLinks: [
    {
      label: 'CKHG: Grade 5 Student Reader Set',
      url: 'https://www.coreknowledge.org/product/ckhg-grade-5-student-reader-set/',
    },
    {
      label: 'Core Knowledge Free Resources Portal',
      url: 'https://www.coreknowledge.org',
    },
  ],
  units: [...G5_SOCIAL_UNITS_A, ...G5_SOCIAL_UNITS_B],
}
