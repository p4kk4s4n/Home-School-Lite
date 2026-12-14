import { Course } from '../../types'
import { CKHG_G4_ATTR, G4_SOCIAL_UNITS_A } from './social/unitsA'
import { G4_SOCIAL_UNITS_B } from './social/unitsB'

export const G4_SOCIAL_COURSE: Course = {
  id: 'g4-social',
  subject: 'social',
  grade: 4,
  title: 'Grade 4 History & Geography (CKHG)',
  subtitle: 'Core Knowledge Grade 4: World Maps, Mountains, Medieval World, Revolution & Civics + Optional Ohio History',
  credits: 1.0,
  color: '#b45309',
  icon: '🏛️',
  curriculumProvider: 'ckhg',
  attribution: CKHG_G4_ATTR,
  externalCourseLinks: [
    {
      label: 'CKHG: Grade 4 Student Reader Set',
      url: 'https://www.coreknowledge.org/product/ckhg-grade-4-student-reader/',
    },
    {
      label: 'Core Knowledge Free Resources Portal',
      url: 'https://www.coreknowledge.org',
    },
  ],
  units: [...G4_SOCIAL_UNITS_A, ...G4_SOCIAL_UNITS_B],
}
