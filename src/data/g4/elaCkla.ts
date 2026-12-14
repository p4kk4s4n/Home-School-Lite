import { Course } from '../../types'
import { CKLA_G4_ATTR, G4_ELA_CKLA_UNITS } from './elaCkla/units'

export const G4_ELA_CKLA_COURSE: Course = {
  id: 'g4-ela-ckla',
  subject: 'ela',
  grade: 4,
  title: 'Grade 4 Language Arts (CKLA)',
  subtitle: 'Core Knowledge Language Arts Units 1–8: Literature, Informational Texts, Grammar, Morphology & Writing',
  credits: 1.0,
  color: '#7c3aed',
  icon: '📘',
  curriculumProvider: 'ckla',
  attribution: CKLA_G4_ATTR,
  externalCourseLinks: [
    {
      label: 'CKLA: Grade 4 Scope & Sequence (PDF)',
      url: 'https://www.coreknowledge.org/wp-content/uploads/2017/03/G4_CKLA_Detailed_ScopeSequence.pdf',
    },
    {
      label: 'CKLA: Unit 1 Personal Narratives',
      url: 'https://www.coreknowledge.org/free-resource/ckla-unit-1-brown-girl-dreaming/',
    },
  ],
  units: G4_ELA_CKLA_UNITS,
}
