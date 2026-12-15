import { Unit } from '../../../types'
import { G7_SOC_BANKS } from './banks'
import { CKHG_G7_ATTR } from './unitsA'

const U_US_VOL2 =
  'https://www.coreknowledge.org/product/a-history-of-the-united-states-volume-2-modern-times-late-1800s-to-the-2000s-ckhg-student-reader/'
const U_US_GEO = 'https://www.coreknowledge.org/free-resource/ckhg-unit-09-geography-united-states/'
const U_US_TG = 'https://www.coreknowledge.org/product/a-history-of-the-united-states-ckhg-teacher-guide/'

export const G7_SOCIAL_UNITS_B: Unit[] = [
  {
    id: 'g7-soc-u5',
    title: 'Unit 5: World War II: Origins & European Theater (CKHG)',
    standards: ['C3.D2.His.14.6-8'],
    lessons: [
      {
        id: 'g7-soc-u5-l1',
        unitId: 'g7-soc-u5',
        title: 'Lesson 1: Dictatorships, Blitzkrieg & D-Day Liberation',
        kind: 'lesson',
        partOf: 'CKHG US History Vol. 2, Chapter 6',
        estimatedMinutes: 15,
        readerRef: 'Read WWII Origins & Europe Chapters, U.S. History Vol. 2',
        videoUrl: U_US_VOL2,
        videoTitle: 'CKHG Grade 7: Origins of WWII & European Theater',
        attribution: CKHG_G7_ATTR,
        keyVocabulary: [
          { term: 'Appeasement', definition: 'Conceding territory to aggressors in hopes of avoiding wider war.' },
          { term: 'D-Day', definition: 'June 6, 1944 Allied amphibious assault on Normandy beaches.' },
          { term: 'Holocaust', definition: 'Systematic Nazi genocide murdering six million Jews and millions of others.' },
        ],
        reading: `As authoritarian regimes expanded unchecked in the 1930s, Hitler’s September 1939 invasion of Poland plunged Europe into World War II. Britain endured the Blitz alone until Soviet armies and the United States forged the Grand Alliance. On June 6, 1944 (D-Day), Allied forces stormed Normandy, liberating Paris and exposing the unspeakable horrors of the Holocaust.`,
        principles: [
          {
            id: 'p-g7-soc-ww2-eu',
            title: 'WWII Europe & Liberation',
            standard: 'C3.D2.His.14.6-8',
            summary: 'Examine aggression in Europe, Allied coordination, and the decisive 1944 Normandy campaign.',
            bank: G7_SOC_BANKS.wwii,
          },
        ],
      },
    ],
  },
  {
    id: 'g7-soc-u6',
    title: 'Unit 6: World War II: Pacific Theater & Aftermath (CKHG)',
    standards: ['C3.D2.His.1.6-8', 'C3.D2.Civ.14.6-8'],
    lessons: [
      {
        id: 'g7-soc-u6-l1',
        unitId: 'g7-soc-u6',
        title: 'Lesson 1: Pearl Harbor, Home Front & Pacific Victory',
        kind: 'lesson',
        partOf: 'CKHG US History Vol. 2, Chapter 7',
        estimatedMinutes: 15,
        readerRef: 'Read Pacific Theater & Home Front Chapters, U.S. History Vol. 2',
        videoUrl: U_US_VOL2,
        videoTitle: 'CKHG Grade 7: Pacific War, Home Front & Aftermath',
        attribution: CKHG_G7_ATTR,
        reading: `Following Japan’s December 7, 1941 strike on Pearl Harbor, Americans mobilized across coastlines and prairies—women welded Liberty ships as Rosie the Riveter while Navajo Code Talkers transmitted unbreakable messages across Pacific islands at Midway, Iwo Jima, and Okinawa before Japan’s 1945 surrender launched the nuclear age and the United Nations.`,
        principles: [
          {
            id: 'p-g7-soc-ww2-pac',
            title: 'Pearl Harbor, Home Front & Pacific',
            standard: 'C3.D2.His.1.6-8',
            summary: 'Connect Pearl Harbor, Home Front industrial effort, and Pacific turning points.',
            bank: G7_SOC_BANKS.wwii,
          },
        ],
      },
      {
        id: 'g7-soc-u6-test',
        unitId: 'g7-soc-u6',
        title: 'Unit 5–6 Checkpoint: World War II',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review WWII Chapters, U.S. History Vol. 2',
        videoUrl: U_US_TG,
        videoTitle: 'CKHG Assessment: World War II',
        attribution: CKHG_G7_ATTR,
        reading: 'Checkpoint checking 1939 outbreak, Pearl Harbor, D-Day Normandy invasion, and Home Front mobilization.',
        principles: [
          {
            id: 'p-g7-soc-u6-t',
            title: 'World War II Mastery',
            standard: 'C3.D2.His.14.6-8',
            summary: 'Synthesize European and Pacific campaigns and wartime Home Front contributions.',
            bank: G7_SOC_BANKS.wwii,
          },
        ],
      },
    ],
  },
  {
    id: 'g7-soc-u7',
    title: 'Unit 7: Geography of the United States & Primary Source Capstone (CKHG)',
    standards: ['C3.D2.Geo.2.6-8', 'C3.D2.His.11.6-8'],
    lessons: [
      {
        id: 'g7-soc-u7-l1',
        unitId: 'g7-soc-u7',
        title: 'Lesson 1: U.S. Physical Regions, Waterways & Primary Source Evaluation',
        kind: 'lesson',
        partOf: 'CKHG Geography & Capstone',
        estimatedMinutes: 15,
        readerRef: 'Read Geography of the United States Reader & Source Guide',
        videoUrl: U_US_GEO,
        videoTitle: 'CKHG: U.S. Geographic Regions & Historical Sources',
        attribution: CKHG_G7_ATTR,
        reading: `From Appalachian ridges across the Mississippi-Missouri agricultural heartland to arid Rockies and Pacific ports, U.S. geography directly shaped wartime logistics, industrial cities, and regional identity. Historians pair physical maps cleanly with firsthand primary letters and photographs to reconstruct modern memory accurately.`,
        principles: [
          {
            id: 'p-g7-soc-gc',
            title: 'U.S. Geography & Primary Source Inquiry',
            standard: 'C3.D2.Geo.2.6-8',
            summary: 'Map major US watersheds and evaluate historical primary sources rigorously.',
            bank: G7_SOC_BANKS.geographyCapstone,
          },
        ],
      },
    ],
  },
  {
    id: 'g7-soc-u8',
    title: 'Unit 8: Explore — 20th-Century Archives & Battlefields',
    kind: 'explore',
    standards: ['C3.D2.Explore'],
    lessons: [],
    exploreItems: [
      {
        id: 'g7-soc-exp-1',
        title: 'National Archives: WWII Posters & Founding Charters',
        type: 'reading',
        description: 'Inspect wartime mobilization posters, Executive proclamations, and historic documents.',
        url: 'https://museum.archives.gov/',
        estimatedMinutes: 20,
        requiresParentPin: false,
      },
      {
        id: 'g7-soc-exp-2',
        title: 'Library of Congress: 1920s–1940s Photo & Newspaper Collections',
        type: 'reading',
        description: 'Browse Great Depression Dust Bowl photographs and New Deal oral histories.',
        url: 'https://www.loc.gov',
        estimatedMinutes: 20,
        requiresParentPin: false,
      },
      {
        id: 'g7-soc-exp-3',
        title: 'American Battlefield Trust: Modern Conflict Interactive Maps',
        type: 'simulation',
        description: 'Trace terrain and strategic turning points on interactive historical campaign maps.',
        url: 'https://www.battlefields.org',
        estimatedMinutes: 20,
        requiresParentPin: false,
      },
    ],
  },
  {
    id: 'g7-soc-u9',
    title: 'Unit 9: Teacher Resources (CKHG Grade 7)',
    kind: 'teacher_resources',
    standards: ['C3.D2.Teacher'],
    lessons: [],
    resources: [
      {
        id: 'g7-soc-res-pacing',
        title: 'Grade 7 Modern World & U.S. History 36-Week Pacing Guide',
        kind: 'pacing_guide',
        description: 'Mirrors the Grade 7 Hybrid Schedule Pacing Windows from 1898 through WWII and U.S. Geography.',
        body: `## CKHG Grade 7 Pacing Guide (36 Weeks)

- **Weeks 1–5**: Unit 1 — America Becomes a World Power
- **Weeks 6–9**: Unit 2 — World War I (Q1 Review)
- **Weeks 10–14**: Unit 3 — The Russian Revolution
- **Weeks 15–18**: Unit 4 — America from the Twenties to the New Deal (Midterm Check)
- **Weeks 19–23**: Unit 5 — World War II: Origins & European Theater
- **Weeks 24–27**: Unit 6 — World War II: Pacific Theater & Aftermath (Q3 Review)
- **Weeks 28–36**: Unit 7 — Geography of the United States & Primary Source Capstone`,
      },
    ],
  },
]
