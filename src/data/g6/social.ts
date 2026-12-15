import { Course } from '../../types'
import { CKHG_G6_ATTR, G6_SOCIAL_UNITS_A } from './social/unitsA'
import { G6_SOCIAL_UNITS_B } from './social/unitsB'

export const G6_SOCIAL_COURSE: Course = {
  id: 'g6-social',
  subject: 'social',
  grade: 6,
  title: 'Grade 6 History & Geography (CKHG)',
  subtitle: 'World Deserts, Greece & Rome, Enlightenment, Revolutions & Modern America (CKHG)',
  credits: 1.0,
  color: '#D97706',
  icon: '🌍',
  curriculumProvider: 'ckhg',
  attribution: CKHG_G6_ATTR,
  externalCourseLinks: [
    {
      label: 'Core Knowledge: CKHG Grade 6',
      url: 'https://www.coreknowledge.org/product/ckhg-grade-6-complete-grade-level-set/',
    },
    {
      label: 'Core Knowledge: Making of America Reader',
      url: 'https://www.coreknowledge.org/product/the-making-of-america-immigration-industrialization-and-reform-ckhg-student-reader/',
    },
  ],
  units: [...G6_SOCIAL_UNITS_A, ...G6_SOCIAL_UNITS_B],
}
