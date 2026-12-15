import { Unit } from '../../../types'
import { G6_CKLA_BANKS } from './banks'

export const CKLA_G6_ATTR =
  'Adapted from Core Knowledge Language Arts (CKLA) Grade 6 (CC BY-NC-SA 4.0), Core Knowledge Foundation.'

const U_G6_HUB = 'https://www.coreknowledge.org/new-core-knowledge-language-arts-grade-6-units/'
const U_FLYING = 'https://www.coreknowledge.org/free-resource/ckla-unit-1-flying-lessons-other-stories/'
const U_CAESAR = 'https://www.coreknowledge.org/free-resource/ckla-unit-5-the-tragedy-of-julius-caesar/'
const U_SET = 'https://www.coreknowledge.org/product/ckla-grade-6-complete-grade-level-set/'

export const G6_CKLA_UNITS: Unit[] = [
  {
    id: 'g6-ckla-u1',
    title: 'Unit 1: Flying Lessons & Other Stories (CKLA)',
    standards: ['RL.6.1', 'RL.6.3', 'W.6.3'],
    lessons: [
      {
        id: 'g6-ckla-u1-l1',
        unitId: 'g6-ckla-u1',
        title: 'Lesson 1: Point of View, Character Turning Points & Dialogue',
        kind: 'lesson',
        partOf: 'CKLA Grade 6 Unit 1',
        estimatedMinutes: 15,
        readerRef: 'Read Selected Stories, Flying Lessons & Other Stories',
        videoUrl: U_FLYING,
        videoTitle: 'CKLA Grade 6: Flying Lessons & Other Stories',
        attribution: CKLA_G6_ATTR,
        keyVocabulary: [
          { term: 'Turning Point', definition: 'Moment when a character makes a defining choice under conflict.' },
          { term: 'First-Person Narration', definition: 'Story told using "I", giving intimate access to one perspective.' },
          { term: 'Text Evidence', definition: 'Exact dialogue or action quoted from the story to support a claim.' },
        ],
        reading: `Edited by Ellen Oh, Flying Lessons & Other Stories brings together diverse voices—including Jacqueline Woodson, Kwame Alexander, and Grace Lin—to portray everyday sixth graders navigating family pride, quiet courage, and unexpected friendships. Because short stories unfold rapidly, every gesture, joke, or reluctant pause matters.

Notice how first-person narrators reveal hidden fears alongside brave exteriors: pay attention to what a character says aloud versus what they hold back in thought, and trace how one pivotal decision reshapes the ending.`,
        principles: [
          {
            id: 'p-g6-ckla-sf',
            title: 'Short Fiction Character & Craft',
            standard: 'RL.6.3',
            summary: 'Analyze plot turning points, point of view, and text evidence in contemporary short stories.',
            bank: G6_CKLA_BANKS.shortFiction,
          },
        ],
      },
    ],
  },
  {
    id: 'g6-ckla-u2',
    title: 'Unit 2: Calling All Minds — Informative Writing & Morphology (CKLA)',
    standards: ['RI.6.1', 'RI.6.4', 'W.6.2'],
    lessons: [
      {
        id: 'g6-ckla-u2-l1',
        unitId: 'g6-ckla-u2',
        title: 'Lesson 1: Engineering Lives, Latin/Greek Roots & Informative Essays',
        kind: 'lesson',
        partOf: 'CKLA Grade 6 Unit 2',
        estimatedMinutes: 15,
        readerRef: 'Read Calling All Minds: How to Think and Create Like an Inventor',
        videoUrl: U_G6_HUB,
        videoTitle: 'CKLA Grade 6: Calling All Minds Informative Unit',
        attribution: CKLA_G6_ATTR,
        keyVocabulary: [
          { term: 'Morphology', definition: 'Study of prefixes, Greek/Latin roots, and suffixes shaping word meaning.' },
          { term: 'Informative Thesis', definition: 'Clear central sentence organizing factual evidence across body paragraphs.' },
          { term: 'Counterclaim', definition: 'Fair summary of an alternate viewpoint addressed with solid evidence.' },
        ],
        reading: `In Calling All Minds, animal scientist and inventor Temple Grandin shows how curiosity, sketches, and stubborn trial-and-error turn bright ideas into real machines—from paper kites to humane farm designs. Informative writers guide readers cleanly from an unfamiliar problem through step-by-step testing toward clear takeaways.

Pair close nonfiction reading with word-study fluency: breaking complex words into Greek and Latin roots (such as bio-, photo-, struct-, and port-) makes dense technical paragraphs transparent while sharpening your own informative essays.`,
        principles: [
          {
            id: 'p-g6-ckla-inv',
            title: 'Informative Structure & Word Roots',
            standard: 'RI.6.4',
            summary: 'Use morphology and clear claim-evidence reasoning in informational reading and writing.',
            bank: G6_CKLA_BANKS.inventorInformational,
          },
        ],
      },
    ],
  },
  {
    id: 'g6-ckla-u3',
    title: 'Unit 3: The Iliad, The Odyssey & Other Greek Stories (CKLA)',
    standards: ['RL.6.2', 'RL.6.9'],
    lessons: [
      {
        id: 'g6-ckla-u3-l1',
        unitId: 'g6-ckla-u3',
        title: 'Lesson 1: Epic Heroes, Cleverness & Allusions',
        kind: 'lesson',
        partOf: 'CKLA Grade 6 Unit 3',
        estimatedMinutes: 15,
        readerRef: 'Read Classical Epic Tales, CKLA Grade 6',
        videoUrl: U_G6_HUB,
        videoTitle: 'CKLA Grade 6: The Iliad & The Odyssey',
        attribution: CKLA_G6_ATTR,
        keyVocabulary: [
          { term: 'Epic Poem', definition: 'Grand narrative tale celebrating heroic voyages, trials, and cultural values.' },
          { term: 'Metis', definition: 'Ancient Greek ideal of resourceful cleverness overcoming brute physical force.' },
          { term: 'Allusion', definition: 'Brief reference to a classic myth, event, or story within new writing.' },
        ],
        reading: `Homer’s Iliad and Odyssey have captivated listeners for nearly three millennia. Whether watching Achilles wrestle with pride outside Troy or Odysseus outwitting the giant Cyclops Polyphemus by calling himself "Nobody," Greek epics explore what makes a true leader when fear and temptation strike.

Recognizing classical myths also unlocks modern allusions everywhere—phrases like "Achilles’ heel," "Trojan horse," and "an odyssey" borrow vivid meaning straight from ancient Aegean stories.`,
        principles: [
          {
            id: 'p-g6-ckla-ep-1',
            title: 'Epic Poetry & Classical Allusions',
            standard: 'RL.6.2',
            summary: 'Identify epic conventions, hero traits, and classical mythological allusions.',
            bank: G6_CKLA_BANKS.greekEpics,
          },
        ],
      },
    ],
  },
  {
    id: 'g6-ckla-u4',
    title: 'Unit 4: Heritage of Ancient Greece & Rome (CKLA)',
    standards: ['RI.6.2', 'W.6.1'],
    lessons: [
      {
        id: 'g6-ckla-u4-l1',
        unitId: 'g6-ckla-u4',
        title: 'Lesson 1: Civic Oratory, Classical Roots & Written Legacy',
        kind: 'lesson',
        partOf: 'CKLA Grade 6 Unit 4',
        estimatedMinutes: 15,
        readerRef: 'Read Heritage of Ancient Greece and Rome Reader',
        videoUrl: U_SET,
        videoTitle: 'CKLA Grade 6: Heritage of Ancient Greece and Rome',
        attribution: CKLA_G6_ATTR,
        reading: `Building directly alongside Unit 3’s epics, Heritage of Ancient Greece and Rome traces how Athenian assemblies, Socratic questioning, Roman law codes, and Latin root words shaped modern civic life and persuasion. Strong speakers state clear reasons backed by shared evidence rather than empty volume.`,
        principles: [
          {
            id: 'p-g6-ckla-ep-2',
            title: 'Classical Language & Heritage',
            standard: 'RI.6.2',
            summary: 'Connect classical civic traditions and root words to modern vocabulary and rhetoric.',
            bank: G6_CKLA_BANKS.greekEpics,
          },
        ],
      },
    ],
  },
  {
    id: 'g6-ckla-u5',
    title: 'Unit 5: The Tragedy of Julius Caesar (CKLA)',
    standards: ['RL.6.5', 'SL.6.3'],
    lessons: [
      {
        id: 'g6-ckla-u5-l1',
        unitId: 'g6-ckla-u5',
        title: 'Lesson 1: Soliloquy, Rhetoric & Brutus vs. Antony',
        kind: 'lesson',
        partOf: 'CKLA Grade 6 Unit 5',
        estimatedMinutes: 15,
        readerRef: 'Read Scenes from Julius Caesar (Shakespeare)',
        videoUrl: U_CAESAR,
        videoTitle: 'CKLA Grade 6: The Tragedy of Julius Caesar',
        attribution: CKLA_G6_ATTR,
        keyVocabulary: [
          { term: 'Soliloquy', definition: 'Solo stage speech letting the audience hear a character’s private turmoil.' },
          { term: 'Verbal Irony', definition: 'Saying one phrase ("honorable men") while leading listeners to doubt it.' },
          { term: 'Dramatic Structure', definition: 'Five-act tragedy turning on fateful choices and tragic consequences.' },
        ],
        reading: `William Shakespeare’s Julius Caesar turns Roman history into gripping courtroom drama. When Brutus delivers crisp prose asking Romans to value liberty above Caesar’s life, crowds cheer—until Mark Antony takes the podium, pauses to weep beside Caesar’s cloak, and turns repeated praise of "Brutus is an honorable man" into sharp verbal irony that flips the Forum within minutes.`,
        principles: [
          {
            id: 'p-g6-ckla-dr-1',
            title: 'Shakespearean Drama & Rhetoric',
            standard: 'RL.6.5',
            summary: 'Analyze soliloquies, dramatic structure, and persuasive rhetoric in Julius Caesar.',
            bank: G6_CKLA_BANKS.dramaAnalysis,
          },
        ],
      },
    ],
  },
  {
    id: 'g6-ckla-u6',
    title: 'Unit 6: 90 Miles to Havana — Argument & Evidence (CKLA)',
    standards: ['RL.6.1', 'W.6.1'],
    lessons: [
      {
        id: 'g6-ckla-u6-l1',
        unitId: 'g6-ckla-u6',
        title: 'Lesson 1: Historical Fiction, Perspective & Argumentative Essays',
        kind: 'lesson',
        partOf: 'CKLA Grade 6 Unit 6',
        estimatedMinutes: 15,
        readerRef: 'Read 90 Miles to Havana (Enrique Flores-Galbis)',
        videoUrl: U_G6_HUB,
        videoTitle: 'CKLA Grade 6: 90 Miles to Havana Argument Unit',
        attribution: CKLA_G6_ATTR,
        reading: `Inspired by 1960s Operation Pedro Pan, 90 Miles to Havana follows young Julian leaving Cuba alone with his brothers while political upheaval reshapes every neighborhood. Students practice defending persuasive arguments about resilience, leadership, and community with tightly woven quotes and balanced reasoning.`,
        principles: [
          {
            id: 'p-g6-ckla-dr-2',
            title: 'Novel Study & Evidence-Based Argument',
            standard: 'W.6.1',
            summary: 'Build structured literary arguments backed by specific novel quotes and reasoning.',
            bank: G6_CKLA_BANKS.dramaAnalysis,
          },
        ],
      },
    ],
  },
  {
    id: 'g6-ckla-u7',
    title: 'Unit 7: Realms of Gold Vol. 1 — Poetry & Short Fiction (CKLA)',
    standards: ['RL.6.4', 'RL.6.5'],
    lessons: [
      {
        id: 'g6-ckla-u7-l1',
        unitId: 'g6-ckla-u7',
        title: 'Lesson 1: Imagery, Meter & Poetic Voice',
        kind: 'lesson',
        partOf: 'CKLA Grade 6 Unit 7',
        estimatedMinutes: 15,
        readerRef: 'Read Realms of Gold, Volume 1 Anthology',
        videoUrl: U_SET,
        videoTitle: 'CKLA Grade 6: Realms of Gold Vol. 1',
        attribution: CKLA_G6_ATTR,
        reading: `Realms of Gold, Volume 1 collects enduring lyric poems and classic short fiction by Robert Frost, Maya Angelou, Langston Hughes, and O. Henry. Studying stanza breaks, figurative comparisons, and subtle shifts in pronoun consistency trains sharper close reading and cleaner sentence craft.`,
        principles: [
          {
            id: 'p-g6-ckla-po-1',
            title: 'Poetic Imagery & Grammar Clarity',
            standard: 'RL.6.4',
            summary: 'Interpret figurative imagery and avoid vague pronoun shifts in prose and verse.',
            bank: G6_CKLA_BANKS.poetrySeminar,
          },
        ],
      },
    ],
  },
  {
    id: 'g6-ckla-u8',
    title: 'Unit 8: Research Paper & Socratic Seminar (CKLA)',
    standards: ['W.6.7', 'W.6.8', 'SL.6.1'],
    lessons: [
      {
        id: 'g6-ckla-u8-l1',
        unitId: 'g6-ckla-u8',
        title: 'Lesson 1: Source Credibility, Citations & Academic Seminar',
        kind: 'lesson',
        partOf: 'CKLA Grade 6 Capstone',
        estimatedMinutes: 15,
        readerRef: 'CKLA Grade 6 Research & Seminar Guide',
        videoUrl: U_G6_HUB,
        videoTitle: 'CKLA Grade 6: Research Citations & Seminar Synthesis',
        attribution: CKLA_G6_ATTR,
        reading: `Capstone sixth-grade writing combines curious questioning with ethical scholarship: evaluating primary versus secondary sources, paraphrasing accurately, citing authors cleanly, and speaking persuasively inside respectful Socratic seminars.`,
        principles: [
          {
            id: 'p-g6-ckla-po-2',
            title: 'Research & Seminar Mastery',
            standard: 'W.6.8',
            summary: 'Cite credible sources, paraphrase responsibly, and contribute reasoned evidence in discussion.',
            bank: G6_CKLA_BANKS.poetrySeminar,
          },
        ],
      },
      {
        id: 'g6-ckla-u8-test',
        unitId: 'g6-ckla-u8',
        title: 'Course Review: Grade 6 CKLA Literature & Writing Synthesis',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review All CKLA Grade 6 Units',
        videoUrl: U_G6_HUB,
        videoTitle: 'CKLA Grade 6 Cumulative Review',
        attribution: CKLA_G6_ATTR,
        reading: 'Cumulative checkpoint covering short fiction craft, morphology, Greek epics, Julius Caesar, figurative poetry, and research citations.',
        principles: [
          {
            id: 'p-g6-ckla-u8-t1',
            title: 'Literature & Rhetoric',
            standard: 'RL.6.1',
            summary: 'Synthesize textual evidence across narrative, drama, and poetry.',
            bank: G6_CKLA_BANKS.dramaAnalysis,
          },
          {
            id: 'p-g6-ckla-u8-t2',
            title: 'Informative & Research Craft',
            standard: 'W.6.8',
            summary: 'Apply Latin/Greek roots, thesis clarity, and ethical citations.',
            bank: G6_CKLA_BANKS.poetrySeminar,
          },
        ],
      },
    ],
  },
  {
    id: 'g6-ckla-explore',
    title: 'Unit 9: Explore — Debates, Theatre & Library Archives',
    kind: 'explore',
    standards: ['SL.6.1'],
    lessons: [],
    exploreItems: [
      {
        id: 'exp-g6-ckla-1',
        title: 'Smash Boom Best: Classical vs. Modern Debate',
        type: 'game',
        description: 'Judge structured debate rounds weighing claims, humorous rebuttals, and supporting facts.',
        url: 'https://www.smashboom.org/',
        estimatedMinutes: 15,
        requiresParentPin: false,
      },
      {
        id: 'exp-g6-ckla-2',
        title: 'Library of Congress: Classic Myths & Poetry Collections',
        type: 'reading',
        description: 'Browse historical illustrations, printed editions, and literary recordings at the Library of Congress.',
        url: 'https://www.loc.gov',
        estimatedMinutes: 15,
        requiresParentPin: false,
      },
      {
        id: 'exp-g6-ckla-3',
        title: 'Core Knowledge: Grade 6 CKLA Unit Resources',
        type: 'reading',
        description: 'Inspect official Core Knowledge Grade 6 teacher guides, activity books, and reader introductions.',
        url: U_G6_HUB,
        estimatedMinutes: 15,
        requiresParentPin: false,
      },
    ],
  },
  {
    id: 'g6-ckla-teacher',
    title: 'Unit 10: Teacher Resources (CKLA Grade 6)',
    kind: 'teacher_resources',
    standards: ['Teacher Reference'],
    lessons: [],
    resources: [
      {
        id: 'tr-g6-ckla-pacing',
        title: 'Grade 6 CKLA Hybrid 36-Week Sequence',
        kind: 'pacing_guide',
        description: 'Coordinates M/T/Th/F CKLA novel units with Wednesday Khan Academy Reading & Vocabulary reinforcement.',
        body: `### Grade 6 CKLA + Khan Hybrid Sequence
- **Weeks 1–5**: Unit 1 — Flying Lessons & Other Stories + W: Khan Reading
- **Weeks 6–9**: Unit 2 — Calling All Minds (Informative Essay & Greek/Latin Roots)
- **Weeks 10–14**: Unit 3 — The Iliad, The Odyssey & Other Greek Stories
- **Weeks 15–18**: Unit 4 — Heritage of Ancient Greece and Rome
- **Weeks 19–23**: Unit 5 — The Tragedy of Julius Caesar (Literary Analysis)
- **Weeks 24–27**: Unit 6 — 90 Miles to Havana (Argumentative Essay)
- **Weeks 28–32**: Unit 7 — Realms of Gold, Vol. 1 (Poetry & Short Fiction)
- **Weeks 33–36**: Unit 8 — Research Paper & Socratic Seminar`,
      },
    ],
  },
]
