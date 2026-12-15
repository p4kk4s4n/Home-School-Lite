import { Unit } from '../../../types'
import { G7_SOC_BANKS } from './banks'

export const CKHG_G7_ATTR =
  'Adapted from Core Knowledge History and Geography (CKHG): A History of the United States Vol. 2 & World History (CC BY-NC-SA 4.0), Core Knowledge Foundation.'

const U_US_VOL2 =
  'https://www.coreknowledge.org/product/a-history-of-the-united-states-volume-2-modern-times-late-1800s-to-the-2000s-ckhg-student-reader/'
const U_US_HUB = 'https://www.coreknowledge.org/free-resource/ckhg-a-history-of-the-united-states/'
const U_WORLD_HUB = 'https://www.coreknowledge.org/free-resource/world-history/'

export const G7_SOCIAL_UNITS_A: Unit[] = [
  {
    id: 'g7-soc-u1',
    title: 'Unit 1: America Becomes a World Power (CKHG)',
    standards: ['C3.D2.His.1.6-8', 'C3.D2.Geo.4.6-8'],
    lessons: [
      {
        id: 'g7-soc-u1-l1',
        unitId: 'g7-soc-u1',
        title: 'Lesson 1: 1898, Panama Canal & Rising Global Reach',
        kind: 'lesson',
        partOf: 'CKHG US History Vol. 2, Chapter 1',
        estimatedMinutes: 15,
        readerRef: 'Read Chapter 1, U.S. History Vol. 2 Reader',
        videoUrl: U_US_VOL2,
        videoTitle: 'CKHG Grade 7: America Becomes a World Power',
        attribution: CKHG_G7_ATTR,
        keyVocabulary: [
          { term: 'Imperialism Debate', definition: 'Clash over whether a democratic republic should govern overseas territories.' },
          { term: 'Panama Canal', definition: 'Massive lock waterway linking Atlantic and Pacific oceans across Central America.' },
          { term: 'Open Door Policy', definition: 'Diplomatic effort seeking equal trading access across coastal China ports.' },
        ],
        reading: `As the twentieth century dawned, the United States had stretched from Atlantic docks to Pacific horizons. Victory in the 1898 Spanish-American War brought Puerto Rico, Guam, and the Philippines under U.S. oversight, sparking sharp debate between expansionists and anti-imperialists over American ideals.

Completed in 1914 through feats of medicine and lock engineering, the Panama Canal transformed global shipping overnight—letting merchant freighters and naval vessels pass swiftly between ocean coasts without rounding dangerous Cape Horn.`,
        principles: [
          {
            id: 'p-g7-soc-wp-1',
            title: 'Turn-of-Century Expansion & Panama Canal',
            standard: 'C3.D2.His.1.6-8',
            summary: 'Analyze US overseas expansion after 1898 and global trade impacts of the Panama Canal.',
            bank: G7_SOC_BANKS.worldPowerWwi,
          },
        ],
      },
    ],
  },
  {
    id: 'g7-soc-u2',
    title: 'Unit 2: World War I (CKHG)',
    standards: ['C3.D2.His.14.6-8', 'C3.D2.Civ.10.6-8'],
    lessons: [
      {
        id: 'g7-soc-u2-l1',
        unitId: 'g7-soc-u2',
        title: 'Lesson 1: Trench Warfare, U.S. Entry & Fourteen Points',
        kind: 'lesson',
        partOf: 'CKHG US History Vol. 2, Chapter 2',
        estimatedMinutes: 15,
        readerRef: 'Read World War I Chapters, U.S. History Vol. 2 Reader',
        videoUrl: U_WORLD_HUB,
        videoTitle: 'CKHG: World War I & Wilson’s Fourteen Points',
        attribution: CKHG_G7_ATTR,
        keyVocabulary: [
          { term: 'Trench Warfare', definition: 'Brutal stalemate across muddy fortified ditches armed with machine guns and gas.' },
          { term: 'Zimmermann Telegram', definition: '1917 intercepted note urging Mexico to ally with Germany against the US.' },
          { term: 'League of Nations', definition: 'International diplomatic body proposed after 1918 to settle disputes peacefully.' },
        ],
        reading: `Tangled European alliances exploded in 1914 into industrial trench warfare stretching across France and Belgium. Though President Woodrow Wilson urged neutrality at first, German unrestricted submarine warfare sinking civilian liners like the Lusitania and the secret 1917 Zimmermann Telegram pushed the United States into the Allied side.

After Armistice Day on November 11, 1918, Wilson championed a League of Nations at Versailles, though Senate skepticism kept the United States outside the new peacekeeping body.`,
        principles: [
          {
            id: 'p-g7-soc-ww1',
            title: 'Causes & Aftermath of World War I',
            standard: 'C3.D2.His.14.6-8',
            summary: 'Trace US neutrality, 1917 entry triggers, and post-war peace debates.',
            bank: G7_SOC_BANKS.worldPowerWwi,
          },
        ],
      },
      {
        id: 'g7-soc-u2-test',
        unitId: 'g7-soc-u2',
        title: 'Unit 1–2 Checkpoint: World Power & World War I',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review Units 1–2, U.S. History Vol. 2',
        videoUrl: U_US_VOL2,
        videoTitle: 'CKHG Assessment: World Power & WWI',
        attribution: CKHG_G7_ATTR,
        reading: 'Checkpoint assessing 1898 expansion, the Panama Canal, 1917 US entry triggers, and Wilson’s League of Nations.',
        principles: [
          {
            id: 'p-g7-soc-u2-t',
            title: 'Early 20th-Century Diplomacy',
            standard: 'C3.D2.His.1.6-8',
            summary: 'Synthesize turning points from 1898 through the 1919 Treaty of Versailles.',
            bank: G7_SOC_BANKS.worldPowerWwi,
          },
        ],
      },
    ],
  },
  {
    id: 'g7-soc-u3',
    title: 'Unit 3: The Russian Revolution (CKHG)',
    standards: ['C3.D2.His.2.6-8'],
    lessons: [
      {
        id: 'g7-soc-u3-l1',
        unitId: 'g7-soc-u3',
        title: 'Lesson 1: Fall of the Romanovs, Lenin & the Soviet Union',
        kind: 'lesson',
        partOf: 'CKHG World History, Russian Revolution',
        estimatedMinutes: 15,
        readerRef: 'Read Russian Revolution Chapters, World History Vol. 2',
        videoUrl: U_WORLD_HUB,
        videoTitle: 'CKHG: 1917 Russian Revolution & Rise of the USSR',
        attribution: CKHG_G7_ATTR,
        reading: `Exhausted by World War I shortages, hungry factories, and Czar Nicholas II’s rigid autocracy, Russia erupted in twin 1917 revolutions. By October, Vladimir Lenin’s Bolsheviks seized Petrograd, withdrew from the war, and consolidated state-controlled communist rule across the newly formed Soviet Union.`,
        principles: [
          {
            id: 'p-g7-soc-rus',
            title: '1917 Revolution & Soviet State',
            standard: 'C3.D2.His.2.6-8',
            summary: 'Identify causes of czarist collapse and how Bolshevik rule reshaped Eurasia.',
            bank: G7_SOC_BANKS.russianRevTwenties,
          },
        ],
      },
    ],
  },
  {
    id: 'g7-soc-u4',
    title: 'Unit 4: America from the Twenties to the New Deal (CKHG)',
    standards: ['C3.D2.Eco.1.6-8', 'C3.D2.His.4.6-8'],
    lessons: [
      {
        id: 'g7-soc-u4-l1',
        unitId: 'g7-soc-u4',
        title: 'Lesson 1: Harlem Renaissance, 1929 Crash & FDR’s New Deal',
        kind: 'lesson',
        partOf: 'CKHG US History Vol. 2, Chapters 3–5',
        estimatedMinutes: 15,
        readerRef: 'Read Roaring Twenties & New Deal Chapters, U.S. History Vol. 2',
        videoUrl: U_US_HUB,
        videoTitle: 'CKHG: Twenties Culture, Great Depression & New Deal',
        attribution: CKHG_G7_ATTR,
        keyVocabulary: [
          { term: 'Harlem Renaissance', definition: 'Vibrant 1920s flowering of Black literature, jazz, and visual art in New York.' },
          { term: 'Great Depression', definition: 'Severe 1930s economic collapse marked by bank failures and high unemployment.' },
          { term: 'New Deal', definition: 'FDR’s slate of federal jobs, banking insurance (FDIC), and Social Security.' },
        ],
        reading: `Model T automobiles, radio broadcasts, and New York’s dazzling Harlem Renaissance energized the 1920s—until October 1929’s Wall Street stock crash unraveled credit, farms, and jobs into the Great Depression.

Taking office in 1933, Franklin D. Roosevelt reassured families via fireside chats and launched the New Deal: putting youth and artisans to work in CCC and WPA projects while insuring savings and launching Social Security.`,
        principles: [
          {
            id: 'p-g7-soc-nd',
            title: 'Boom, Crash & Federal Recovery',
            standard: 'C3.D2.Eco.1.6-8',
            summary: 'Connect 1920s cultural vitality, 1929 market collapse, and New Deal institutions.',
            bank: G7_SOC_BANKS.russianRevTwenties,
          },
        ],
      },
      {
        id: 'g7-soc-u4-test',
        unitId: 'g7-soc-u4',
        title: 'Unit 3–4 Checkpoint: Revolutions, Twenties & New Deal',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review Units 3–4',
        videoUrl: U_US_VOL2,
        videoTitle: 'CKHG Assessment: Interwar Era',
        attribution: CKHG_G7_ATTR,
        reading: 'Checkpoint assessing 1917 Russia, Harlem Renaissance, 1929 Wall Street crash, and New Deal relief.',
        principles: [
          {
            id: 'p-g7-soc-u4-t',
            title: 'Interwar Turning Points',
            standard: 'C3.D2.His.4.6-8',
            summary: 'Synthesize interwar ideological, cultural, and economic transformations.',
            bank: G7_SOC_BANKS.russianRevTwenties,
          },
        ],
      },
    ],
  },
]
