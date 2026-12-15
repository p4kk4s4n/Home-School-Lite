import { Course } from '../../types'
import { CKLA_G8_ATTR, G8_CKLA_UNITS } from './elaCkla/units'

export const G8_ELA_CKLA_COURSE: Course = {
  id: 'g8-ela-ckla',
  subject: 'ela',
  grade: 8,
  title: 'Grade 8 Core Knowledge ELA (CKLA)',
  subtitle: 'Us in Progress, Frankenstein, Frederick Douglass, Harlem Renaissance, Twelfth Night & Realms Vol. 3',
  credits: 1.0,
  color: '#9333ea',
  icon: '📚',
  curriculumProvider: 'ckla',
  attribution: CKLA_G8_ATTR,
  externalCourseLinks: [
    {
      label: 'Core Knowledge: Grade 8 Language Arts',
      url: 'https://www.coreknowledge.org/product/online-course-grade-8-language-arts/',
    },
    {
      label: 'Core Knowledge: Frankenstein Unit',
      url: 'https://www.coreknowledge.org/free-resource/frankenstein/',
    },
  ],
  units: G8_CKLA_UNITS,
}
