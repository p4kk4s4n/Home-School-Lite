import { Unit } from '../../../types'
import { G4_CKLA_BANKS } from './banks'

export const CKLA_G4_ATTR =
  'Adapted from Core Knowledge Language Arts (CKLA) Grade 4 (CC BY-NC-SA 4.0), Core Knowledge Foundation. Official unit resources at coreknowledge.org.'

const U1_BROWN_GIRL = 'https://www.coreknowledge.org/free-resource/ckla-unit-1-brown-girl-dreaming/'
const U2_MIDDLE_AGES = 'https://www.coreknowledge.org/free-resource/ckla-unit-2-middle-ages/'
const U3_POETRY = 'https://www.coreknowledge.org/free-resource/ckla-unit-4-listen-my-children-poetry/'
const U4_SCOPE = 'https://www.coreknowledge.org/wp-content/uploads/2017/03/G4_CKLA_Detailed_ScopeSequence.pdf'
const U5_GEOLOGY = 'https://www.coreknowledge.org/free-resource/ckla-unit-5-geology/'
const U6_CLASSICS = 'https://www.coreknowledge.org/free-resource/core-classics-series/'
const U7_REV = 'https://www.coreknowledge.org/free-resource/ckla-unit-6-american-revolution/'
const U7_CONST = 'https://www.coreknowledge.org/free-resource/ckla-unit-7-united-states-constitution/'
const U8_TREASURE = 'https://www.coreknowledge.org/free-resource/ckla-unit-8-treasure-island/'

export const G4_ELA_CKLA_UNITS: Unit[] = [
  // UNIT 1: PERSONAL NARRATIVES (Brown Girl Dreaming)
  {
    id: 'g4-ckla-u1',
    title: 'Unit 1: Personal Narratives — Brown Girl Dreaming (CKLA)',
    standards: ['RL.4.1', 'RL.4.2', 'W.4.3'],
    lessons: [
      {
        id: 'g4-ckla-u1-l1',
        unitId: 'g4-ckla-u1',
        title: 'Lesson 1: Memoir Voice & Childhood Memory in Free Verse',
        kind: 'lesson',
        partOf: 'CKLA G4 Unit 1, Lessons 1–6',
        estimatedMinutes: 15,
        readerRef: 'Unit 1: Personal Narratives (Brown Girl Dreaming)',
        videoUrl: U1_BROWN_GIRL,
        videoTitle: 'CKLA Grade 4: Memoir, Identity & Free-Verse Form',
        attribution: CKLA_G4_ATTR,
        keyVocabulary: [
          { term: 'Memoir', definition: 'A true narrative sharing specific memories, relationships, and reflections from the writer’s life.' },
          { term: 'Free Verse', definition: 'Poetry written without fixed rhyme or strict beat patterns, using line breaks for rhythm and feeling.' },
          { term: 'Sensory Detail', definition: 'Specific words appealing to sight, sound, smell, taste, or touch to immerse the reader.' },
        ],
        reading: `In CKLA Grade 4 Unit 1, readers step straight into the art of personal narrative through Jacqueline Woodson’s celebrated free-verse memoir, *Brown Girl Dreaming*. Unlike a dry biography listing dates from birth to adulthood, a personal narrative zooms warmly into selected childhood scenes—family Sunday dinners, dusty red clay in South Carolina, chilly city sidewalks in Brooklyn, and afternoons discovering library books in Ohio—using poetic line breaks instead of heavy textbook paragraphs!

Reading a memoir closely asks you to pay attention to voice and structure. Why did Woodson arrange her true childhood stories in spare free verse without rigid rhyme? Short, carefully spaced lines mirror the crisp rhythm of spoken memory and invite readers to pause at pivotal words like *hope*, *home*, or *dream*. Across scenes spanning Columbus, Ohio and Greenville, South Carolina during the 1960s Civil Rights Movement, small everyday actions—tracing letters slowly on warm paper, listening to grandparents tell family stories, or noticing signs on segregated buses—reveal how ordinary families showed quiet courage, pride, and perseverance every single day.`,
        principles: [
          {
            id: 'p-g4-ckla-pn-1',
            title: 'Memoir & Free-Verse Voice',
            standard: 'RL.4.2 / RL.4.5',
            summary: 'Analyze how free-verse memoirs use line breaks, setting, and memory to convey personal identity and themes.',
            bank: G4_CKLA_BANKS.personalNarratives,
          },
        ],
      },
      {
        id: 'g4-ckla-u1-l2',
        unitId: 'g4-ckla-u1',
        title: 'Lesson 2: Show Don’t Tell, Sensory Details & Narrative Writing',
        kind: 'lesson',
        partOf: 'CKLA G4 Unit 1, Lessons 7–15',
        estimatedMinutes: 15,
        readerRef: 'Unit 1 Writing Studio: Drafting Personal Narratives',
        videoUrl: U1_BROWN_GIRL,
        videoTitle: 'CKLA Grade 4: Showing vs. Telling & Narrative Craft',
        attribution: CKLA_G4_ATTR,
        keyVocabulary: [
          { term: 'Showing vs. Telling', definition: 'Revealing emotion through physical actions and sensory clues rather than flat labels like "I felt nervous."' },
          { term: 'Transition', definition: 'Connecting words (suddenly, meanwhile, an hour later) guiding readers smoothly through time shifts.' },
          { term: 'Pacing', definition: 'Slowing down big pivotal moments with extra detail while speeding past routine steps.' },
        ],
        reading: `Every strong personal narrative writer learns one golden rule: *show, don’t just tell*. Imagine writing in your notebook, "I walked onto the stage and felt super scared." Readers understand the word *scared*, yet they do not feel inside that auditorium with you! Compare that flat sentence with: "Bright stage spotlights toasted my forehead while my fingers gripped the trembling microphone stand, and my throat went desert-dry." Without even mentioning the word *scared*, exact sensory details (hot lights, trembling hands, dry throat) let readers feel the nerves right in their own chests!

When drafting your own Unit 1 personal narrative, zoom cleanly onto one meaningful memory—not your entire summer vacation in three rushed paragraphs. Start with an engaging opening hook (dialogue, action, or vivid sound), weave strong five-sense imagery and spoken dialogue punctuated neatly, adjust pacing to stretch the climax slow-motion, and wrap with thoughtful reflection explaining why that memory still stays with you today.`,
        principles: [
          {
            id: 'p-g4-ckla-pn-2',
            title: 'Sensory Showing & Narrative Structure',
            standard: 'W.4.3',
            summary: 'Apply sensory details, dialogue, and narrative pacing to craft vivid personal narratives.',
            bank: G4_CKLA_BANKS.personalNarratives,
          },
        ],
      },
    ],
  },

  // UNIT 2: EMPIRES IN THE MIDDLE AGES (CKLA G4 Unit 2)
  {
    id: 'g4-ckla-u2',
    title: 'Unit 2: Empires in the Middle Ages — Reading, Morphology & Grammar (CKLA)',
    standards: ['RI.4.1', 'L.4.4b', 'W.4.2'],
    lessons: [
      {
        id: 'g4-ckla-u2-l1',
        unitId: 'g4-ckla-u2',
        title: 'Lesson 1: Informational Reading, Prefixes un-/non-/en- & Parts of Speech',
        kind: 'lesson',
        partOf: 'CKLA G4 Unit 2, Part 1',
        estimatedMinutes: 15,
        readerRef: 'Read Knights, Castles, and Chivalry, Part 1',
        videoUrl: U2_MIDDLE_AGES,
        videoTitle: 'CKLA Grade 4: Middle Ages Informational Text & Morphology',
        attribution: CKLA_G4_ATTR,
        keyVocabulary: [
          { term: 'Prefix un- / non-', definition: 'Word beginnings meaning "not" (e.g., uncommon = not common; nonviolence = not violence).' },
          { term: 'Prefix en-', definition: 'Word beginning meaning "put into or make" (e.g., enrich = make rich; encircle = make a circle around).' },
          { term: 'Informative Paragraph', definition: 'Expository writing organizing a topic sentence, quoted historical facts, and clear closing sentence.' },
        ],
        reading: `In CKLA Unit 2, students sharpen two essential literacy superpowers side by side: reading rich nonfiction closely and unlocking unfamiliar long words using morphology (meaningful word parts)! While studying medieval knights, manor villages, and Islamic scholars in Baghdad, notice how prefixes reshape familiar base words instantly. Attaching **un-** or **non-** reverses a word cleanly to mean *not* (*unjust*, *nonfiction*), while **en-** converts nouns and adjectives into vivid action verbs meaning *to make or put into* (*enable*, *encourage*, *endanger*).

Good readers also spot how parts of speech build crisp informative sentences. Nouns name people, places, and things (*monastery*, *craftsperson*); adjectives add concrete qualities (*armored*, *arched*); strong action and linking verbs drive predicates; and adverbs modify how an event occurred (*bravely*, *slowly*). When drafting an informative report about medieval towns or Baghdad’s libraries, gather accurate text details first, group matching facts cleanly, and open every body paragraph with a clear topic sentence.`,
        principles: [
          {
            id: 'p-g4-ckla-ma-1',
            title: 'Prefixes, Parts of Speech & Expository Paragraphs',
            standard: 'L.4.4b / W.4.2',
            summary: 'Decode words with prefixes un-, non-, en-, identify nouns/adjectives/verbs, and write informative reports.',
            bank: G4_CKLA_BANKS.middleAges,
          },
        ],
      },
      {
        id: 'g4-ckla-u2-test',
        unitId: 'g4-ckla-u2',
        title: 'Units 1–2 Checkpoint: Memoir Craft & Informational Language',
        kind: 'lesson_review',
        estimatedMinutes: 14,
        readerRef: 'Units 1–2 Review',
        videoUrl: U2_MIDDLE_AGES,
        videoTitle: 'CKLA Review: Personal Narratives & Middle Ages Grammar',
        attribution: CKLA_G4_ATTR,
        reading: `Review free-verse memoir features, showing vs. telling sensory language, prefixes un-, non-, and en-, adjectives/adverbs, and informative explanatory essay structure.`,
        principles: [
          {
            id: 'p-g4-ckla-u2-r1',
            title: 'Personal Narrative Craft',
            standard: 'W.4.3',
            summary: 'Review memoir form and sensory language.',
            bank: G4_CKLA_BANKS.personalNarratives,
          },
          {
            id: 'p-g4-ckla-u2-r2',
            title: 'Morphology & Informative Writing',
            standard: 'L.4.4b',
            summary: 'Review prefixes and expository paragraphs.',
            bank: G4_CKLA_BANKS.middleAges,
          },
        ],
      },
    ],
  },

  // UNIT 3: POETRY (Listen, My Children)
  {
    id: 'g4-ckla-u3',
    title: 'Unit 3: Poetry — Figurative Language, Structure & Composition (CKLA)',
    standards: ['RL.4.4', 'RL.4.5', 'L.4.5'],
    lessons: [
      {
        id: 'g4-ckla-u3-l1',
        unitId: 'g4-ckla-u3',
        title: 'Lesson 1: Similes, Metaphors, Anaphora & Stanzas',
        kind: 'lesson',
        partOf: 'CKLA G4 Poetry Unit',
        estimatedMinutes: 15,
        readerRef: 'Read Poet’s Journal & Listen, My Children Selections',
        videoUrl: U3_POETRY,
        videoTitle: 'CKLA Grade 4: Poetic Devices, Stanzas & Rhythm',
        attribution: CKLA_G4_ATTR,
        keyVocabulary: [
          { term: 'Simile & Metaphor', definition: 'Comparisons using "like"/"as" (simile) versus claiming one thing directly IS another (metaphor).' },
          { term: 'Anaphora', definition: 'Intentional repetition of an opening word or phrase across consecutive lines for rhythm.' },
          { term: 'Stanza', definition: 'A grouped cluster of poem lines separated by space, similar to a prose paragraph.' },
        ],
        reading: `Poetry tunes every word like music on a guitar string! In CKLA’s Poetry unit, readers explore classic and modern poems—from Henry Wadsworth Longfellow and Walt Whitman to Maya Angelou and Naomi Shihab Nye—to discover how poets pack deep meaning into just a few carefully chosen stanzas. Unlike everyday prose running continuously edge to edge, poems break lines intentionally into stanzas, using white space to create quiet suspense or sudden turnabouts in mood.

Poets transform ordinary moments using figurative language. A **simile** pairs two surprising things cleanly using *like* or *as* ("clouds drifted like wool boats"), while a bold **metaphor** drops the training wheels and fuses them straight together ("the winter sky was a slate blackboard"). Listen also for **anaphora**—echoing the same opening words down consecutive lines ("I remember the creak... / I remember the wind...") to build emotional momentum—and rich **alliteration** repeating crisp starting consonant sounds!`,
        principles: [
          {
            id: 'p-g4-ckla-po-1',
            title: 'Poetic Devices, Figurative Images & Structure',
            standard: 'RL.4.5 / L.4.5',
            summary: 'Analyze similes, metaphors, anaphora, alliteration, and stanza structure in classic and modern poems.',
            bank: G4_CKLA_BANKS.poetry,
          },
        ],
      },
    ],
  },

  // UNIT 4: EUREKA! STUDENT INVENTOR (CKLA G4 Quest)
  {
    id: 'g4-ckla-u4',
    title: 'Unit 4: Eureka! Student Inventor — Biographies & Persuasive Pitches (CKLA)',
    standards: ['RI.4.3', 'W.4.1', 'SL.4.4'],
    lessons: [
      {
        id: 'g4-ckla-u4-l1',
        unitId: 'g4-ckla-u4',
        title: 'Lesson 1: Inventor Biographies, Collaboration & Persuasive Pitches',
        kind: 'lesson',
        partOf: 'CKLA G4 Eureka! Quest Unit',
        estimatedMinutes: 15,
        readerRef: 'CKLA G4 Scope: Inventor Biographies & Lab Judges',
        videoUrl: U4_SCOPE,
        videoTitle: 'CKLA Grade 4: Invention Reading & Persuasive Pitches',
        attribution: CKLA_G4_ATTR,
        keyVocabulary: [
          { term: 'Biography', definition: 'True informational story recounting another real person’s life, obstacles, and achievements.' },
          { term: 'Persuasive Pitch', definition: 'Clear focused argument convincing an audience that a solution meets real needs.' },
          { term: 'Prototype Criteria', definition: 'Observable rules testing whether an invention actually solves its intended everyday problem.' },
        ],
        reading: `Thomas Edison’s glowing light bulb, Jacques Cousteau’s underwater Aqualung, Hedy Lamarr’s wireless frequency hopping, and Ruth Wakefield’s accidental chocolate chip cookie all share one inspiring truth: great inventions rarely arrive magically on try number one! Across *Eureka! Student Inventor*, students read crisp biographical profiles of diverse inventors, tracing cause-and-effect problems each creator noticed, failed prototypes they carefully improved, and teamwork habits (listening calmly, splitting fair tasks, encouraging quiet teammates) that unlock bright ideas.

Turning an invention idea into reality requires persuasive communication. To craft a convincing inventor pitch, writers skip vague boasting and organize clear steps: name the everyday hassle users face, explain simply how your gadget solves it, offer concrete testing facts or reasons why it works safely, and wrap up with a memorable concluding call!`,
        principles: [
          {
            id: 'p-g4-ckla-eur',
            title: 'Technical Biographies & Persuasive Pitches',
            standard: 'RI.4.3 / W.4.1',
            summary: 'Explain problem-solution cause/effect in inventor biographies and write organized persuasive pitches.',
            bank: G4_CKLA_BANKS.eurekaGeology,
          },
        ],
      },
    ],
  },

  // UNIT 5: GEOLOGY — THE CHANGING EARTH (CKLA G4 Unit 5)
  {
    id: 'g4-ckla-u5',
    title: 'Unit 5: Geology — Text Features, Dialogue Punctuation & Suffixes (CKLA)',
    standards: ['RI.4.7', 'L.4.2b', 'L.4.4b'],
    lessons: [
      {
        id: 'g4-ckla-u5-l1',
        unitId: 'g4-ckla-u5',
        title: 'Lesson 1: Earth-Science Text Features, Quotation Rules & Suffix -ly',
        kind: 'lesson',
        partOf: 'CKLA G4 Geology Unit, Lessons 1–15',
        estimatedMinutes: 15,
        readerRef: 'Read The Changing Earth Reader (Geology)',
        videoUrl: U5_GEOLOGY,
        videoTitle: 'CKLA Grade 4: Geology Reader, Commas & Suffixes',
        attribution: CKLA_G4_ATTR,
        keyVocabulary: [
          { term: 'Text Features', definition: 'Headings, bold glossary words, cross-section diagrams, and captions guiding science readers.' },
          { term: 'Dialogue Punctuation', definition: 'Placing exact spoken words in quotation marks separated from speech tags by commas.' },
          { term: 'Suffix -ly', definition: 'Word ending changing adjectives into manner adverbs (sudden -> suddenly; careful -> carefully).' },
        ],
        reading: `When reading informative geology texts like CKLA’s *The Changing Earth*, readers unlock deep understanding by pairing written sentences with informational **text features**! Subheadings organize tectonic plates, earthquakes, geysers, and rock types neatly; labeled cross-section diagrams let you inspect magma chambers safely underground; and bold glossary terms flag key domain nouns immediately.

Unit 5 also strengthens mechanics inside student writing! Notice exact punctuation whenever you quote an eyewitness geologist or story character aloud: put spoken words inside quotation marks, capitalize the opening word inside quotes, place commas before speech tags (*"The magma rises slowly," explained Dr. Alvarez.*), and keep end periods tucked neatly inside closing quotes. Check your spelling and grammar carefully too when attaching the suffix **-ly** to turn descriptive adjectives (*calm*, *rapid*) into crisp adverbs describing action (*calmly*, *rapidly*)!`,
        principles: [
          {
            id: 'p-g4-ckla-geo',
            title: 'Text Features, Quotation Marks & Suffix -ly',
            standard: 'RI.4.7 / L.4.2b',
            summary: 'Interpret informational diagrams and headings, punctuate direct quotes cleanly, and apply suffix -ly.',
            bank: G4_CKLA_BANKS.eurekaGeology,
          },
        ],
      },
      {
        id: 'g4-ckla-u5-test',
        unitId: 'g4-ckla-u5',
        title: 'Units 3–5 Exam: Poetry, Biographies & Informational Mechanics',
        kind: 'unit_test',
        estimatedMinutes: 16,
        readerRef: 'Mid-Year Assessment (Units 3–5)',
        videoUrl: U5_GEOLOGY,
        videoTitle: 'CKLA Mid-Year Exam: Poetry & Informational Craft',
        attribution: CKLA_G4_ATTR,
        questionCount: 8,
        reading: `Comprehensive mid-year ELA exam covering poetic similes, metaphors, anaphora, and stanzas alongside inventor persuasive pitches, scientific text features, dialogue quotation rules, and suffix -ly.`,
        principles: [
          {
            id: 'p-g4-ckla-u5-t1',
            title: 'Poetry Synthesis',
            standard: 'RL.4.5',
            summary: 'Analyze poetic structure and figurative comparisons.',
            bank: G4_CKLA_BANKS.poetry,
          },
          {
            id: 'p-g4-ckla-u5-t2',
            title: 'Expository Craft & Mechanics',
            standard: 'RI.4.7 / L.4.2b',
            summary: 'Apply text features, persuasion, quotes, and -ly adverbs.',
            bank: G4_CKLA_BANKS.eurekaGeology,
          },
        ],
      },
    ],
  },

  // UNIT 6: CONTEMPORARY FICTION & LITERARY ANALYSIS (CKLA G4)
  {
    id: 'g4-ckla-u6',
    title: 'Unit 6: Contemporary Fiction — Character, Perspective & Theme (CKLA)',
    standards: ['RL.4.2', 'RL.4.3', 'RL.4.6'],
    lessons: [
      {
        id: 'g4-ckla-u6-l1',
        unitId: 'g4-ckla-u6',
        title: 'Lesson 1: First-Person Perspective, Character Growth & Theme',
        kind: 'lesson',
        partOf: 'CKLA G4 Literary Analysis Unit',
        estimatedMinutes: 15,
        readerRef: 'Unit 6: Contemporary Fiction Vignettes',
        videoUrl: U6_CLASSICS,
        videoTitle: 'CKLA Grade 4: Point of View, Character & Literary Theme',
        attribution: CKLA_G4_ATTR,
        keyVocabulary: [
          { term: 'Point of View', definition: 'Who tells the story—first person ("I") sharing inner feelings vs. third person ("he/she/they").' },
          { term: 'Character Trait', definition: 'Steady inner quality (curious, loyal, fearful) revealed through deeds and dialogue.' },
          { term: 'Theme', definition: 'The universal deeper life lesson about human experience illustrated by the whole plot.' },
        ],
        reading: `How does changing *who* holds the camera transform a story? In CKLA Unit 6 Contemporary Fiction vignettes, young narrators invite readers directly into family neighborhoods, awkward moves to new schools, and quiet moments discovering courage. Written in intimate **first-person point of view** (*"I"*), every street lamp, porch whisper, and nervous glance arrives colored honestly by the narrator’s hopes and worries—differing sharply from an outside **third-person** narrator observing several characters from above!

Literary critics read past surface plot events ("First Mia lost her notebook, then she searched class") to ask *why* choices matter. Watch closely how characters treat neighbors under pressure, how regrets change later decisions, and what universal **theme** (such as *belonging takes patience* or *speaking up builds community*) echoes clearly once the final page turns.`,
        principles: [
          {
            id: 'p-g4-ckla-cf',
            title: 'Perspective, Character Evidence & Theme',
            standard: 'RL.4.2 / RL.4.6',
            summary: 'Contrast first-person and third-person narration and trace character evidence supporting a story’s theme.',
            bank: G4_CKLA_BANKS.contemporaryFiction,
          },
        ],
      },
    ],
  },

  // UNIT 7: AMERICAN REVOLUTION OPINION & GRAMMAR (CKLA G4 Units 6/7)
  {
    id: 'g4-ckla-u7',
    title: 'Unit 7: The American Revolution — Opinion Essays, Modals & Latin Roots (CKLA)',
    standards: ['RI.4.5', 'W.4.1', 'L.4.1c', 'L.4.4b'],
    lessons: [
      {
        id: 'g4-ckla-u7-l1',
        unitId: 'g4-ckla-u7',
        title: 'Lesson 1: Opinion Essay Claims, Modal Verbs & Root "port"',
        kind: 'lesson',
        partOf: 'CKLA G4 Revolution & Constitution Units',
        estimatedMinutes: 15,
        readerRef: 'Read Road to Independence & Constitution Readers',
        videoUrl: U7_REV,
        videoTitle: 'CKLA Grade 4: Opinion Essays, Modal Auxiliaries & Root port',
        attribution: CKLA_G4_ATTR,
        keyVocabulary: [
          { term: 'Modal Auxiliary', definition: 'Helping verbs (can, may, must, might, should) tuning certainty, permission, or necessity.' },
          { term: 'Latin Root port', definition: 'Word core meaning "to carry" (transport, import, export, portable, reporter).' },
          { term: 'Thesis Statement', definition: 'Focused single-sentence claim announcing the writer’s main argument and reasons.' },
        ],
        reading: `History comes alive inside CKLA Unit 7 as students read informational narratives about King George III, colonial boycotts, Phillis Wheatley’s poetry, and debates over the US Constitution while learning to argue their *own* ideas powerfully! Every strong opinion essay starts with a crystal-clear **thesis statement**—declaring a firm stance backed cleanly by two or three historical reasons and cited facts rather than guesswork.

Notice how tiny helper verbs—**modal auxiliaries** like *must*, *should*, *could*, and *might*—sharpen persuasive arguments cleanly (*"Parliament must respect elected assemblies"* sounds far firmer than *"Parliament might listen"*). Meanwhile, studying Latin root **port** (*to carry*) unlocks a whole family of academic words instantly: **im**port (carry into a country), **ex**port (carry out), **trans**port (carry across), and **sup**port (carry from underneath)!`,
        principles: [
          {
            id: 'p-g4-ckla-rev-1',
            title: 'Opinion Thesis, Modals & Latin Root port',
            standard: 'W.4.1 / L.4.1c',
            summary: 'Craft evidence-backed opinion essays, select precise modal verbs, and decode root "port" vocabulary.',
            bank: G4_CKLA_BANKS.revolutionTreasure,
          },
        ],
      },
      {
        id: 'g4-ckla-u7-l2',
        unitId: 'g4-ckla-u7',
        title: 'Lesson 2: Cause & Effect in Historical Texts & Subject-Verb Agreement',
        kind: 'lesson',
        partOf: 'CKLA G4 Constitution Opinion Workshop',
        estimatedMinutes: 15,
        readerRef: 'Read United States Constitution CKLA Unit',
        videoUrl: U7_CONST,
        videoTitle: 'CKLA Grade 4: Cause/Effect Texts & Editing Opinion Drafts',
        attribution: CKLA_G4_ATTR,
        keyVocabulary: [
          { term: 'Cause and Effect', definition: 'Informational structure tracing why an event happened and what consequences followed.' },
          { term: 'Subject-Verb Agreement', definition: 'Matching singular subjects to singular verbs ("The delegate writes") and plural to plural ("Delegates write").' },
        ],
        reading: `Historical texts rarely list scattered dates at random—they show **cause-and-effect chains** explaining *why* decisions changed history! Signal words such as *consequently*, *as a result*, *because*, and *led to* help readers trace smoothly how weak tax power under the Articles of Confederation led leaders straight into Philadelphia’s 1787 Constitutional Convention.

During final essay editing, watch carefully for **subject-verb agreement** whenever words separate a subject from its verb: *"Each of the delegates signs the charter"* (singular *each* takes singular *signs*, NOT plural *sign*!), whereas *"All thirteen states vote cleanly on ratification"* takes plural *vote*. Clear grammar makes persuasive history essays shine effortlessly.`,
        principles: [
          {
            id: 'p-g4-ckla-rev-2',
            title: 'Historical Cause-Effect & Grammar Agreement',
            standard: 'RI.4.5 / L.4.1',
            summary: 'Trace historical cause-effect links and apply clean subject-verb agreement.',
            bank: G4_CKLA_BANKS.revolutionTreasure,
          },
        ],
      },
    ],
  },

  // UNIT 8: TREASURE ISLAND (CKLA G4 Unit 8)
  {
    id: 'g4-ckla-u8',
    title: 'Unit 8: Treasure Island — Adventure Fiction & Grammar Mastery (CKLA)',
    standards: ['RL.4.3', 'L.4.1a', 'W.4.3'],
    lessons: [
      {
        id: 'g4-ckla-u8-l1',
        unitId: 'g4-ckla-u8',
        title: 'Lesson 1: Plot Suspense, Dual Characters & Coordinating Conjunctions',
        kind: 'lesson',
        partOf: 'CKLA G4 Treasure Island, Lessons 1–19',
        estimatedMinutes: 15,
        readerRef: 'Read Treasure Island (CKLA Reader)',
        videoUrl: U8_TREASURE,
        videoTitle: 'CKLA Grade 4: Treasure Island Literary & Grammar Synthesis',
        attribution: CKLA_G4_ATTR,
        keyVocabulary: [
          { term: 'Coordinating Conjunction', definition: 'Connecting words (FANBOYS: for, and, nor, but, or, yet, so) linking equal clauses or words.' },
          { term: 'Relative Pronoun', definition: 'Words like who, whose, whom, which, and that introducing helpful adjective clauses.' },
          { term: 'Dual Characterization', definition: 'Writing complex characters showing both charm and hidden selfishness (like Long John Silver).' },
        ],
        reading: `Setting sail aboard the wooden schooner *Hispaniola* alongside young innkeeper Jim Hawkins in Robert Louis Stevenson’s classic adventure novel *Treasure Island*, readers discover why complex characters make fiction unforgettable! On deck, one-legged ship cook Long John Silver greets Jim cheerfully with witty jokes and kindness—yet inside an apple barrel at midnight, Jim overhears Silver calmly plotting bloody pirate mutiny! That clash between outer friendliness and hidden greed creates relentless dramatic tension.

Writers polish action sentences using crisp relative pronouns (*who*, *which*, *that*) and coordinating conjunctions (**FANBOYS**: *for, and, nor, but, or, yet, so*) preceded cleanly by a comma when joining two full sentences (*"Jim spotted the tattered map, so he hid inside the apple barrel"*).`,
        principles: [
          {
            id: 'p-g4-ckla-ti',
            title: 'Adventure Fiction Craft & Clause Mechanics',
            standard: 'RL.4.3 / L.4.1a',
            summary: 'Analyze complex characterization and suspense in Treasure Island while using relative pronouns and FANBOYS cleanly.',
            bank: G4_CKLA_BANKS.revolutionTreasure,
          },
        ],
      },
      {
        id: 'g4-ckla-u8-test',
        unitId: 'g4-ckla-u8',
        title: 'Unit 8 Capstone Exam: CKLA Grade 4 Literature, Grammar & Writing',
        kind: 'unit_test',
        estimatedMinutes: 18,
        readerRef: 'Units 6–8 Final Assessment',
        videoUrl: U8_TREASURE,
        videoTitle: 'CKLA Grade 4 Final Capstone Assessment',
        attribution: CKLA_G4_ATTR,
        questionCount: 8,
        reading: `Final CKLA Grade 4 exam synthesizing literary point of view, theme vs. plot, cause-and-effect historical reading, modal auxiliaries, root "port," opinion thesis writing, and Treasure Island suspense.`,
        principles: [
          {
            id: 'p-g4-ckla-u8-t1',
            title: 'Fiction & Perspective Analysis',
            standard: 'RL.4.2 / RL.4.6',
            summary: 'Demonstrate mastery of perspective, characterization, and theme.',
            bank: G4_CKLA_BANKS.contemporaryFiction,
          },
          {
            id: 'p-g4-ckla-u8-t2',
            title: 'Opinion & Language Capstone',
            standard: 'W.4.1 / L.4.4b',
            summary: 'Demonstrate mastery of opinion theses, modals, and morphology.',
            bank: G4_CKLA_BANKS.revolutionTreasure,
          },
        ],
      },
    ],
  },

  // EXPLORE
  {
    id: 'g4-ckla-explore',
    title: 'Explore: CKLA Writing & Storytelling Projects',
    kind: 'explore',
    standards: ['W.4.3', 'RL.4.5'],
    lessons: [],
    exploreItems: [
      {
        id: 'g4-ckla-exp-memoir',
        title: 'Free-Verse Childhood Memory Poem Workshop',
        type: 'project',
        description:
          'Choose one vivid neighborhood or family snapshot and draft a 12-line free-verse poem using at least three sensory details and deliberate line breaks.',
        estimatedMinutes: 25,
        reflectionPrompt: 'Where did breaking a line early spotlight an unexpected emotion?',
        requiresParentPin: false,
      },
    ],
  },

  // TEACHER RESOURCES
  {
    id: 'g4-ckla-res',
    title: 'Teacher Resources & CKLA Pacing',
    kind: 'teacher_resources',
    standards: ['CCSS.ELA.4', 'CKLA.4'],
    lessons: [],
    resources: [
      {
        id: 'g4-ckla-res-pacing',
        title: 'CKLA Grade 4 Full-Year 8-Unit Pacing Guide',
        kind: 'pacing_guide',
        description: 'Official Core Knowledge Language Arts Grade 4 domain progression integrating reading, grammar, morphology, and writing.',
        body: `### CKLA Grade 4 Pacing Guide
- **Unit 1**: Personal Narratives (*Brown Girl Dreaming*) — 4 weeks
- **Unit 2**: Empires in the Middle Ages — 6 weeks
- **Unit 3**: Poetry (*Listen, My Children*) — 3 weeks
- **Unit 4**: *Eureka! Student Inventor* — 4 weeks
- **Unit 5**: Geology (*The Changing Earth*) — 5 weeks
- **Unit 6**: Contemporary Fiction & Literary Analysis — 4 weeks
- **Unit 7**: The American Revolution & Constitution — 5 weeks
- **Unit 8**: *Treasure Island* Adventure Fiction — 5 weeks`,
      },
    ],
  },
]
