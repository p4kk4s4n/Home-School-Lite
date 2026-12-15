import { Course } from '../../types'
import { CKLA_G6_ATTR, G6_CKLA_UNITS } from './elaCkla/units'

export const G6_ELA_CKLA_COURSE: Course = {
  id: 'g6-ela-ckla',
  subject: 'ela',
  grade: 6,
  title: 'Grade 6 Core Knowledge ELA (CKLA)',
  subtitle: 'Flying Lessons, Greek Epics, Julius Caesar, 90 Miles to Havana & Realms of Gold Vol. 1',
  credits: 1.0,
  color: '#8b5cf6',
  icon: '📘',
  curriculumProvider: 'ckla',
  attribution: CKLA_G6_ATTR,
  externalCourseLinks: [
    {
      label: 'Core Knowledge: CKLA Grade 6 Units',
      url: 'https://www.coreknowledge.org/new-core-knowledge-language-arts-grade-6-units/',
    },
    {
      label: 'Core Knowledge: Grade 6 Curriculum Set',
      url: 'https://www.coreknowledge.org/product/ckla-grade-6-complete-grade-level-set/',
    },
  ],
  units: G6_CKLA_UNITS,
}
