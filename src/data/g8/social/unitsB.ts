import { Unit } from '../../../types'
import { G8_SOC_BANKS } from './banks'
import { CKHG_G8_ATTR, U_CIVICS } from './unitsA'

export const G8_SOCIAL_UNITS_B: Unit[] = [
  {
    id: 'g8-soc-u6',
    title: 'Unit 6: U.S. Civics: The Constitution & Three Branches (CKHG)',
    standards: ['C3.D2.Civ.4.6-8', 'OH.8.SS.8'],
    lessons: [
      {
        id: 'g8-soc-u6-l1',
        unitId: 'g8-soc-u6',
        title: 'Lesson 1: Federalism, Three Branches & Judicial Review',
        kind: 'lesson',
        partOf: 'CKHG Civics Unit',
        estimatedMinutes: 15,
        readerRef: 'Read Understanding Civics Reader',
        videoUrl: U_CIVICS,
        videoTitle: 'CKHG Grade 8: Constitution, Federalism & Branches',
        attribution: CKHG_G8_ATTR,
        keyVocabulary: [
          { term: 'Judicial Review', definition: 'Power of courts to strike down laws conflicting with the Constitution.' },
          { term: 'Federalism', definition: 'Constitutional sharing of authority between national and state governments.' },
          { term: 'Due Process', definition: 'Fair, rule-bound legal procedures required before government denies liberty.' },
        ],
        reading: `The U.S. Constitution splits power horizontally across Congress (lawmaking), President (enforcing), and Federal Courts (interpreting)—and vertically through federalism between Washington and fifty states. In Marbury v. Madison (1803), the Supreme Court confirmed judicial review: the Constitution always outranks ordinary statutes.`,
        principles: [
          {
            id: 'p-g8-soc-cv-1',
            title: 'Constitutional Structure & Judicial Review',
            standard: 'C3.D2.Civ.4.6-8',
            summary: 'Analyze separation of powers, federalism, and Marbury v. Madison judicial review.',
            bank: G8_SOC_BANKS.constitutionCivics,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-soc-u7',
    title: 'Unit 7: U.S. Civics: Bill of Rights & Supreme Court Cases (CKHG)',
    standards: ['C3.D2.Civ.10.6-8', 'C3.D2.Civ.14.6-8'],
    lessons: [
      {
        id: 'g8-soc-u7-l1',
        unitId: 'g8-soc-u7',
        title: 'Lesson 1: First & Sixth Amendments, Tinker & Gideon',
        kind: 'lesson',
        partOf: 'CKHG Civics & Supreme Court Cases',
        estimatedMinutes: 15,
        readerRef: 'Read Bill of Rights & Landmark Cases, Understanding Civics',
        videoUrl: U_CIVICS,
        videoTitle: 'CKHG Grade 8: Landmark Supreme Court Cases',
        attribution: CKHG_G8_ATTR,
        reading: `Real citizens shape constitutional meaning inside real courtrooms. In Gideon v. Wainwright (1963), an unrepresented prisoner’s handwritten petition secured the Sixth Amendment guarantee of legal counsel; in Tinker v. Des Moines (1969), public school students defended peaceful First Amendment symbolic expression.`,
        principles: [
          {
            id: 'p-g8-soc-cv-2',
            title: 'Bill of Rights & Landmark Precedents',
            standard: 'C3.D2.Civ.10.6-8',
            summary: 'Connect First and Sixth Amendments to Tinker v. Des Moines and Gideon v. Wainwright.',
            bank: G8_SOC_BANKS.constitutionCivics,
          },
        ],
      },
      {
        id: 'g8-soc-u7-test',
        unitId: 'g8-soc-u7',
        title: 'Unit 6–7 Checkpoint: Constitutional Civics & Cases',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review U.S. Civics Units 6–7',
        videoUrl: U_CIVICS,
        videoTitle: 'CKHG Assessment: U.S. Constitution & Supreme Court',
        attribution: CKHG_G8_ATTR,
        reading: 'Checkpoint covering judicial review, First Amendment expression, Tinker v. Des Moines, and Gideon v. Wainwright.',
        principles: [
          {
            id: 'p-g8-soc-u7-t',
            title: 'Constitutional Law Mastery',
            standard: 'C3.D2.Civ.4.6-8',
            summary: 'Verify knowledge of checks, rights, and landmark Supreme Court cases.',
            bank: G8_SOC_BANKS.constitutionCivics,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-soc-u8',
    title: 'Unit 8: Economics, Citizenship & Capstone Civics (CKHG)',
    standards: ['C3.D2.Eco.1.6-8', 'C3.D2.Civ.2.6-8'],
    lessons: [
      {
        id: 'g8-soc-u8-l1',
        unitId: 'g8-soc-u8',
        title: 'Lesson 1: Opportunity Cost, Personal Budgets & Jury Duty',
        kind: 'lesson',
        partOf: 'CKHG Economics & Citizenship',
        estimatedMinutes: 15,
        readerRef: 'Read Understanding Civics & Economics Capstone',
        videoUrl: U_CIVICS,
        videoTitle: 'CKHG Grade 8: Economic Choices & Active Citizenship',
        attribution: CKHG_G8_ATTR,
        reading: `Thoughtful citizens connect constitutional rights with responsible everyday habits: weighing opportunity cost when setting personal savings or public school budgets, checking credible local news before voting, and serving honorably when summoned for jury duty.`,
        principles: [
          {
            id: 'p-g8-soc-ec',
            title: 'Economic Literacy & Civic Participation',
            standard: 'C3.D2.Eco.1.6-8',
            summary: 'Apply opportunity cost reasoning and trace civic duties sustaining democracy.',
            bank: G8_SOC_BANKS.economicsCitizenship,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-soc-u9',
    title: 'Unit 9: Explore — Founding Charters, Civics & Archives',
    kind: 'explore',
    standards: ['C3.D2.Explore'],
    lessons: [],
    exploreItems: [
      {
        id: 'exp-g8-soc-1',
        title: 'National Archives: Charters of Freedom & Civil Rights',
        type: 'reading',
        description: 'Inspect original manuscripts of the Constitution, Bill of Rights, and 1960s Civil Rights bills.',
        url: 'https://museum.archives.gov/',
        estimatedMinutes: 20,
        requiresParentPin: false,
      },
      {
        id: 'exp-g8-soc-2',
        title: 'Ohio Statehouse: Civic Education & Three Branches',
        type: 'virtual_tour',
        description: 'Tour state legislative chambers and see how federalism works at the state capital level.',
        url: 'https://www.ohiostatehouse.org',
        estimatedMinutes: 20,
        requiresParentPin: false,
      },
      {
        id: 'exp-g8-soc-3',
        title: 'Library of Congress: Civil Rights & Cold War Collections',
        type: 'reading',
        description: 'Examine oral histories, pamphlets, and landmark court case backgrounders.',
        url: 'https://www.loc.gov',
        estimatedMinutes: 20,
        requiresParentPin: false,
      },
      {
        id: 'exp-g8-soc-4',
        title: 'American Battlefield & Historic Sites Interactive',
        type: 'simulation',
        description: 'Explore historical maps and preservation stories across pivotal US eras.',
        url: 'https://www.battlefields.org',
        estimatedMinutes: 15,
        requiresParentPin: false,
      },
    ],
  },
  {
    id: 'g8-soc-u10',
    title: 'Unit 10: Teacher Resources (CKHG Grade 8)',
    kind: 'teacher_resources',
    standards: ['C3.D2.Teacher'],
    lessons: [],
    resources: [
      {
        id: 'g8-soc-res-pacing',
        title: 'Grade 8 Modern History & Civics 36-Week Pacing Guide',
        kind: 'pacing_guide',
        description: 'Coordinates Cold War & Civil Rights units with U.S. Civics, Supreme Court cases, and Economics.',
        body: `## CKHG Grade 8 Pacing Guide (36 Weeks)

- **Weeks 1–5**: Unit 1 — Decline of European Colonialism & Cold War Origins
- **Weeks 6–9**: Unit 2 — The Cold War: Global Conflicts (Q1 Review)
- **Weeks 10–14**: Unit 3 — The Civil Rights Movement
- **Weeks 15–18**: Unit 4 — The Vietnam War & 1960s–1970s (Midterm Check)
- **Weeks 19–23**: Unit 5 — End of the Cold War & Contemporary America
- **Weeks 24–27**: Unit 6 — U.S. Civics: The Constitution & Three Branches (Q3 Review)
- **Weeks 28–32**: Unit 7 — U.S. Civics: Bill of Rights & Landmark Supreme Court Cases
- **Weeks 33–36**: Unit 8 — Economics, Citizenship & Capstone Civics Project`,
      },
    ],
  },
]
