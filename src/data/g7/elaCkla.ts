import { Course } from '../../types'
import { CKLA_G7_ATTR, G7_CKLA_UNITS } from './elaCkla/units'

export const G7_ELA_CKLA_COURSE: Course = {
  id: 'g7-ela-ckla',
  subject: 'ela',
  grade: 7,
  title: 'Grade 7 Core Knowledge ELA (CKLA)',
  subtitle: 'Hello Universe, Call of the Wild, The Tempest, Jekyll & Hyde, Anne Frank & Realms Vol. 2',
  credits: 1.0,
  color: '#8b5cf6',
  icon: '📖',
  curriculumProvider: 'ckla',
  attribution: CKLA_G7_ATTR,
  externalCourseLinks: [
    {
      label: 'Core Knowledge: Grade 7 Language Arts',
      url: 'https://www.coreknowledge.org/product/online-course-grade-7-language-arts/',
    },
    {
      label: 'Core Knowledge: Call of the Wild Unit PDF',
      url: 'https://www.coreknowledge.org/wp-content/uploads/2016/11/LIFES-LESSONS-SURVIVAL-OF-THE-FITTEST.pdf',
    },
  ],
  units: G7_CKLA_UNITS,
}
