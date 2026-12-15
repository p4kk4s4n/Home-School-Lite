import { Unit } from '../../../types'
import { G8_SOC_BANKS } from './banks'

export const CKHG_G8_ATTR =
  'Adapted from Core Knowledge History and Geography (CKHG): Modern History Vol. 2 & Understanding Civics (CC BY-NC-SA 4.0), Core Knowledge Foundation.'

const U_US_VOL2 =
  'https://www.coreknowledge.org/product/a-history-of-the-united-states-volume-2-modern-times-late-1800s-to-the-2000s-ckhg-student-reader/'
const U_WORLD_HUB = 'https://www.coreknowledge.org/free-resource/world-history/'
const U_CIVICS = 'https://www.coreknowledge.org/free-resource/ckhg-unit-11-understanding-civics/'
const U_US_HUB = 'https://www.coreknowledge.org/free-resource/ckhg-a-history-of-the-united-states/'

export const G8_SOCIAL_UNITS_A: Unit[] = [
  {
    id: 'g8-soc-u1',
    title: 'Unit 1: Decline of European Colonialism & Cold War Origins (CKHG)',
    standards: ['C3.D2.His.1.6-8', 'C3.D2.Geo.4.6-8'],
    lessons: [
      {
        id: 'g8-soc-u1-l1',
        unitId: 'g8-soc-u1',
        title: 'Lesson 1: Decolonization, Iron Curtain & Marshall Plan',
        kind: 'lesson',
        partOf: 'CKHG Modern Times, Chapter 1',
        estimatedMinutes: 15,
        readerRef: 'Read Cold War Origins, U.S. History Vol. 2 Reader',
        videoUrl: U_US_VOL2,
        videoTitle: 'CKHG Grade 8: Decolonization & Cold War Origins',
        attribution: CKHG_G8_ATTR,
        keyVocabulary: [
          { term: 'Iron Curtain', definition: 'Post-1945 political divide between Soviet bloc states and democratic Europe.' },
          { term: 'Marshall Plan', definition: 'Massive US economic aid rebuilding Western European industry and farms.' },
          { term: 'Decolonization', definition: 'Wave of Asian and African nations winning independence after 1945.' },
        ],
        reading: `After World War II weakened European empires, historic independence movements transformed India, Ghana, and Southeast Asia into sovereign nations. Simultaneously, rivalry between the democratic United States and communist Soviet Union hardened behind an Iron Curtain—prompting the Berlin Airlift, NATO, and the Marshall Plan to protect democratic recovery.`,
        principles: [
          {
            id: 'p-g8-soc-cw-1',
            title: 'Decolonization & Containment',
            standard: 'C3.D2.His.1.6-8',
            summary: 'Explain post-WWII decolonization, the Iron Curtain, and the Marshall Plan.',
            bank: G8_SOC_BANKS.coldWar,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-soc-u2',
    title: 'Unit 2: The Cold War: Global Conflicts (CKHG)',
    standards: ['C3.D2.His.14.6-8'],
    lessons: [
      {
        id: 'g8-soc-u2-l1',
        unitId: 'g8-soc-u2',
        title: 'Lesson 1: Korea, Space Race & Cuban Missile Crisis',
        kind: 'lesson',
        partOf: 'CKHG Modern Times, Chapter 2',
        estimatedMinutes: 15,
        readerRef: 'Read Global Cold War Chapters, U.S. History Vol. 2',
        videoUrl: U_WORLD_HUB,
        videoTitle: 'CKHG Grade 8: Cold War Crises & Space Race',
        attribution: CKHG_G8_ATTR,
        reading: `From Korea’s 38th parallel and Sputnik’s 1957 orbital beep to Apollo 11 and the tense thirteen-day 1962 Cuban Missile Crisis, US-Soviet superpower rivalry shaped alliances, science funding, and global brinkmanship without erupting into direct nuclear war.`,
        principles: [
          {
            id: 'p-g8-soc-cw-2',
            title: 'Cold War Brinkmanship & Space Race',
            standard: 'C3.D2.His.14.6-8',
            summary: 'Trace global proxy flashpoints and diplomatic resolution in the Cuban Missile Crisis.',
            bank: G8_SOC_BANKS.coldWar,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-soc-u3',
    title: 'Unit 3: The Civil Rights Movement (CKHG)',
    standards: ['C3.D2.Civ.10.6-8', 'C3.D2.His.2.6-8'],
    lessons: [
      {
        id: 'g8-soc-u3-l1',
        unitId: 'g8-soc-u3',
        title: 'Lesson 1: Brown v. Board, Nonviolent Marches & Civil Rights Acts',
        kind: 'lesson',
        partOf: 'CKHG Modern Times, Chapter 3',
        estimatedMinutes: 15,
        readerRef: 'Read Civil Rights Chapters, U.S. History Vol. 2 Reader',
        videoUrl: U_US_VOL2,
        videoTitle: 'CKHG Grade 8: The Civil Rights Movement',
        attribution: CKHG_G8_ATTR,
        keyVocabulary: [
          { term: 'Brown v. Board', definition: '1954 Supreme Court ruling outlawing racial segregation in public schools.' },
          { term: 'Civil Rights Act (1964)', definition: 'Federal law prohibiting segregation in public places and workplaces.' },
          { term: 'Voting Rights Act (1965)', definition: 'Federal law ending discriminatory hurdles blocking equal ballot access.' },
        ],
        reading: `Courageous citizens—from Thurgood Marshall arguing Brown v. Board of Education (1954) and Rosa Parks in Montgomery to student sit-ins, Freedom Riders, and Dr. Martin Luther King Jr.—confronted Jim Crow segregation peacefully. Their persistence won the landmark 1964 Civil Rights Act and 1965 Voting Rights Act.`,
        principles: [
          {
            id: 'p-g8-soc-cr-1',
            title: 'Legal & Nonviolent Civil Rights Victories',
            standard: 'C3.D2.Civ.10.6-8',
            summary: 'Connect Supreme Court rulings, nonviolent activism, and landmark 1964–1965 statutes.',
            bank: G8_SOC_BANKS.civilRightsVietnam,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-soc-u4',
    title: 'Unit 4: The Vietnam War & the 1960s–1970s (CKHG)',
    standards: ['C3.D2.His.4.6-8', 'C3.D2.Civ.4.6-8'],
    lessons: [
      {
        id: 'g8-soc-u4-l1',
        unitId: 'g8-soc-u4',
        title: 'Lesson 1: Vietnam Escalation, Public Debate & War Powers',
        kind: 'lesson',
        partOf: 'CKHG Modern Times, Chapter 4',
        estimatedMinutes: 15,
        readerRef: 'Read Vietnam & 1960s–1970s Chapters, U.S. History Vol. 2',
        videoUrl: U_US_HUB,
        videoTitle: 'CKHG Grade 8: Vietnam War & Domestic Change',
        attribution: CKHG_G8_ATTR,
        reading: `Deep US involvement in Vietnam during the 1960s triggered intense national debate, expanded youth voting via the 26th Amendment (lowering voting age to 18), and led Congress to pass the 1973 War Powers Resolution restoring legislative oversight over extended military deployments.`,
        principles: [
          {
            id: 'p-g8-soc-viet',
            title: 'Vietnam Era Politics & Constitutional Checks',
            standard: 'C3.D2.His.4.6-8',
            summary: 'Evaluate domestic activism, the 26th Amendment, and 1973 War Powers oversight.',
            bank: G8_SOC_BANKS.civilRightsVietnam,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-soc-u5',
    title: 'Unit 5: End of the Cold War & Contemporary America (CKHG)',
    standards: ['C3.D2.His.1.6-8'],
    lessons: [
      {
        id: 'g8-soc-u5-l1',
        unitId: 'g8-soc-u5',
        title: 'Lesson 1: Fall of the Berlin Wall & 21st-Century Challenges',
        kind: 'lesson',
        partOf: 'CKHG Modern Times, Chapter 5',
        estimatedMinutes: 15,
        readerRef: 'Read Contemporary America Chapters, U.S. History Vol. 2',
        videoUrl: U_US_VOL2,
        videoTitle: 'CKHG Grade 8: Berlin Wall to Contemporary America',
        attribution: CKHG_G8_ATTR,
        reading: `Reforms inside Moscow and unstoppable civic demonstrations across Eastern Europe brought down the Berlin Wall in November 1989, ushering in global digital interconnectedness alongside fresh twenty-first-century economic and security tests.`,
        principles: [
          {
            id: 'p-g8-soc-endcw',
            title: 'Post-Cold War World & Globalization',
            standard: 'C3.D2.His.1.6-8',
            summary: 'Trace events ending the Cold War and shaping contemporary global interdependence.',
            bank: G8_SOC_BANKS.coldWar,
          },
        ],
      },
      {
        id: 'g8-soc-u5-test',
        unitId: 'g8-soc-u5',
        title: 'Units 1–5 Checkpoint: Modern History & Civil Rights',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review Cold War & Civil Rights Chapters',
        videoUrl: U_US_VOL2,
        videoTitle: 'CKHG Assessment: Modern History & Civil Rights',
        attribution: CKHG_G8_ATTR,
        reading: 'Assessment checking Iron Curtain, Marshall Plan, Cuban Missile Crisis, Brown v. Board, 1964–1965 Acts, and Berlin Wall.',
        principles: [
          {
            id: 'p-g8-soc-u5-t1',
            title: 'Cold War Geopolitics',
            standard: 'C3.D2.His.14.6-8',
            summary: 'Synthesize post-1945 crises and the peaceful collapse of the Berlin Wall.',
            bank: G8_SOC_BANKS.coldWar,
          },
          {
            id: 'p-g8-soc-u5-t2',
            title: 'Civil Rights & Civic Reform',
            standard: 'C3.D2.Civ.10.6-8',
            summary: 'Verify Supreme Court rulings, statutes, and legislative oversight.',
            bank: G8_SOC_BANKS.civilRightsVietnam,
          },
        ],
      },
    ],
  },
]
export { U_CIVICS }
