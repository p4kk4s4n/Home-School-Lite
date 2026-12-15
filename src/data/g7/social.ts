import { Course } from '../../types'
import { CKHG_G7_ATTR, G7_SOCIAL_UNITS_A } from './social/unitsA'
import { G7_SOCIAL_UNITS_B } from './social/unitsB'

export const G7_SOCIAL_COURSE: Course = {
  id: 'g7-social',
  subject: 'social',
  grade: 7,
  title: 'Grade 7 Modern History & U.S. Vol. 2 (CKHG)',
  subtitle: 'World Power, WWI, Russian Revolution, New Deal, WWII & U.S. Geography (CKHG)',
  credits: 1.0,
  color: '#D97706',
  icon: '🏛️',
  curriculumProvider: 'ckhg',
  attribution: CKHG_G7_ATTR,
  externalCourseLinks: [
    {
      label: 'Core Knowledge: U.S. History Vol. 2 Reader',
      url: 'https://www.coreknowledge.org/product/a-history-of-the-united-states-volume-2-modern-times-late-1800s-to-the-2000s-ckhg-student-reader/',
    },
    {
      label: 'Core Knowledge: World History Resources',
      url: 'https://www.coreknowledge.org/free-resource/world-history/',
    },
  ],
  units: [...G7_SOCIAL_UNITS_A, ...G7_SOCIAL_UNITS_B],
}
