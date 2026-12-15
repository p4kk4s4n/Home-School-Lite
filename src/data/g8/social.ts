import { Course } from '../../types'
import { CKHG_G8_ATTR, G8_SOCIAL_UNITS_A } from './social/unitsA'
import { G8_SOCIAL_UNITS_B } from './social/unitsB'

export const G8_SOCIAL_COURSE: Course = {
  id: 'g8-social',
  subject: 'social',
  grade: 8,
  title: 'Grade 8 Modern History & U.S. Civics (CKHG)',
  subtitle: 'Cold War, Civil Rights, Vietnam, Constitution, Supreme Court & Economics (CKHG)',
  credits: 1.0,
  color: '#D97706',
  icon: '🏛️',
  curriculumProvider: 'ckhg',
  attribution: CKHG_G8_ATTR,
  externalCourseLinks: [
    {
      label: 'Core Knowledge: U.S. History Vol. 2 Reader',
      url: 'https://www.coreknowledge.org/product/a-history-of-the-united-states-volume-2-modern-times-late-1800s-to-the-2000s-ckhg-student-reader/',
    },
    {
      label: 'Core Knowledge: Understanding Civics',
      url: 'https://www.coreknowledge.org/free-resource/ckhg-unit-11-understanding-civics/',
    },
  ],
  units: [...G8_SOCIAL_UNITS_A, ...G8_SOCIAL_UNITS_B],
}
