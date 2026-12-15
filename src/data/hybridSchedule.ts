import {
  DailyScheduleBlock,
  GradeLevel,
  PacingWindow,
  Weekday,
  WeeklyScheduleTemplate,
} from '../types'

export const WEEKDAYS: readonly { id: Weekday; label: string; shortLabel: string }[] = [
  { id: 'mon', label: 'Monday', shortLabel: 'Mon' },
  { id: 'tue', label: 'Tuesday', shortLabel: 'Tue' },
  { id: 'wed', label: 'Wednesday', shortLabel: 'Wed' },
  { id: 'thu', label: 'Thursday', shortLabel: 'Thu' },
  { id: 'fri', label: 'Friday', shortLabel: 'Fri' },
]

export const TOTAL_SCHOOL_WEEKS = 36

export function getCheckinKey(week: number, day: Weekday): string {
  const clamped = Math.min(TOTAL_SCHOOL_WEEKS, Math.max(1, Math.round(week)))
  return `W${clamped}-${day}`
}

export function getHybridExternalUrl(
  grade: GradeLevel,
  kind: 'ck12-math' | 'khan-ela' | 'cksci-lab'
): string {
  if (kind === 'ck12-math') {
    const map: Record<GradeLevel, string> = {
      4: 'https://flexbooks.ck12.org/cbook/ck-12-fourth-grade-math-resource-flexlet/',
      5: 'https://flexbooks.ck12.org/cbook/ck-12-fifth-grade-math-resource-flexlet/',
      6: 'https://www.ck12.org/book/ck-12-middle-school-math-grade-6/',
      7: 'https://www.ck12.org/book/ck-12-middle-school-math-grade-7/',
      8: 'https://flexbooks.ck12.org/cbook/ck-12-interactive-middle-school-math-8-for-ccss/',
    }
    return map[grade]
  }
  if (kind === 'khan-ela') {
    const map: Record<GradeLevel, string> = {
      4: 'https://www.khanacademy.org/ela/4th-grade-reading-and-vocab',
      5: 'https://www.khanacademy.org/ela/5th-grade-reading-and-vocab',
      6: 'https://www.khanacademy.org/ela/new-6th-grade-reading-and-vocabulary',
      7: 'https://www.khanacademy.org/ela/7th-grade-reading-and-vocabulary',
      8: 'https://www.khanacademy.org/ela/8th-grade-reading-and-vocabulary',
    }
    return map[grade]
  }
  return grade <= 5
    ? 'https://www.coreknowledge.org/cksci-k-5/'
    : 'https://www.coreknowledge.org/science/'
}

function parseLocalDate(raw?: string): Date | null {
  if (!raw) return null
  const datePart = raw.slice(0, 10)
  const parsed = new Date(`${datePart}T00:00:00`)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

function getMondayOfWeek(d: Date): Date {
  const copy = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  const day = copy.getDay()
  const diffToMon = day === 0 ? -6 : 1 - day
  copy.setDate(copy.getDate() + diffToMon)
  return copy
}

export function resolveCurrentSchoolWeekAndDay(
  schoolYearStartDate?: string,
  fallbackCreatedAt?: string,
  now: Date = new Date()
): { week: number; day: Weekday; isWeekend: boolean } {
  const jsDay = now.getDay()
  const isWeekend = jsDay === 0 || jsDay === 6
  const dayMap: Record<number, Weekday> = {
    0: 'fri',
    1: 'mon',
    2: 'tue',
    3: 'wed',
    4: 'thu',
    5: 'fri',
    6: 'fri',
  }
  const day = dayMap[jsDay] ?? 'mon'

  const startDate = parseLocalDate(schoolYearStartDate) ?? parseLocalDate(fallbackCreatedAt)
  if (!startDate) {
    return { week: 1, day, isWeekend }
  }

  const startMonday = getMondayOfWeek(startDate)
  const currentMonday = getMondayOfWeek(now)
  const diffWeeks = Math.floor(
    (currentMonday.getTime() - startMonday.getTime()) / (7 * 86400000)
  )
  const week = Math.min(TOTAL_SCHOOL_WEEKS, Math.max(1, diffWeeks + 1))

  return { week, day, isWeekend }
}

interface GradeBlockConfig {
  mathTime: string
  snackTime: string
  elaTime: string
  brainBreakTime: string
  sciSocTime: string
  mathMonTitle: string
  mathWedTitle: string
  mathFriTitle: string
  elaMonTitle: string
  elaTueTitle: string
  elaWedTitle: string
  elaThuTitle: string
  elaFriTitle: string
  ssMonTitle: string
  ssWedTitle: string
  sciTueTitle: string
  sciThuTitle: string
  sciFriTitle: string
  readingTitle: string
  catchupTitle: string
}

function buildBlocksForGrade(
  grade: GradeLevel,
  cfg: GradeBlockConfig
): Record<Weekday, DailyScheduleBlock[]> {
  const p = `g${grade}`
  const makeBreak = (day: Weekday, idx: 1 | 2, label: string, timeLabel: string): DailyScheduleBlock => ({
    id: `${p}-${day}-brk${idx}`,
    timeLabel,
    subjectLabel: label,
    kind: 'break',
    providerLabel: 'Screen-Free Break',
    title: label,
    description: idx === 1 ? 'Stretch, hydrate, and enjoy a healthy snack away from screens.' : 'Brief movement reset before alternating Science / Social Studies.',
    graded: false,
  })

  const makeAfternoon = (day: Weekday): DailyScheduleBlock =>
    day === 'fri'
      ? {
          id: `${p}-${day}-afternoon`,
          timeLabel: 'Afternoon',
          subjectLabel: 'Independent',
          kind: 'catchup',
          providerLabel: 'Catch-Up / Projects',
          title: 'Catch-Up / Projects',
          description: cfg.catchupTitle,
          graded: false,
        }
      : {
          id: `${p}-${day}-afternoon`,
          timeLabel: 'Afternoon',
          subjectLabel: 'Independent',
          kind: 'reading',
          providerLabel: 'Independent Reading',
          title: 'Independent Reading',
          description: cfg.readingTitle,
          graded: false,
        }

  return {
    mon: [
      {
        id: `${p}-mon-math`,
        timeLabel: cfg.mathTime,
        subjectLabel: 'Math',
        kind: 'math',
        providerLabel: 'Khan Academy',
        title: `Khan Academy Grade ${grade} Lesson`,
        description: cfg.mathMonTitle,
        targetSubject: 'math',
        graded: true,
      },
      makeBreak('mon', 1, 'Movement & Snack Break', cfg.snackTime),
      {
        id: `${p}-mon-ela`,
        timeLabel: cfg.elaTime,
        subjectLabel: 'ELA',
        kind: 'ela',
        providerLabel: 'Core Knowledge (CKLA)',
        title: 'Core Knowledge (CKLA) Unit Reading',
        description: cfg.elaMonTitle,
        targetSubject: 'ela',
        graded: true,
      },
      makeBreak('mon', 2, 'Brain Break', cfg.brainBreakTime),
      {
        id: `${p}-mon-sciss`,
        timeLabel: cfg.sciSocTime,
        subjectLabel: 'Science & Social Studies',
        kind: 'social',
        providerLabel: 'Core Knowledge (CKHG)',
        title: 'CKHG History / Geography Chapter',
        description: cfg.ssMonTitle,
        targetSubject: 'social',
        graded: true,
      },
      makeAfternoon('mon'),
    ],
    tue: [
      {
        id: `${p}-tue-math`,
        timeLabel: cfg.mathTime,
        subjectLabel: 'Math',
        kind: 'math',
        providerLabel: 'Khan Academy',
        title: 'Continue Unit + Mastery Challenge',
        description: 'Reinforce Monday concepts with targeted skill practice and mastery review.',
        targetSubject: 'math',
        graded: true,
      },
      makeBreak('tue', 1, 'Movement & Snack Break', cfg.snackTime),
      {
        id: `${p}-tue-ela`,
        timeLabel: cfg.elaTime,
        subjectLabel: 'ELA',
        kind: 'ela',
        providerLabel: 'Core Knowledge (CKLA)',
        title: 'Grammar, Morphology & Writing Prompt',
        description: cfg.elaTueTitle,
        targetSubject: 'ela',
        graded: true,
      },
      makeBreak('tue', 2, 'Brain Break', cfg.brainBreakTime),
      {
        id: `${p}-tue-sciss`,
        timeLabel: cfg.sciSocTime,
        subjectLabel: 'Science & Social Studies',
        kind: 'science',
        providerLabel: grade <= 5 ? 'CK-12 Science' : 'CK-12 / Khan Science',
        title: 'Science Concept Reading & Lesson',
        description: cfg.sciTueTitle,
        targetSubject: 'science',
        graded: true,
      },
      makeAfternoon('tue'),
    ],
    wed: [
      {
        id: `${p}-wed-math`,
        timeLabel: cfg.mathTime,
        subjectLabel: 'Math',
        kind: 'math',
        providerLabel: 'CK-12 Math',
        title: `CK-12 Grade ${grade} FlexBook Math`,
        description: cfg.mathWedTitle,
        targetSubject: 'math',
        hybridProviderAction: 'ck12-math',
        graded: true,
      },
      makeBreak('wed', 1, 'Movement & Snack Break', cfg.snackTime),
      {
        id: `${p}-wed-ela`,
        timeLabel: cfg.elaTime,
        subjectLabel: 'ELA',
        kind: 'ela',
        providerLabel: 'Khan Academy ELA',
        title: `Khan Academy Grade ${grade} Reading & Vocab`,
        description: cfg.elaWedTitle,
        targetSubject: 'ela',
        hybridProviderAction: 'khan-ela',
        graded: true,
      },
      makeBreak('wed', 2, 'Brain Break', cfg.brainBreakTime),
      {
        id: `${p}-wed-sciss`,
        timeLabel: cfg.sciSocTime,
        subjectLabel: 'Science & Social Studies',
        kind: 'social',
        providerLabel: 'Core Knowledge (CKHG)',
        title: 'CKHG History, Maps & Source Analysis',
        description: cfg.ssWedTitle,
        targetSubject: 'social',
        graded: true,
      },
      makeAfternoon('wed'),
    ],
    thu: [
      {
        id: `${p}-thu-math`,
        timeLabel: cfg.mathTime,
        subjectLabel: 'Math',
        kind: 'math',
        providerLabel: 'Khan Academy',
        title: 'New Skill Video + Practice',
        description: 'Introduce mid-week concept step-by-step and complete randomized problem sets.',
        targetSubject: 'math',
        graded: true,
      },
      makeBreak('thu', 1, 'Movement & Snack Break', cfg.snackTime),
      {
        id: `${p}-thu-ela`,
        timeLabel: cfg.elaTime,
        subjectLabel: 'ELA',
        kind: 'ela',
        providerLabel: 'Core Knowledge (CKLA)',
        title: 'Close Reading + Evidence Response',
        description: cfg.elaThuTitle,
        targetSubject: 'ela',
        graded: true,
      },
      makeBreak('thu', 2, 'Brain Break', cfg.brainBreakTime),
      {
        id: `${p}-thu-sciss`,
        timeLabel: cfg.sciSocTime,
        subjectLabel: 'Science & Social Studies',
        kind: 'science',
        providerLabel: 'CK-12 Science',
        title: 'Adaptive Science Quiz + Digital Simulation',
        description: cfg.sciThuTitle,
        targetSubject: 'science',
        graded: true,
      },
      makeAfternoon('thu'),
    ],
    fri: [
      {
        id: `${p}-fri-math`,
        timeLabel: cfg.mathTime,
        subjectLabel: 'Math',
        kind: 'math',
        providerLabel: 'CK-12 / Khan',
        title: 'Unit Quiz & Fluency Review',
        description: cfg.mathFriTitle,
        targetSubject: 'math',
        hybridProviderAction: 'ck12-math',
        graded: true,
      },
      makeBreak('fri', 1, 'Movement & Snack Break', cfg.snackTime),
      {
        id: `${p}-fri-ela`,
        timeLabel: cfg.elaTime,
        subjectLabel: 'ELA',
        kind: 'ela',
        providerLabel: 'Core Knowledge (CKLA)',
        title: 'Weekly Writing Polish & Review',
        description: cfg.elaFriTitle,
        targetSubject: 'ela',
        graded: true,
      },
      makeBreak('fri', 2, 'Brain Break', cfg.brainBreakTime),
      {
        id: `${p}-fri-sciss`,
        timeLabel: cfg.sciSocTime,
        subjectLabel: 'Science & Social Studies',
        kind: 'science',
        providerLabel: 'Core Knowledge (CKSci)',
        title: 'CKSci Hands-On Lab or Unit Investigation',
        description: cfg.sciFriTitle,
        targetSubject: 'science',
        hybridProviderAction: 'cksci-lab',
        graded: true,
      },
      makeAfternoon('fri'),
    ],
  }
}

export const GRADE_HYBRID_SCHEDULES: Record<GradeLevel, WeeklyScheduleTemplate> = {
  4: {
    grade: 4,
    blocks: buildBlocksForGrade(4, {
      mathTime: '9:00 – 9:40 AM (40 min)',
      snackTime: '9:40 – 10:00 AM',
      elaTime: '10:00 – 10:45 AM (45 min)',
      brainBreakTime: '10:45 – 11:00 AM',
      sciSocTime: '11:00 – 11:45 AM (45 min)',
      mathMonTitle: 'New 4th-grade skill video + exercise in Khan Academy / in-app practice.',
      mathWedTitle: 'Grade 4 FlexBook adaptive practice for whole numbers, fractions & decimals.',
      mathFriTitle: 'Unit quiz or multiplication drill to lock in weekly fluency.',
      elaMonTitle: 'CKLA unit reading + comprehension questions.',
      elaTueTitle: 'Grammar/morphology + short writing prompt.',
      elaWedTitle: '4th-grade Reading & Vocabulary module on Khan Academy.',
      elaThuTitle: 'CKLA unit reading + short text-evidence response.',
      elaFriTitle: 'Weekly writing polish + spelling check.',
      ssMonTitle: 'CKHG History/Geography chapter + map work.',
      ssWedTitle: 'CKHG History/Geography chapter + guided discussion.',
      sciTueTitle: 'CK-12 Grade 4 FlexBook reading + embedded concept video.',
      sciThuTitle: 'CK-12 adaptive practice quiz + digital simulation.',
      sciFriTitle: 'Core Knowledge (CKSci) hands-on lab activity or unit review.',
      readingTitle: '20–30 min free-choice independent reading.',
      catchupTitle: 'Finish any incomplete weekly work or creative projects.',
    }),
    pacingWindows: [
      {
        id: 'g4-pw-1',
        startWeek: 1,
        endWeek: 5,
        label: 'Week 1-M to Week 5-F',
        math: 'Place value, rounding, multi-digit addition & subtraction',
        ela: 'Personal Narratives (CKLA) + W: Khan Reading',
        science: 'Energy transfer & collisions (T/Th: CK-12; F: CKSci Lab)',
        social: 'Using Maps & World Mountains (M/W)',
      },
      {
        id: 'g4-pw-2',
        startWeek: 6,
        endWeek: 9,
        label: 'Week 6-M to Week 9-F',
        milestone: 'W9-F: Q1 Review',
        math: 'Multi-digit multiplication (area models & standard algorithm)',
        ela: 'Empires in the Middle Ages + grammar & morphology',
        science: 'Waves, light & sound (T/Th: CK-12; F: CKSci Lab)',
        social: 'Medieval Europe (M/W)',
      },
      {
        id: 'g4-pw-3',
        startWeek: 10,
        endWeek: 14,
        label: 'Week 10-M to Week 14-F',
        math: 'Division with remainders & multi-step word problems',
        ela: 'Poetry & Eureka! Student Inventor',
        science: 'Structures & functions of living things (T/Th: CK-12; F: CKSci Lab)',
        social: 'Early & Medieval African Kingdoms (M/W)',
      },
      {
        id: 'g4-pw-4',
        startWeek: 15,
        endWeek: 18,
        label: 'Week 15-M to Week 18-F',
        milestone: 'W18-F: Midterm Check',
        math: 'Equivalent fractions, comparing & ordering fractions',
        ela: 'Geology (informational text & essay drafting)',
        science: "Earth's changing surface & rock layers (T/Th: CK-12; F: CKSci Lab)",
        social: 'Dynasties of China (M/W)',
      },
      {
        id: 'g4-pw-5',
        startWeek: 19,
        endWeek: 23,
        label: 'Week 19-M to Week 23-F',
        math: 'Adding, subtracting & multiplying fractions',
        ela: 'American Revolution (CKLA) + W: Khan Reading',
        science: 'Natural hazards & Earth processes (T/Th: CK-12; F: CKSci Lab)',
        social: 'The American Revolution (M/W)',
      },
      {
        id: 'g4-pw-6',
        startWeek: 24,
        endWeek: 27,
        label: 'Week 24-M to Week 27-F',
        milestone: 'W27-F: Q3 Review',
        math: 'Decimals (tenths, hundredths) & fraction-decimal links',
        ela: 'Treasure Island (novel study & character analysis)',
        science: 'Electricity, circuits & magnetism (T/Th: CK-12; F: CKSci Lab)',
        social: 'The United States Constitution (M/W)',
      },
      {
        id: 'g4-pw-7',
        startWeek: 28,
        endWeek: 32,
        label: 'Week 28-M to Week 32-F',
        math: 'Geometry: angles, lines, symmetry & classifying shapes',
        ela: 'Contemporary Fiction & persuasive writing',
        science: 'Human senses & information processing (T/Th: CK-12; F: CKSci Lab)',
        social: 'Early Presidents & Reformers (M/W)',
      },
      {
        id: 'g4-pw-8',
        startWeek: 33,
        endWeek: 36,
        label: 'Week 33-M to Week 36-F',
        milestone: 'W36-F: Year-End Wrap',
        math: 'Measurement conversions, area, perimeter & line plots',
        ela: 'Research project & final writing portfolio',
        science: 'Renewable vs. nonrenewable resources (F: Final Lab)',
        social: 'Geography & Symbols of the U.S. (M/W)',
      },
    ],
  },
  5: {
    grade: 5,
    blocks: buildBlocksForGrade(5, {
      mathTime: '9:00 – 9:45 AM (45 min)',
      snackTime: '9:45 – 10:05 AM',
      elaTime: '10:05 – 10:55 AM (50 min)',
      brainBreakTime: '10:55 – 11:10 AM',
      sciSocTime: '11:10 – 12:00 PM (50 min)',
      mathMonTitle: 'New 5th-grade video lesson + practice (decimals & fractions).',
      mathWedTitle: 'CK-12 Grade 5 FlexBook adaptive practice + multi-step word problems.',
      mathFriTitle: 'Unit test or fraction/decimal speed review.',
      elaMonTitle: 'CKLA unit reading (e.g., Don Quixote, Renaissance, Early Americas) + comprehension.',
      elaTueTitle: 'Grammar (verbs, clauses, morphology) + essay drafting.',
      elaWedTitle: '5th-grade Reading & Vocabulary module on Khan Academy.',
      elaThuTitle: 'CKLA unit reading + text-evidence written response.',
      elaFriTitle: 'Extended writing revision + spelling assessment.',
      ssMonTitle: 'CKHG World/U.S. History chapter (Age of Exploration, Civil War, etc.).',
      ssWedTitle: 'CKHG History/Geography chapter + timeline or map work.',
      sciTueTitle: 'CK-12 Grade 5 FlexBook reading + embedded video (matter, ecosystems, space).',
      sciThuTitle: 'CK-12 adaptive practice quiz + digital simulation.',
      sciFriTitle: 'Core Knowledge (CKSci) hands-on lab activity or unit investigation.',
      readingTitle: '30 min free-choice independent novel reading.',
      catchupTitle: 'Finish science labs, history maps, or typing practice.',
    }),
    pacingWindows: [
      {
        id: 'g5-pw-1',
        startWeek: 1,
        endWeek: 5,
        label: 'Week 1-M to Week 5-F',
        math: 'Decimal place value, rounding, adding & subtracting decimals',
        ela: 'Personal Narratives (CKLA) + W: Khan Reading',
        science: 'Matter & its properties (T/Th: CK-12; F: CKSci Lab)',
        social: 'World Lakes & Maya, Aztec, Inca Civilizations (M/W)',
      },
      {
        id: 'g5-pw-2',
        startWeek: 6,
        endWeek: 9,
        label: 'Week 6-M to Week 9-F',
        milestone: 'W9-F: Q1 Review',
        math: 'Multi-digit whole number & decimal multiplication',
        ela: 'Early American Civilizations (informative essay)',
        science: 'Chemical vs. physical changes (T/Th: CK-12; F: CKSci Lab)',
        social: 'The Age of Exploration (M/W)',
      },
      {
        id: 'g5-pw-3',
        startWeek: 10,
        endWeek: 14,
        label: 'Week 10-M to Week 14-F',
        math: 'Multi-digit division & dividing decimals',
        ela: 'Poetry & Adventures of Don Quixote',
        science: 'Energy & matter in ecosystems (T/Th: CK-12; F: CKSci Lab)',
        social: 'The Renaissance (M/W)',
      },
      {
        id: 'g5-pw-4',
        startWeek: 15,
        endWeek: 18,
        label: 'Week 15-M to Week 18-F',
        milestone: 'W18-F: Midterm Check',
        math: 'Adding & subtracting fractions with unlike denominators',
        ela: 'The Renaissance (biographical writing)',
        science: 'Food webs & decomposers (T/Th: CK-12; F: CKSci Lab)',
        social: 'The Reformation & England in the Golden Age (M/W)',
      },
      {
        id: 'g5-pw-5',
        startWeek: 19,
        endWeek: 23,
        label: 'Week 19-M to Week 23-F',
        math: 'Multiplying & dividing fractions and mixed numbers',
        ela: "The Reformation & A Midsummer Night's Dream",
        science: "Earth's spheres: geosphere, hydrosphere, atmosphere (T/Th; F: Lab)",
        social: 'Early Russia & Feudal Japan (M/W)',
      },
      {
        id: 'g5-pw-6',
        startWeek: 24,
        endWeek: 27,
        label: 'Week 24-M to Week 27-F',
        milestone: 'W27-F: Q3 Review',
        math: 'Volume of rectangular prisms & composite figures',
        ela: 'Native Americans (persuasive essay)',
        science: "Protecting Earth's resources & water cycle (T/Th; F: Lab)",
        social: 'Westward Expansion Before the Civil War (M/W)',
      },
      {
        id: 'g5-pw-7',
        startWeek: 28,
        endWeek: 32,
        label: 'Week 28-M to Week 32-F',
        math: 'Coordinate plane, graphing patterns & order of operations',
        ela: 'Chemical Matter (technical reading & research)',
        science: "Astronomy: Earth's rotation, gravity & stars (T/Th; F: Lab)",
        social: 'The Civil War (M/W)',
      },
      {
        id: 'g5-pw-8',
        startWeek: 33,
        endWeek: 36,
        label: 'Week 33-M to Week 36-F',
        milestone: 'W36-F: Year-End Wrap',
        math: 'Converting measurement units, line plots & 2D hierarchy',
        ela: 'Final research paper & anthology review',
        science: 'Solar system modeling & year-end synthesis (F: Final Lab)',
        social: 'Native Americans & Westward Expansion After the Civil War (M/W)',
      },
    ],
  },
  6: {
    grade: 6,
    blocks: buildBlocksForGrade(6, {
      mathTime: '9:00 – 9:50 AM (50 min)',
      snackTime: '9:50 – 10:10 AM',
      elaTime: '10:10 – 11:05 AM (55 min)',
      brainBreakTime: '11:05 – 11:20 AM',
      sciSocTime: '11:20 AM – 12:15 PM (55 min)',
      mathMonTitle: '6th-grade video lesson + practice (ratios, negative numbers, algebra intro).',
      mathWedTitle: 'CK-12 Interactive Math 6 digital manipulatives + adaptive practice.',
      mathFriTitle: 'Unit test or multi-step word problem review.',
      elaMonTitle: 'CKLA / Core novel & anthology reading + literary analysis.',
      elaTueTitle: 'Grammar, Latin/Greek roots & argument/essay drafting.',
      elaWedTitle: '6th-grade Reading & Vocabulary module on Khan Academy.',
      elaThuTitle: 'Close reading + text-evidence analytical writing.',
      elaFriTitle: 'Essay revision, research skill, or seminar discussion.',
      ssMonTitle: 'CKHG World/U.S. History chapter (Greece/Rome, Enlightenment, Industrialization).',
      ssWedTitle: 'CKHG primary source analysis, geography, or timeline work.',
      sciTueTitle: 'CK-12 / Khan Middle School Earth Science or Biology lesson + video.',
      sciThuTitle: 'CK-12 interactive simulation + adaptive practice quiz.',
      sciFriTitle: 'Middle School Science lab investigation or unit synthesis.',
      readingTitle: '30–40 min free-choice novel reading.',
      catchupTitle: 'Finish labs, essays, or independent study.',
    }),
    pacingWindows: [
      {
        id: 'g6-pw-1',
        startWeek: 1,
        endWeek: 5,
        label: 'Week 1-M to Week 5-F',
        math: 'Ratios, unit rates & percentages',
        ela: 'Flying Lessons & Other Stories + W: Khan Reading',
        science: "Earth's interior, plate tectonics & earthquakes (T/Th; F: Lab)",
        social: 'World Deserts & Ancient Greece (M/W)',
      },
      {
        id: 'g6-pw-2',
        startWeek: 6,
        endWeek: 9,
        label: 'Week 6-M to Week 9-F',
        milestone: 'W9-F: Q1 Review',
        math: 'Dividing fractions & multi-digit decimal operations',
        ela: 'Calling All Minds (informative essay)',
        science: 'Volcanoes, rocks & minerals (T/Th: CK-12/Khan; F: CKSci Lab)',
        social: 'Ancient Rome (M/W)',
      },
      {
        id: 'g6-pw-3',
        startWeek: 10,
        endWeek: 14,
        label: 'Week 10-M to Week 14-F',
        math: 'Negative numbers, absolute value & 4-quadrant coordinate plane',
        ela: 'The Iliad, The Odyssey, and Other Greek Stories',
        science: 'Weather, climate & atmospheric circulation (T/Th; F: Lab)',
        social: 'The Enlightenment (M/W)',
      },
      {
        id: 'g6-pw-4',
        startWeek: 15,
        endWeek: 18,
        label: 'Week 15-M to Week 18-F',
        milestone: 'W18-F: Midterm Check',
        math: 'Variables, algebraic expressions & distributive property',
        ela: 'The Heritage of Ancient Greece and Rome',
        science: 'Ocean currents & global climate patterns (T/Th; F: Lab)',
        social: 'The French Revolution & Romanticism (M/W)',
      },
      {
        id: 'g6-pw-5',
        startWeek: 19,
        endWeek: 23,
        label: 'Week 19-M to Week 23-F',
        math: 'One-step equations & inequalities',
        ela: 'The Tragedy of Julius Caesar (literary analysis)',
        science: 'Cells, organelles & microscopy (T/Th: CK-12/Khan; F: Lab)',
        social: 'The Industrial Revolution (M/W)',
      },
      {
        id: 'g6-pw-6',
        startWeek: 24,
        endWeek: 27,
        label: 'Week 24-M to Week 27-F',
        milestone: 'W27-F: Q3 Review',
        math: 'Geometry: area of polygons, surface area & volume',
        ela: '90 Miles to Havana (argumentative essay)',
        science: 'Human body systems & cellular respiration (T/Th; F: Lab)',
        social: 'Independence for Latin America (M/W)',
      },
      {
        id: 'g6-pw-7',
        startWeek: 28,
        endWeek: 32,
        label: 'Week 28-M to Week 32-F',
        math: 'Statistics: mean, median, mode, IQR & box plots',
        ela: 'Realms of Gold, Vol. 1 (poetry & short fiction)',
        science: 'Thermal energy, heat transfer & conservation (T/Th; F: Lab)',
        social: 'Immigration, Industrialization & Urbanization in the U.S. (M/W)',
      },
      {
        id: 'g6-pw-8',
        startWeek: 33,
        endWeek: 36,
        label: 'Week 33-M to Week 36-F',
        milestone: 'W36-F: Year-End Wrap',
        math: 'Cumulative pre-algebra readiness & problem sets',
        ela: 'Research paper & Socratic seminar',
        science: 'Human impact on Earth systems (F: Final Lab)',
        social: 'Reform in Industrial America (M/W)',
      },
    ],
  },
  7: {
    grade: 7,
    blocks: buildBlocksForGrade(7, {
      mathTime: '9:00 – 9:55 AM (~55 min)',
      snackTime: '9:55 – 10:15 AM',
      elaTime: '10:15 – 11:15 AM (~60 min)',
      brainBreakTime: '11:15 – 11:30 AM',
      sciSocTime: '11:30 AM – 12:30 PM (~60 min)',
      mathMonTitle: '7th-grade video lesson + practice (proportions, rational operations).',
      mathWedTitle: 'CK-12 Interactive Math 7 interactive sliders + adaptive practice problems.',
      mathFriTitle: 'Unit test or multi-step algebra prep review.',
      elaMonTitle: 'Novel/unit reading + close literary & character analysis.',
      elaTueTitle: 'Grammar, syntax & formal thesis/argument essay drafting.',
      elaWedTitle: '7th-grade Reading & Vocabulary module on Khan Academy.',
      elaThuTitle: 'Close reading + literary device & evidence analysis.',
      elaFriTitle: 'Essay revision, research citation, or seminar discussion.',
      ssMonTitle: 'CKHG U.S. History chapter & constitutional narrative.',
      ssWedTitle: 'CKHG primary source analysis, map work, or historical essay prep.',
      sciTueTitle: 'CK-12 / Khan Middle School Life Science or Chemistry/Earth lesson + video.',
      sciThuTitle: 'CK-12 interactive simulation + adaptive practice quiz.',
      sciFriTitle: 'Middle School Science lab investigation or data analysis.',
      readingTitle: '~40 min free-choice novel reading.',
      catchupTitle: 'Finish labs, essays, coding, or independent projects.',
    }),
    pacingWindows: [
      {
        id: 'g7-pw-1',
        startWeek: 1,
        endWeek: 5,
        label: 'Week 1-M to Week 5-F',
        math: 'Proportional relationships, unit rates & scale drawings',
        ela: 'Hello, Universe (character & theme) + W: Khan Reading',
        science: 'Cell division, mitosis & meiosis (T/Th: CK-12/Khan; F: Lab)',
        social: 'Indigenous Peoples & Early Exploration (M/W)',
      },
      {
        id: 'g7-pw-2',
        startWeek: 6,
        endWeek: 9,
        label: 'Week 6-M to Week 9-F',
        milestone: 'W9-F: Q1 Review',
        math: 'Operations with rational numbers (positive/negative)',
        ela: 'The Call of the Wild (literary analysis essay)',
        science: 'Genetics, DNA & heredity (T/Th: CK-12/Khan; F: Lab)',
        social: 'The Thirteen Colonies & Colonial Life (M/W)',
      },
      {
        id: 'g7-pw-3',
        startWeek: 10,
        endWeek: 14,
        label: 'Week 10-M to Week 14-F',
        math: 'Percentages, markups, discounts & simple interest',
        ela: 'The Tempest (Shakespeare drama & rhetoric)',
        science: 'Natural selection, adaptation & biodiversity (T/Th; F: Lab)',
        social: 'Road to Independence & American Revolution (M/W)',
      },
      {
        id: 'g7-pw-4',
        startWeek: 15,
        endWeek: 18,
        label: 'Week 15-M to Week 18-F',
        milestone: 'W18-F: Midterm Check',
        math: 'Linear expressions, factoring & expanding',
        ela: 'Strange Case of Dr. Jekyll and Mr. Hyde',
        science: 'Ecosystems, population dynamics & symbiosis (T/Th; F: Lab)',
        social: 'Creating the U.S. Constitution & Bill of Rights (M/W)',
      },
      {
        id: 'g7-pw-5',
        startWeek: 19,
        endWeek: 23,
        label: 'Week 19-M to Week 23-F',
        math: 'Two-step equations & multi-step inequalities',
        ela: 'The Time Machine (science fiction & argument)',
        science: 'Atoms, periodic table & chemical bonding (T/Th; F: Lab)',
        social: 'Early Republic, Louisiana Purchase & War of 1812 (M/W)',
      },
      {
        id: 'g7-pw-6',
        startWeek: 24,
        endWeek: 27,
        label: 'Week 24-M to Week 27-F',
        milestone: 'W27-F: Q3 Review',
        math: 'Geometry: angle relationships, triangles & circles',
        ela: "Anne Frank's Tales from the Secret Annex",
        science: 'Chemical reactions & conservation of mass (T/Th; F: Lab)',
        social: 'Westward Expansion, Industry & Reform Movements (M/W)',
      },
      {
        id: 'g7-pw-7',
        startWeek: 28,
        endWeek: 32,
        label: 'Week 28-M to Week 32-F',
        math: 'Surface area & volume of prisms, pyramids & cross-sections',
        ela: 'Realms of Gold, Vol. 2 (poetry & essays)',
        science: "Forces, Newton's laws & motion graphs (T/Th; F: Lab)",
        social: 'Sectionalism, Civil War & Reconstruction (M/W)',
      },
      {
        id: 'g7-pw-8',
        startWeek: 33,
        endWeek: 36,
        label: 'Week 33-M to Week 36-F',
        milestone: 'W36-F: Year-End Wrap',
        math: 'Probability, compound events & random sampling',
        ela: 'Formal research paper & oral presentation',
        science: 'Energy transformations & lab report synthesis (F: Final Lab)',
        social: 'Historical Primary Source & Capstone Review (M/W)',
      },
    ],
  },
  8: {
    grade: 8,
    blocks: buildBlocksForGrade(8, {
      mathTime: '9:00 – 10:00 AM (~60 min)',
      snackTime: '10:00 – 10:20 AM',
      elaTime: '10:20 – 11:20 AM (~60 min)',
      brainBreakTime: '11:20 – 11:35 AM',
      sciSocTime: '11:35 AM – 12:35 PM (~60 min)',
      mathMonTitle: '8th-grade Math / Algebra 1 video + practice (linear equations, functions).',
      mathWedTitle: 'CK-12 Interactive Math 8 / Algebra 1 graphing + adaptive problem sets.',
      mathFriTitle: 'Unit test or cumulative algebra problem review.',
      elaMonTitle: 'Classic literature & primary-text unit reading + analysis.',
      elaTueTitle: 'Grammar, rhetoric & formal thesis/research essay drafting.',
      elaWedTitle: '8th-grade Reading & Vocabulary module on Khan Academy.',
      elaThuTitle: 'Close reading + primary-text literary analysis.',
      elaFriTitle: 'Essay revision, citation check, or Socratic discussion.',
      ssMonTitle: 'U.S. History & Civics chapter + constitutional case work.',
      ssWedTitle: 'Primary source document analysis, civics case study, or map work.',
      sciTueTitle: 'Middle School Physical Science (Physics / CK-12 supplemental) lesson + video.',
      sciThuTitle: 'CK-12 interactive simulation + adaptive practice quiz.',
      sciFriTitle: 'Middle School Science lab investigation or formal lab report.',
      readingTitle: '~45 min free-choice novel or non-fiction reading.',
      catchupTitle: 'Finish labs, research papers, coding, or electives.',
    }),
    pacingWindows: [
      {
        id: 'g8-pw-1',
        startWeek: 1,
        endWeek: 5,
        label: 'Week 1-M to Week 5-F',
        math: 'Real numbers, integer exponents & scientific notation',
        ela: 'Us, in Progress (short fiction) + W: Khan Reading',
        science: 'Motion, forces & free-body interactions (T/Th; F: Lab)',
        social: 'American Revolution & Declaration Ideals (M/W)',
      },
      {
        id: 'g8-pw-2',
        startWeek: 6,
        endWeek: 9,
        label: 'Week 6-M to Week 9-F',
        milestone: 'W9-F: Q1 Review',
        math: 'Multi-step linear equations & variables on both sides',
        ela: 'Frankenstein (Mary Shelley — literary analysis)',
        science: 'Momentum, impulse & collision dynamics (T/Th; F: Lab)',
        social: 'U.S. Constitution, Separation of Powers & Bill of Rights (M/W)',
      },
      {
        id: 'g8-pw-3',
        startWeek: 10,
        endWeek: 14,
        label: 'Week 10-M to Week 14-F',
        math: 'Slope, linear functions & graphing in slope-intercept form',
        ela: 'Narrative of the Life of Frederick Douglass (rhetoric)',
        science: 'Kinematics: speed, velocity & acceleration (T/Th; F: Lab)',
        social: 'Federalist Era, Louisiana Purchase & War of 1812 (M/W)',
      },
      {
        id: 'g8-pw-4',
        startWeek: 15,
        endWeek: 18,
        label: 'Week 15-M to Week 18-F',
        milestone: 'W18-F: Midterm Check',
        math: 'Systems of linear equations (graphing, substitution, elimination)',
        ela: 'The Genius of the Harlem Renaissance',
        science: "Newton's laws & non-contact fields (T/Th; F: Lab)",
        social: 'Sectionalism, Abolition & the Coming Civil War (M/W)',
      },
      {
        id: 'g8-pw-5',
        startWeek: 19,
        endWeek: 23,
        label: 'Week 19-M to Week 23-F',
        math: 'Functions vs. relations, nonlinear models & quadratics intro',
        ela: 'A More Perfect Union (founding documents & argument)',
        science: 'Work, power, simple machines & mechanical energy (T/Th; F: Lab)',
        social: 'The Civil War & Turning Points (M/W)',
      },
      {
        id: 'g8-pw-6',
        startWeek: 24,
        endWeek: 27,
        label: 'Week 24-M to Week 27-F',
        milestone: 'W27-F: Q3 Review',
        math: 'Geometry: transformations, congruence & similarity',
        ela: 'Twelfth Night (Shakespeare comedy & analysis)',
        science: 'Waves, sound, light & electromagnetic spectrum (T/Th; F: Lab)',
        social: 'Reconstruction & Amendments 13–15 (M/W)',
      },
      {
        id: 'g8-pw-7',
        startWeek: 28,
        endWeek: 32,
        label: 'Week 28-M to Week 32-F',
        math: 'Pythagorean theorem, distance formula & 3D volume',
        ela: 'Realms of Gold, Vol. 3 (classic poetry & prose)',
        science: "Electricity, Ohm's law & magnetism (T/Th; F: Lab)",
        social: 'Industrialization, Reform & Modern Constitutional Civics (M/W)',
      },
      {
        id: 'g8-pw-8',
        startWeek: 33,
        endWeek: 36,
        label: 'Week 33-M to Week 36-F',
        milestone: 'W36-F: Year-End Wrap',
        math: 'Scatter plots, lines of best fit & Algebra 1 final review',
        ela: 'High-school readiness research paper & defense',
        science: 'Heredity, Punnett squares & final lab report (F: Final Lab)',
        social: 'Economics, Citizenship & Capstone Civics Project (M/W)',
      },
    ],
  },
}

export function getGradeHybridSchedule(grade: GradeLevel): WeeklyScheduleTemplate {
  return GRADE_HYBRID_SCHEDULES[grade]
}

export function getPacingWindowForWeek(grade: GradeLevel, week: number): PacingWindow {
  const windows = GRADE_HYBRID_SCHEDULES[grade].pacingWindows
  const match = windows.find((w) => week >= w.startWeek && week <= w.endWeek)
  return match ?? windows[windows.length - 1]
}
