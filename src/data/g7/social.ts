import { Course } from '../../types'
import { CKHG_G7_ATTR, G7_SOCIAL_UNITS_A } from './social/unitsA'
import { G7_SOCIAL_UNITS_B } from './social/unitsB'

export const G7_SOCIAL_COURSE: Course = {
  id: 'g7-social',
  subject: 'social',
  grade: 7,
  title: 'Grade 7 U.S. History Vol. 1 (CKHG)',
  subtitle: 'Precolonial Americas, Colonies, Revolution, Constitution & Civil War (CKHG)',
  credits: 1.0,
  color: '#D97706',
  icon: '🏛️',
  curriculumProvider: 'ckhg',
  attribution: CKHG_G7_ATTR,
  externalCourseLinks: [
    {
      label: 'Core Knowledge: U.S. History Vol. 1 Reader',
      url: 'https://www.coreknowledge.org/product/a-history-of-the-united-states-volume-1-precolonial-to-the-1800s-ckhg-student-reader/',
    },
    {
      label: 'Core Knowledge: U.S. History Vol. 1 PDF',
      url: 'https://www.coreknowledge.org/wp-content/uploads/2021/04/CKHG-G7_The-US-History-Volume-1-SR.pdf',
    },
  ],
  units: [...G7_SOCIAL_UNITS_A, ...G7_SOCIAL_UNITS_B],
}
