import { Unit } from '../../../types'
import { G7_CKLA_BANKS } from './banks'

export const CKLA_G7_ATTR =
  'Adapted from Core Knowledge Language Arts (CKLA) Grade 7 (CC BY-NC-SA 4.0), Core Knowledge Foundation.'

const U_G7_ELA = 'https://www.coreknowledge.org/product/online-course-grade-7-language-arts/'
const U_G7_CALL = 'https://www.coreknowledge.org/wp-content/uploads/2016/11/LIFES-LESSONS-SURVIVAL-OF-THE-FITTEST.pdf'

export const G7_CKLA_UNITS: Unit[] = [
  {
    id: 'g7-ckla-u1',
    title: 'Unit 1: Hello, Universe — Perspective & Theme (CKLA)',
    standards: ['RL.7.2', 'RL.7.3'],
    lessons: [
      {
        id: 'g7-ckla-u1-l1',
        unitId: 'g7-ckla-u1',
        title: 'Lesson 1: Alternating Narrators & Character Empathy',
        kind: 'lesson',
        partOf: 'CKLA Grade 7 Unit 1',
        estimatedMinutes: 15,
        readerRef: 'Read Hello, Universe (Erin Entrada Kelly)',
        videoUrl: U_G7_ELA,
        videoTitle: 'CKLA Grade 7: Hello, Universe',
        attribution: CKLA_G7_ATTR,
        keyVocabulary: [
          { term: 'Multiple Perspectives', definition: 'Telling intersecting events through several distinct character voices.' },
          { term: 'Theme', definition: 'Central insight about friendship, courage, or belonging emerging across events.' },
          { term: 'Inference', definition: 'Reasoned conclusion combining subtle story clues with background knowledge.' },
        ],
        reading: `Erin Entrada Kelly’s Newbery-winning Hello, Universe braids four middle-school voices—shy Virgil, sharp-tongued Valencia, proud Chet, and watchful Kaori—across one scorching summer afternoon. By watching the same small choices from four angles, readers learn how lonely assumptions melt when friends step forward bravely.`,
        principles: [
          {
            id: 'p-g7-ckla-nc-1',
            title: 'Perspective & Theme Analysis',
            standard: 'RL.7.3',
            summary: 'Trace how alternating perspectives shape conflict, empathy, and theme.',
            bank: G7_CKLA_BANKS.novelCraft,
          },
        ],
      },
    ],
  },
  {
    id: 'g7-ckla-u2',
    title: 'Unit 2: The Call of the Wild — Setting & Survival (CKLA)',
    standards: ['RL.7.1', 'RL.7.3', 'W.7.1'],
    lessons: [
      {
        id: 'g7-ckla-u2-l1',
        unitId: 'g7-ckla-u2',
        title: 'Lesson 1: Setting Conflict & Literary Analysis Essays',
        kind: 'lesson',
        partOf: 'CKLA Grade 7 Unit 2',
        estimatedMinutes: 15,
        readerRef: 'Read The Call of the Wild (Jack London)',
        videoUrl: U_G7_CALL,
        videoTitle: 'Core Knowledge: The Call of the Wild Survival Unit',
        attribution: CKLA_G7_ATTR,
        reading: `Torn from sunny California comfort into the freezing 1897 Klondike Gold Rush, Buck survives only by adapting quickly to icy trails, fierce rivals, and patient partnership with John Thornton. Use Jack London’s vivid setting details to move beyond mere plot summary into sharp literary analysis arguments.`,
        principles: [
          {
            id: 'p-g7-ckla-nc-2',
            title: 'Setting & Literary Thesis Craft',
            standard: 'RL.7.1',
            summary: 'Connect harsh environment details to character evolution and thesis arguments.',
            bank: G7_CKLA_BANKS.novelCraft,
          },
        ],
      },
    ],
  },
  {
    id: 'g7-ckla-u3',
    title: 'Unit 3: The Tempest — Shakespearean Drama & Rhetoric (CKLA)',
    standards: ['RL.7.5', 'SL.7.3'],
    lessons: [
      {
        id: 'g7-ckla-u3-l1',
        unitId: 'g7-ckla-u3',
        title: 'Lesson 1: Storm Imagery, Power & Mercy Onstage',
        kind: 'lesson',
        partOf: 'CKLA Grade 7 Unit 3',
        estimatedMinutes: 15,
        readerRef: 'Read The Tempest (Shakespeare)',
        videoUrl: U_G7_ELA,
        videoTitle: 'CKLA Grade 7: The Tempest',
        attribution: CKLA_G7_ATTR,
        reading: `Set on an enchanted island, The Tempest opens with a fierce storm summoned by exiled wizard Prospero to strand his treacherous brother. Yet over five playful, reflective acts, Shakespeare shows how choosing mercy and reconciliation over revenge frees ruler and servants alike.`,
        principles: [
          {
            id: 'p-g7-ckla-dg-1',
            title: 'Dramatic Conflict & Reconciliation',
            standard: 'RL.7.5',
            summary: 'Analyze Prospero’s rhetoric, island power dynamics, and themes of forgiveness.',
            bank: G7_CKLA_BANKS.dramaGothic,
          },
        ],
      },
    ],
  },
  {
    id: 'g7-ckla-u4',
    title: 'Unit 4: Strange Case of Dr. Jekyll and Mr. Hyde (CKLA)',
    standards: ['RL.7.3', 'L.7.3'],
    lessons: [
      {
        id: 'g7-ckla-u4-l1',
        unitId: 'g7-ckla-u4',
        title: 'Lesson 1: Gothic Mystery, Duality & Syntax Rhythm',
        kind: 'lesson',
        partOf: 'CKLA Grade 7 Unit 4',
        estimatedMinutes: 15,
        readerRef: 'Read Strange Case of Dr. Jekyll and Mr. Hyde (Stevenson)',
        videoUrl: U_G7_ELA,
        videoTitle: 'CKLA Grade 7: Dr. Jekyll and Mr. Hyde',
        attribution: CKLA_G7_ATTR,
        reading: `Through foggy Victorian alleyways and lawyer Utterson’s puzzled clues, Robert Louis Stevenson crafts an enduring allegory of human duality—what happens when someone tries separating respected duty from selfish impulse. Notice how varied sentence syntax heightens mystery and dread.`,
        principles: [
          {
            id: 'p-g7-ckla-dg-2',
            title: 'Gothic Allegory & Sentence Syntax',
            standard: 'L.7.3',
            summary: 'Examine symbolism of duality and purposeful sentence variety.',
            bank: G7_CKLA_BANKS.dramaGothic,
          },
        ],
      },
    ],
  },
  {
    id: 'g7-ckla-u5',
    title: 'Unit 5: The Time Machine — Speculative Fiction & Argument (CKLA)',
    standards: ['RL.7.2', 'W.7.1'],
    lessons: [
      {
        id: 'g7-ckla-u5-l1',
        unitId: 'g7-ckla-u5',
        title: 'Lesson 1: Speculative Worlds & Social Critique',
        kind: 'lesson',
        partOf: 'CKLA Grade 7 Unit 5',
        estimatedMinutes: 15,
        readerRef: 'Read The Time Machine (H.G. Wells)',
        videoUrl: U_G7_ELA,
        videoTitle: 'CKLA Grade 7: The Time Machine',
        attribution: CKLA_G7_ATTR,
        reading: `When H.G. Wells’s Time Traveller journeys to year 802,701, he meets sunlit Eloi and subterranean Morlocks—a haunting parable warning readers about nineteenth-century social division. Speculative fiction tests "what if?" ideas to examine real human society.`,
        principles: [
          {
            id: 'p-g7-ckla-sn-1',
            title: 'Speculative Warning & Argument',
            standard: 'RL.7.2',
            summary: 'Identify how science fiction frames social critique and reasoned claims.',
            bank: G7_CKLA_BANKS.speculativeNonfiction,
          },
        ],
      },
    ],
  },
  {
    id: 'g7-ckla-u6',
    title: 'Unit 6: Anne Frank’s Tales from the Secret Annex (CKLA)',
    standards: ['RI.7.1', 'RI.7.6'],
    lessons: [
      {
        id: 'g7-ckla-u6-l1',
        unitId: 'g7-ckla-u6',
        title: 'Lesson 1: Voice, Witness & Moral Courage in Nonfiction',
        kind: 'lesson',
        partOf: 'CKLA Grade 7 Unit 6',
        estimatedMinutes: 15,
        readerRef: 'Read Anne Frank’s Tales from the Secret Annex',
        videoUrl: U_G7_ELA,
        videoTitle: 'CKLA Grade 7: Anne Frank’s Tales from the Secret Annex',
        attribution: CKLA_G7_ATTR,
        reading: `Hidden in Amsterdam during the Holocaust, Anne Frank wrote perceptive essays, fables, and reflections filled with wit, longing for nature, and stubborn belief in human dignity. Her voice reminds readers how primary memoirs preserve personal humanity amid injustice.`,
        principles: [
          {
            id: 'p-g7-ckla-sn-2',
            title: 'Primary Voice & Craft',
            standard: 'RI.7.6',
            summary: 'Analyze author voice, perspective, and moral witness in literary nonfiction.',
            bank: G7_CKLA_BANKS.speculativeNonfiction,
          },
        ],
      },
    ],
  },
  {
    id: 'g7-ckla-u7',
    title: 'Unit 7: Realms of Gold, Vol. 2 — Poetry & Essays (CKLA)',
    standards: ['RL.7.4', 'RI.7.5'],
    lessons: [
      {
        id: 'g7-ckla-u7-l1',
        unitId: 'g7-ckla-u7',
        title: 'Lesson 1: Poetic Form, Essays & Text Structure',
        kind: 'lesson',
        partOf: 'CKLA Grade 7 Unit 7',
        estimatedMinutes: 15,
        readerRef: 'Read Realms of Gold, Volume 2 Anthology',
        videoUrl: U_G7_ELA,
        videoTitle: 'CKLA Grade 7: Realms of Gold Vol. 2',
        attribution: CKLA_G7_ATTR,
        reading: `Realms of Gold, Volume 2 pairs crisp sonnets and ballads by Edgar Allan Poe, Emily Dickinson, and Wilfred Owen with classic speeches and essays—sharpening ear for cadence, metaphor, and concise rhetorical punch.`,
        principles: [
          {
            id: 'p-g7-ckla-dg-3',
            title: 'Poetic Cadence & Essay Craft',
            standard: 'RL.7.4',
            summary: 'Evaluate how word choice, syntax, and stanza shape tone in verse and prose.',
            bank: G7_CKLA_BANKS.dramaGothic,
          },
        ],
      },
    ],
  },
  {
    id: 'g7-ckla-u8',
    title: 'Unit 8: Formal Research Paper & Oral Presentation (CKLA)',
    standards: ['W.7.7', 'W.7.8', 'SL.7.4'],
    lessons: [
      {
        id: 'g7-ckla-u8-l1',
        unitId: 'g7-ckla-u8',
        title: 'Lesson 1: Research Synthesis, Citations & Oral Defense',
        kind: 'lesson',
        partOf: 'CKLA Grade 7 Capstone',
        estimatedMinutes: 15,
        readerRef: 'CKLA Grade 7 Research & Presentation Guide',
        videoUrl: U_G7_ELA,
        videoTitle: 'CKLA Grade 7: Formal Research & Speaking',
        attribution: CKLA_G7_ATTR,
        reading: `Conclude seventh grade by drafting an organized multi-source research paper with verified citations, accurate paraphrasing, and a concise spoken presentation tailored to live listeners.`,
        principles: [
          {
            id: 'p-g7-ckla-sn-3',
            title: 'Source Verification & Citations',
            standard: 'W.7.8',
            summary: 'Integrate accurate quotes and source citations cleanly across research drafts.',
            bank: G7_CKLA_BANKS.speculativeNonfiction,
          },
        ],
      },
      {
        id: 'g7-ckla-u8-test',
        unitId: 'g7-ckla-u8',
        title: 'Course Review: Grade 7 CKLA Literature & Composition',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review All CKLA Grade 7 Units',
        videoUrl: U_G7_ELA,
        videoTitle: 'CKLA Grade 7 Cumulative Review',
        attribution: CKLA_G7_ATTR,
        reading: 'Cumulative review spanning Call of the Wild, The Tempest, Jekyll & Hyde, The Time Machine, Anne Frank, and formal research skills.',
        principles: [
          {
            id: 'p-g7-ckla-u8-t1',
            title: 'Novel & Drama Synthesis',
            standard: 'RL.7.3',
            summary: 'Compare theme, character growth, and dramatic structure.',
            bank: G7_CKLA_BANKS.novelCraft,
          },
          {
            id: 'p-g7-ckla-u8-t2',
            title: 'Speculative Fiction & Research',
            standard: 'W.7.8',
            summary: 'Connect historical nonfiction and science fiction to ethical research craft.',
            bank: G7_CKLA_BANKS.speculativeNonfiction,
          },
        ],
      },
    ],
  },
  {
    id: 'g7-ckla-explore',
    title: 'Unit 9: Explore — Theatre, Archives & Debate',
    kind: 'explore',
    standards: ['SL.7.1'],
    lessons: [],
    exploreItems: [
      {
        id: 'exp-g7-ckla-1',
        title: 'Smash Boom Best: Claim & Rebuttal Podcast Lab',
        type: 'game',
        description: 'Practice spotting credible evidence, analogies, and logical fallacies in youth debates.',
        url: 'https://www.smashboom.org/',
        estimatedMinutes: 15,
        requiresParentPin: false,
      },
      {
        id: 'exp-g7-ckla-2',
        title: 'Library of Congress: Classic Literature & Diaries',
        type: 'reading',
        description: 'Examine archival manuscripts and 19th–20th-century editions from classic American & world literature.',
        url: 'https://www.loc.gov',
        estimatedMinutes: 15,
        requiresParentPin: false,
      },
      {
        id: 'exp-g7-ckla-3',
        title: 'Core Knowledge: Grade 7 Language Arts Course Hub',
        type: 'reading',
        description: 'Review Core Knowledge Foundation unit summaries and study plans for Grade 7 Language Arts.',
        url: U_G7_ELA,
        estimatedMinutes: 15,
        requiresParentPin: false,
      },
    ],
  },
  {
    id: 'g7-ckla-teacher',
    title: 'Unit 10: Teacher Resources (CKLA Grade 7)',
    kind: 'teacher_resources',
    standards: ['Teacher Reference'],
    lessons: [],
    resources: [
      {
        id: 'tr-g7-ckla-pacing',
        title: 'Grade 7 CKLA Hybrid 36-Week Sequence',
        kind: 'pacing_guide',
        description: 'Coordinates M/T/Th/F CKLA novel & drama study with Wednesday Khan Academy Reading & Vocabulary practice.',
        body: `### Grade 7 CKLA + Khan Hybrid Sequence
- **Weeks 1–5**: Unit 1 — Hello, Universe (Character & Theme) + W: Khan Reading
- **Weeks 6–9**: Unit 2 — The Call of the Wild (Literary Analysis Essay)
- **Weeks 10–14**: Unit 3 — The Tempest (Shakespeare Drama & Rhetoric)
- **Weeks 15–18**: Unit 4 — Strange Case of Dr. Jekyll and Mr. Hyde
- **Weeks 19–23**: Unit 5 — The Time Machine (Science Fiction & Argument)
- **Weeks 24–27**: Unit 6 — Anne Frank’s Tales from the Secret Annex
- **Weeks 28–32**: Unit 7 — Realms of Gold, Vol. 2 (Poetry & Essays)
- **Weeks 33–36**: Unit 8 — Formal Research Paper & Oral Presentation`,
      },
    ],
  },
]
