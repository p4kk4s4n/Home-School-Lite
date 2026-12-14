import { Course } from '../../types'
import { CKLA_G5_ATTR, G5_ELA_CKLA_UNITS } from './elaCkla/units'

export const G5_ELA_CKLA_COURSE: Course = {
  id: 'g5-ela-ckla',
  subject: 'ela',
  grade: 5,
  title: 'Grade 5 Language Arts (CKLA)',
  subtitle: 'Core Knowledge Language Arts Units 1–8: Literature, History Literacy, Grammar, Morphology & Writing',
  credits: 1.0,
  color: '#7c3aed',
  icon: '📘',
  curriculumProvider: 'ckla',
  attribution: CKLA_G5_ATTR,
  externalCourseLinks: [
    {
      label: 'CKLA: Grade 5 Scope & Sequence (PDF)',
      url: 'https://www.coreknowledge.org/wp-content/uploads/2017/03/G5_CKLA_Detailed_ScopeSequence.pdf',
    },
    {
      label: 'CKLA: Unit 1 Personal Narratives',
      url: 'https://www.coreknowledge.org/free-resource/ckla-unit-1-they-call-me-guero-g5/',
    },
  ],
  units: G5_ELA_CKLA_UNITS,
}
