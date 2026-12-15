import { Unit } from '../../../types'
import { G8_CKLA_BANKS } from './banks'

export const CKLA_G8_ATTR =
  'Adapted from Core Knowledge Language Arts (CKLA) Grade 8 (CC BY-NC-SA 4.0), Core Knowledge Foundation.'

const U_G8_ELA = 'https://www.coreknowledge.org/product/online-course-grade-8-language-arts/'
const U_FRANK = 'https://www.coreknowledge.org/free-resource/frankenstein/'

export const G8_CKLA_UNITS: Unit[] = [
  {
    id: 'g8-ckla-u1',
    title: 'Unit 1: Us, in Progress — Short Fiction & Identity (CKLA)',
    standards: ['RL.8.1', 'RL.8.3'],
    lessons: [
      {
        id: 'g8-ckla-u1-l1',
        unitId: 'g8-ckla-u1',
        title: 'Lesson 1: Cultural Heritage, Voice & Turning Points',
        kind: 'lesson',
        partOf: 'CKLA Grade 8 Unit 1',
        estimatedMinutes: 15,
        readerRef: 'Read Us, in Progress (Lulu Delacre)',
        videoUrl: U_G8_ELA,
        videoTitle: 'CKLA Grade 8: Us, in Progress Short Stories',
        attribution: CKLA_G8_ATTR,
        keyVocabulary: [
          { term: 'Narrative Voice', definition: 'Distinct diction, cadence, and worldview revealing a speaker’s personality.' },
          { term: 'Subtext', definition: 'Unspoken tension or meaning humming quietly beneath polite conversation.' },
          { term: 'Dialogue Propulsion', definition: 'Spoken lines pushing characters toward crucial decisions and turning points.' },
        ],
        reading: `Lulu Delacre’s Us, in Progress gathers twelve poignant stories centered on young Latinos balancing family expectations, neighborhood pride, and hopeful dreams for tomorrow. Studying subtle subtext and authentic dialogue prepares eighth graders for nuanced close reading.`,
        principles: [
          {
            id: 'p-g8-ckla-fg-1',
            title: 'Contemporary Short Fiction Craft',
            standard: 'RL.8.3',
            summary: 'Trace how dialogue, family setting, and subtext reveal character growth.',
            bank: G8_CKLA_BANKS.fictionGothic,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-ckla-u2',
    title: 'Unit 2: Frankenstein — Science, Ambition & Frame Narrative (CKLA)',
    standards: ['RL.8.2', 'RL.8.6'],
    lessons: [
      {
        id: 'g8-ckla-u2-l1',
        unitId: 'g8-ckla-u2',
        title: 'Lesson 1: Nested Narrators & Ethics of Creation',
        kind: 'lesson',
        partOf: 'CKLA Grade 8 Unit 2',
        estimatedMinutes: 15,
        readerRef: 'Read Frankenstein (Mary Shelley)',
        videoUrl: U_FRANK,
        videoTitle: 'Core Knowledge: Mary Shelley’s Frankenstein Unit',
        attribution: CKLA_G8_ATTR,
        keyVocabulary: [
          { term: 'Frame Narrative', definition: 'Outer story (Captain Walton’s letters) enclosing inner confessions.' },
          { term: 'Hubris', definition: 'Dangerous overconfidence blinding a thinker to moral limits and consequences.' },
          { term: 'Gothic Atmosphere', definition: 'Shadowy storms, glaciers, and isolation mirroring inner psychological dread.' },
        ],
        reading: `Written when Mary Shelley was barely nineteen, Frankenstein endures because its horror grows from human neglect rather than monsters alone. Wrapped inside Captain Walton’s Arctic letters, Victor Frankenstein’s confession clashes against the eloquent, heartbreaking plea of his abandoned Creature—asking readers who truly showed humanity.`,
        principles: [
          {
            id: 'p-g8-ckla-fg-2',
            title: 'Frame Narrative & Moral Responsibility',
            standard: 'RL.8.6',
            summary: 'Evaluate shifting reliability across Shelley’s nested narrators and ethical themes.',
            bank: G8_CKLA_BANKS.fictionGothic,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-ckla-u3',
    title: 'Unit 3: Narrative of the Life of Frederick Douglass (CKLA)',
    standards: ['RI.8.2', 'RI.8.6'],
    lessons: [
      {
        id: 'g8-ckla-u3-l1',
        unitId: 'g8-ckla-u3',
        title: 'Lesson 1: Literacy, Abolition & Rhetorical Mastery',
        kind: 'lesson',
        partOf: 'CKLA Grade 8 Unit 3',
        estimatedMinutes: 15,
        readerRef: 'Read Narrative of the Life of Frederick Douglass',
        videoUrl: U_G8_ELA,
        videoTitle: 'CKLA Grade 8: Narrative of Frederick Douglass',
        attribution: CKLA_G8_ATTR,
        reading: `Published in 1845, Frederick Douglass’s autobiography shattered pro-slavery myths through razor-sharp clarity, unforgettable sensory witness, and fierce moral logic. When Douglass taught himself to read in Baltimore, he realized knowledge and public voice were the sharpest tools to fight bondage.`,
        principles: [
          {
            id: 'p-g8-ckla-rv-1',
            title: 'Rhetorical Autobiography & Evidence',
            standard: 'RI.8.6',
            summary: 'Analyze Douglass’s purposeful word choice, irony, and moral argumentation.',
            bank: G8_CKLA_BANKS.rhetoricVoice,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-ckla-u4',
    title: 'Unit 4: The Genius of the Harlem Renaissance (CKLA)',
    standards: ['RL.8.4', 'RI.8.3'],
    lessons: [
      {
        id: 'g8-ckla-u4-l1',
        unitId: 'g8-ckla-u4',
        title: 'Lesson 1: Langston Hughes, Countee Cullen & Jazz Modernism',
        kind: 'lesson',
        partOf: 'CKLA Grade 8 Unit 4',
        estimatedMinutes: 15,
        readerRef: 'Read The Genius of the Harlem Renaissance Anthology',
        videoUrl: U_G8_ELA,
        videoTitle: 'CKLA Grade 8: Harlem Renaissance Literature',
        attribution: CKLA_G8_ATTR,
        reading: `Across 1920s–1930s Harlem, writers and thinkers—including Langston Hughes, Zora Neale Hurston, and Countee Cullen—blended blues cadences, classical sonnets, and bold essays to celebrate Black heritage and challenge segregation with artistic brilliance.`,
        principles: [
          {
            id: 'p-g8-ckla-rv-2',
            title: 'Harlem Renaissance Voice & Modernism',
            standard: 'RL.8.4',
            summary: 'Explore poetic rhythm, allusion, and cultural renewal in the Harlem Renaissance.',
            bank: G8_CKLA_BANKS.rhetoricVoice,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-ckla-u5',
    title: 'Unit 5: A More Perfect Union — Founding Texts & Argument (CKLA)',
    standards: ['RI.8.8', 'RI.8.9', 'W.8.1'],
    lessons: [
      {
        id: 'g8-ckla-u5-l1',
        unitId: 'g8-ckla-u5',
        title: 'Lesson 1: Ethos, Pathos, Logos & Constitutional Oratory',
        kind: 'lesson',
        partOf: 'CKLA Grade 8 Unit 5',
        estimatedMinutes: 15,
        readerRef: 'Read A More Perfect Union: Founding & Civil Rights Speeches',
        videoUrl: U_G8_ELA,
        videoTitle: 'CKLA Grade 8: A More Perfect Union',
        attribution: CKLA_G8_ATTR,
        reading: `From Lincoln at Gettysburg to Martin Luther King Jr. in Washington, landmark speeches invoke shared founding promises ("all men are created equal") using measured ethos (credibility), pathos (empathy), and logos (reasoned proof) to summon conscience forward.`,
        principles: [
          {
            id: 'p-g8-ckla-rv-3',
            title: 'Founding Oratory & Logical Appeals',
            standard: 'RI.8.8',
            summary: 'Evaluate ethos, logos, pathos, and reasoning in foundational American arguments.',
            bank: G8_CKLA_BANKS.rhetoricVoice,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-ckla-u6',
    title: 'Unit 6: Twelfth Night — Comedy, Disguise & Active Style (CKLA)',
    standards: ['RL.8.5', 'L.8.1'],
    lessons: [
      {
        id: 'g8-ckla-u6-l1',
        unitId: 'g8-ckla-u6',
        title: 'Lesson 1: Shakespearean Comedy, Wit & Verb Voice',
        kind: 'lesson',
        partOf: 'CKLA Grade 8 Unit 6',
        estimatedMinutes: 15,
        readerRef: 'Read Twelfth Night (Shakespeare)',
        videoUrl: U_G8_ELA,
        videoTitle: 'CKLA Grade 8: Twelfth Night',
        attribution: CKLA_G8_ATTR,
        reading: `Shipwrecked in Illyria, resourceful Viola disguises herself as Cesario—unleashing playful dramatic irony when everyone knows secrets the characters overlook! Pair Twelfth Night’s sparkling wit with crisp active verb choice and verbals (gerunds, participles, infinitives) in essays.`,
        principles: [
          {
            id: 'p-g8-ckla-sc-1',
            title: 'Comedy Craft & Active Grammar',
            standard: 'L.8.1',
            summary: 'Analyze dramatic irony in Twelfth Night and revise passive prose into active voice.',
            bank: G8_CKLA_BANKS.shakespeareCapstone,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-ckla-u7',
    title: 'Unit 7: Realms of Gold, Vol. 3 — Classic Poetry & Prose (CKLA)',
    standards: ['RL.8.4', 'W.8.2'],
    lessons: [
      {
        id: 'g8-ckla-u7-l1',
        unitId: 'g8-ckla-u7',
        title: 'Lesson 1: Imagery, Satire & Extended Symbolism',
        kind: 'lesson',
        partOf: 'CKLA Grade 8 Unit 7',
        estimatedMinutes: 15,
        readerRef: 'Read Realms of Gold, Volume 3 Anthology',
        videoUrl: U_G8_ELA,
        videoTitle: 'CKLA Grade 8: Realms of Gold Vol. 3',
        attribution: CKLA_G8_ATTR,
        reading: `Realms of Gold, Volume 3 prepares rising ninth graders for high-school humanities through poems by William Wordsworth, Maya Angelou, and John Keats alongside taut short fiction and classic satirical essays.`,
        principles: [
          {
            id: 'p-g8-ckla-sc-2',
            title: 'Symbolism, Imagery & Style',
            standard: 'RL.8.4',
            summary: 'Examine symbolism, active verb voice, and cohesive formal prose style.',
            bank: G8_CKLA_BANKS.shakespeareCapstone,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-ckla-u8',
    title: 'Unit 8: High-School Readiness Research Paper & Defense (CKLA)',
    standards: ['W.8.7', 'W.8.8', 'SL.8.4'],
    lessons: [
      {
        id: 'g8-ckla-u8-l1',
        unitId: 'g8-ckla-u8',
        title: 'Lesson 1: Research Synthesis, Counterclaims & Oral Defense',
        kind: 'lesson',
        partOf: 'CKLA Grade 8 Capstone',
        estimatedMinutes: 15,
        readerRef: 'CKLA Grade 8 Research & Defense Guide',
        videoUrl: U_G8_ELA,
        videoTitle: 'CKLA Grade 8: Capstone Research Defense',
        attribution: CKLA_G8_ATTR,
        reading: `Middle school writing culminates in an independent thesis-driven research paper supported by peer-reviewed sources, formal citations, and poised answers to live counterquestions during an oral defense.`,
        principles: [
          {
            id: 'p-g8-ckla-sc-3',
            title: 'Research & Oral Defense Readiness',
            standard: 'SL.8.4',
            summary: 'Defend multi-source research claims clearly with formal evidence and poise.',
            bank: G8_CKLA_BANKS.shakespeareCapstone,
          },
        ],
      },
      {
        id: 'g8-ckla-u8-test',
        unitId: 'g8-ckla-u8',
        title: 'Course Review: Grade 8 CKLA Literature, Rhetoric & Research',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review All CKLA Grade 8 Units',
        videoUrl: U_G8_ELA,
        videoTitle: 'CKLA Grade 8 Cumulative Review',
        attribution: CKLA_G8_ATTR,
        reading: 'Cumulative checkpoint covering Frankenstein, Frederick Douglass, Harlem Renaissance, A More Perfect Union, Twelfth Night, and capstone defense.',
        principles: [
          {
            id: 'p-g8-ckla-u8-t1',
            title: 'Narrative & Rhetoric',
            standard: 'RL.8.6',
            summary: 'Analyze frame narrative, Douglass’s rhetoric, and literary perspective.',
            bank: G8_CKLA_BANKS.rhetoricVoice,
          },
          {
            id: 'p-g8-ckla-u8-t2',
            title: 'Drama, Style & Defense',
            standard: 'SL.8.4',
            summary: 'Apply Shakespearean irony, active syntax, and scholarly research defense.',
            bank: G8_CKLA_BANKS.shakespeareCapstone,
          },
        ],
      },
    ],
  },
  {
    id: 'g8-ckla-explore',
    title: 'Unit 9: Explore — Rhetoric, Literature & Primary Archives',
    kind: 'explore',
    standards: ['SL.8.1'],
    lessons: [],
    exploreItems: [
      {
        id: 'exp-g8-ckla-1',
        title: 'Library of Congress: Frederick Douglass Papers',
        type: 'reading',
        description: 'Explore digitized letters, speeches, and editions from Frederick Douglass’s abolitionist career.',
        url: 'https://www.loc.gov',
        estimatedMinutes: 15,
        requiresParentPin: false,
      },
      {
        id: 'exp-g8-ckla-2',
        title: 'National Archives: Charters of Freedom & Civil Rights',
        type: 'reading',
        description: 'Inspect original founding texts informing A More Perfect Union rhetorical analysis.',
        url: 'https://museum.archives.gov/',
        estimatedMinutes: 15,
        requiresParentPin: false,
      },
      {
        id: 'exp-g8-ckla-3',
        title: 'Core Knowledge: Frankenstein & Grade 8 Literature',
        type: 'reading',
        description: 'Access Core Knowledge Foundation study guides and activity materials for Grade 8 Language Arts.',
        url: U_FRANK,
        estimatedMinutes: 15,
        requiresParentPin: false,
      },
    ],
  },
  {
    id: 'g8-ckla-teacher',
    title: 'Unit 10: Teacher Resources (CKLA Grade 8)',
    kind: 'teacher_resources',
    standards: ['Teacher Reference'],
    lessons: [],
    resources: [
      {
        id: 'tr-g8-ckla-pacing',
        title: 'Grade 8 CKLA Hybrid 36-Week Sequence',
        kind: 'pacing_guide',
        description: 'Coordinates M/T/Th/F CKLA classics & rhetoric with Wednesday Khan Academy Grade 8 Reading & Vocabulary.',
        body: `### Grade 8 CKLA + Khan Hybrid Sequence
- **Weeks 1–5**: Unit 1 — Us, in Progress (Short Fiction) + W: Khan Reading
- **Weeks 6–9**: Unit 2 — Frankenstein (Mary Shelley — Literary Analysis)
- **Weeks 10–14**: Unit 3 — Narrative of the Life of Frederick Douglass (Rhetoric)
- **Weeks 15–18**: Unit 4 — The Genius of the Harlem Renaissance
- **Weeks 19–23**: Unit 5 — A More Perfect Union (Founding Documents & Argument)
- **Weeks 24–27**: Unit 6 — Twelfth Night (Shakespeare Comedy & Analysis)
- **Weeks 28–32**: Unit 7 — Realms of Gold, Vol. 3 (Classic Poetry & Prose)
- **Weeks 33–36**: Unit 8 — High-School Readiness Research Paper & Defense`,
      },
    ],
  },
]
