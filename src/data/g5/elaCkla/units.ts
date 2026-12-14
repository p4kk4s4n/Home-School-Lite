import { Unit } from '../../../types'
import { G5_CKLA_BANKS } from './banks'

export const CKLA_G5_ATTR =
  'Adapted from Core Knowledge Language Arts (CKLA) Grade 5 (CC BY-NC-SA 4.0), Core Knowledge Foundation. Official unit resources at coreknowledge.org.'

const U1_GUERO = 'https://www.coreknowledge.org/free-resource/ckla-unit-1-they-call-me-guero-g5/'
const U2_EARLY_AMER =
  'https://www.coreknowledge.org/free-resource/ckla-unit-2-early-american-civilizations/'
const U3_POETRY = 'https://www.coreknowledge.org/free-resource/ckla-unit-7-poetry/'
const U4_DON_QUIXOTE =
  'https://www.coreknowledge.org/free-resource/ckla-unit-3-adventures-of-dondon-quixote/'
const U5_RENAISSANCE = 'https://www.coreknowledge.org/free-resource/ckla-unit-4-the-renaissance/'
const U6_REFORMATION = 'https://www.coreknowledge.org/free-resource/ckla-unit-6-the-reformation/'
const U7_MIDSUMMER =
  'https://www.coreknowledge.org/free-resource/ckla-unit-5-a-midsummer-nights-dream/'
const U8_NATIVE = 'https://www.coreknowledge.org/free-resource/ckla-unit-8-native-americans/'
const G5_SCOPE =
  'https://www.coreknowledge.org/wp-content/uploads/2017/03/G5_CKLA_Detailed_ScopeSequence.pdf'

export const G5_ELA_CKLA_UNITS: Unit[] = [
  // UNIT 1: PERSONAL NARRATIVES
  {
    id: 'g5-ckla-u1',
    title: 'Unit 1: Personal Narratives — Voice, Dialogue & Revision (CKLA)',
    standards: ['RL.5.6', 'W.5.3', 'W.5.5'],
    lessons: [
      {
        id: 'g5-ckla-u1-l1',
        unitId: 'g5-ckla-u1',
        title: 'Lesson 1: Narrative Voice, Vivid Verbs & Reflection',
        kind: 'lesson',
        partOf: 'CKLA G5 Unit 1, Lessons 1–8',
        estimatedMinutes: 15,
        readerRef: 'Unit 1: Personal Narratives & Memoir Readings',
        videoUrl: U1_GUERO,
        videoTitle: 'CKLA Grade 5: Authentic Voice, Vivid Verbs & Tone',
        attribution: CKLA_G5_ATTR,
        keyVocabulary: [
          { term: 'Authorial Voice', definition: 'Distinct personality, rhythm, and perspective heard right through a narrator’s words.' },
          { term: 'Vivid Verb', definition: 'Exact action verb (trudged, bolted, whispered) conveying mood far better than generic "went" or "walked."' },
          { term: 'Revision vs. Editing', definition: 'Reshaping flow, scenes, and voice (revision) before fixing punctuation and spelling (editing).' },
        ],
        reading: `Entering fifth grade in CKLA Unit 1, readers examine masterful short personal narratives and verse memoirs—including *They Call Me Güero* and compelling autobiographical stories—to see how authors turn brief real-life moments into unforgettable literature! Rather than racing through five unconnected days, powerful memoirists linger tightly inside one meaningful turning point and speak to readers with an unmistakable personal **voice**.

As you revise your own Grade 5 personal narrative, hunt down vague generic verbs like *walked*, *said*, and *looked*. Replacing *"We walked inside slowly"* with *"We tiptoed past the creaking floorboards"* delivers crisp action and suspense simultaneously! Then step back during revision to verify that natural dialogue sounds honest, transitions connect moments cleanly, and your closing paragraph reflects meaningfully on how that experience changed your perspective.`,
        principles: [
          {
            id: 'p-g5-ckla-pn',
            title: 'Voice, Vivid Verbs & Narrative Revision',
            standard: 'RL.5.6 / W.5.3',
            summary: 'Analyze authentic memoir voice and strengthen personal narratives with vivid verbs and thoughtful revision.',
            bank: G5_CKLA_BANKS.personalNarratives,
          },
        ],
      },
    ],
  },

  // UNIT 2: EARLY AMERICAN CIVILIZATIONS (Maya, Aztec, Inca Literacy)
  {
    id: 'g5-ckla-u2',
    title: 'Unit 2: Early American Civilizations — Clauses, Prefixes & Codex Essays (CKLA)',
    standards: ['RI.5.3', 'L.5.4b', 'W.5.2'],
    lessons: [
      {
        id: 'g5-ckla-u2-l1',
        unitId: 'g5-ckla-u2',
        title: 'Lesson 1: Fragments, Run-Ons, Prefixes il-/ir- & Compare-Contrast',
        kind: 'lesson',
        partOf: 'CKLA G5 Unit 2, Lessons 1–15',
        estimatedMinutes: 15,
        readerRef: 'Read Maya, Aztec, and Inca Reader (CKLA G5 U2)',
        videoUrl: U2_EARLY_AMER,
        videoTitle: 'CKLA Grade 5: Sentences, Prefixes & Compare-Contrast Writing',
        attribution: CKLA_G5_ATTR,
        keyVocabulary: [
          { term: 'Sentence Fragment', definition: 'Incomplete group of words missing either a clear subject, complete verb predicate, or full thought.' },
          { term: 'Run-On Sentence', definition: 'Two complete independent clauses fused improperly with zero separating punctuation.' },
          { term: 'Prefixes il- / ir-', definition: 'Negative prefixes meaning "not" used before words starting with L (illogical) or R (irregular).' },
        ],
        reading: `Reading CKLA Unit 2’s rich nonfiction texts on ancient Maya cities, Aztec Tenochtitlan, and Inca mountain terraces equips students to write structured compare-and-contrast essays—while tightening everyday sentence mechanics! Two frequent sentence traps weaken expository paragraphs: **fragments** (*"Carved stepped pyramids in dense rainforest."*—who did it?) and **run-ons** (*"Maya scribes wrote bark books Aztec farmers built chinampas."*—two complete thoughts smashed flat without punctuation). Fix fragments by adding the missing subject or verb, and split run-ons cleanly with a period, semicolon, or comma + coordinating conjunction!

Morphology also sharpens vocabulary right across ancient-history readings: notice how **in-** morphs gracefully into **il-** before L (*illiterate*, *illogical*) and **ir-** before R (*irregular*, *irresponsible*), reversing base adjectives cleanly to mean *not*.`,
        principles: [
          {
            id: 'p-g5-ckla-ea',
            title: 'Sentence Completeness & Prefixes il-/ir-',
            standard: 'L.5.4b / W.5.2',
            summary: 'Eliminate fragments and run-ons, decode il-/ir- words, and compose compare-and-contrast informational essays.',
            bank: G5_CKLA_BANKS.earlyAmericasPoetry,
          },
        ],
      },
    ],
  },

  // UNIT 3: POETRY
  {
    id: 'g5-ckla-u3',
    title: 'Unit 3: Poetry — Extended Metaphor, Meter & Poetic Tone (CKLA)',
    standards: ['RL.5.4', 'RL.5.5', 'W.5.4'],
    lessons: [
      {
        id: 'g5-ckla-u3-l1',
        unitId: 'g5-ckla-u3',
        title: 'Lesson 1: Extended Metaphors, Meter & Tone Shifts in Verse',
        kind: 'lesson',
        partOf: 'CKLA G5 Poetry Unit',
        estimatedMinutes: 15,
        readerRef: 'Read Grade 5 Poetry Anthology',
        videoUrl: U3_POETRY,
        videoTitle: 'CKLA Grade 5: Extended Metaphor, Tone & Meter',
        attribution: CKLA_G5_ATTR,
        keyVocabulary: [
          { term: 'Extended Metaphor', definition: 'A central figurative comparison woven cleanly across multiple lines or an entire poem.' },
          { term: 'Tone', definition: 'The speaker’s emotional attitude toward the subject—joyful, mournful, defiant, or playful.' },
          { term: 'Meter', definition: 'Patterned rhythm of stressed and unstressed beats echoing cleanly across lines.' },
        ],
        reading: `Grade 5 CKLA Poetry deepens close literary listening across memorable verse by Emily Dickinson, Langston Hughes, Robert Frost, and William Blake. Whereas a quick simile flashes once in a single line, fifth-grade readers trace **extended metaphors** carried gracefully from opening stanza to finale—such as comparing perseverance through hard obstacles directly to climbing a splintered, crystal-dark staircase (*"Life for me ain’t been no crystal stair"*).

Careful readers also listen for **tone**—how crisp consonant sounds, short urgent rhythms, and vivid verbs tilt a poem toward playful humor, quiet wonder, or determined strength—before drafting and revising original poems inside their Poet’s Journals!`,
        principles: [
          {
            id: 'p-g5-ckla-po',
            title: 'Extended Metaphors, Meter & Tone',
            standard: 'RL.5.4 / RL.5.5',
            summary: 'Analyze extended metaphors, patterned rhythm/meter, and emotional tone shifts in fifth-grade poetry.',
            bank: G5_CKLA_BANKS.earlyAmericasPoetry,
          },
        ],
      },
    ],
  },

  // UNIT 4: ADVENTURES OF DON QUIXOTE
  {
    id: 'g5-ckla-u4',
    title: 'Unit 4: Adventures of Don Quixote — Persuasion, Suffixes & Irony (CKLA)',
    standards: ['RL.5.3', 'W.5.1', 'L.5.4b'],
    lessons: [
      {
        id: 'g5-ckla-u4-l1',
        unitId: 'g5-ckla-u4',
        title: 'Lesson 1: Idealism vs. Realism, Suffix -ness & Persuasive Essays',
        kind: 'lesson',
        partOf: 'CKLA G5 Unit 3/4, Lessons 1–15',
        estimatedMinutes: 15,
        readerRef: 'Read Adventures of Don Quixote Guide',
        videoUrl: U4_DON_QUIXOTE,
        videoTitle: 'CKLA Grade 5: Don Quixote, Characterization & Persuasive Writing',
        attribution: CKLA_G5_ATTR,
        keyVocabulary: [
          { term: 'Parody & Irony', definition: 'Comedic contrast highlighting the gap between chivalric fantasy and dusty everyday Spanish reality.' },
          { term: 'Suffix -ness', definition: 'Noun-forming ending naming a quality or state (gentle -> gentleness; foolish -> foolishness).' },
          { term: 'Counterargument & Transition', definition: 'Linking contrasting reasons smoothly with transitions like "however," "nevertheless," and "therefore."' },
        ],
        reading: `Published in Spain in 1605 by Miguel de Cervantes, *Adventures of Don Quixote* sparkles as one of world literature’s warmest, funniest masterpieces! Swept away reading ancient knighthood tales, elderly gentleman Alonso Quixano dons rusty family armor, renames himself knight-errant Don Quixote, convinces practical squire Sancho Panza to ride beside him on a donkey, and charges bravely at spinning countryside windmills convinced they are sinister four-armed giants!

As readers watch humorous **irony** unfold between Don Quixote’s noble dreams and Sancho Panza’s salty, bread-and-cheese realism, Unit 4 challenges writers to answer a classic persuasive debate: *Are Don Quixote’s good intentions enough to justify his wild actions?* Crafting crisp essays pairs **-ness** abstract nouns (*nobleness*, *kindness*, *recklessness*) with smooth logical transitions (*however*, *moreover*, *consequently*) to weigh evidence cleanly on both sides!`,
        principles: [
          {
            id: 'p-g5-ckla-dq',
            title: 'Literary Foil Characters, -ness & Persuasive Transitions',
            standard: 'RL.5.3 / W.5.1',
            summary: 'Compare Quixote and Sancho as contrasting characters, apply suffix -ness, and organize persuasive arguments.',
            bank: G5_CKLA_BANKS.donQuixote,
          },
        ],
      },
      {
        id: 'g5-ckla-u4-test',
        unitId: 'g5-ckla-u4',
        title: 'Units 1–4 Mid-Year Exam: Voice, Poetry, Clauses & Don Quixote',
        kind: 'unit_test',
        estimatedMinutes: 16,
        readerRef: 'Mid-Year Assessment (Units 1–4)',
        videoUrl: G5_SCOPE,
        videoTitle: 'CKLA Grade 5 Mid-Year Assessment',
        attribution: CKLA_G5_ATTR,
        questionCount: 8,
        reading: `Mid-year assessment synthesizing narrative voice and vivid verbs, fragments vs. run-ons, prefixes il-/ir-, extended poetic metaphors, Don Quixote character foils, and persuasive transitions.`,
        principles: [
          {
            id: 'p-g5-ckla-u4-t1',
            title: 'Clauses & Poetic Language',
            standard: 'L.5.4b / RL.5.5',
            summary: 'Master complete sentence punctuation and extended metaphors.',
            bank: G5_CKLA_BANKS.earlyAmericasPoetry,
          },
          {
            id: 'p-g5-ckla-u4-t2',
            title: 'Character & Persuasive Reasoning',
            standard: 'RL.5.3 / W.5.1',
            summary: 'Synthesize literary foils, suffix -ness, and persuasive essay logic.',
            bank: G5_CKLA_BANKS.donQuixote,
          },
        ],
      },
    ],
  },

  // UNIT 5: THE RENAISSANCE (ELA Literacy)
  {
    id: 'g5-ckla-u5',
    title: 'Unit 5: The Renaissance — Correlative Conjunctions, Prepositions & Biographies (CKLA)',
    standards: ['RI.5.2', 'L.5.1a', 'L.5.1e'],
    lessons: [
      {
        id: 'g5-ckla-u5-l1',
        unitId: 'g5-ckla-u5',
        title: 'Lesson 1: Prepositional Phrases, Correlative Conjunctions & Artist Bios',
        kind: 'lesson',
        partOf: 'CKLA G5 Renaissance Unit',
        estimatedMinutes: 15,
        readerRef: 'Read Patrons, Artists, and Scholars Reader',
        videoUrl: U5_RENAISSANCE,
        videoTitle: 'CKLA Grade 5: Renaissance Biographies & Conjunction Pairs',
        attribution: CKLA_G5_ATTR,
        keyVocabulary: [
          { term: 'Correlative Conjunctions', definition: 'Matched conjunction teams linking equal ideas: both/and, either/or, neither/nor, not only/but also.' },
          { term: 'Prepositional Phrase', definition: 'Preposition plus noun object adding location, time, or direction detail ("inside Florence’s workshop").' },
          { term: 'Biography Sketch', definition: 'Focused factual profile highlighting an artist’s training, signature works, and lasting influence.' },
        ],
        reading: `Exploring Michelangelo’s Sistine Chapel scaffolds and Leonardo’s notebooks inside CKLA’s Renaissance unit builds sharp grammatical precision alongside research writing! When summarizing multi-talented Renaissance creators, **correlative conjunction pairs** tie balanced facts cleanly together: *"Michelangelo excelled **not only** as a marble sculptor **but also** as a ceiling fresco painter."* Remember never to mix partners (*neither* pairs strictly with *nor*, *either* with *or*, *both* with *and*).

Prepositional phrases—starting with words like *during*, *beneath*, *across*, and *toward*—help biography writers anchor historic dates and workshops smoothly (*"During the 1490s, merchants in northern Italy funded bright murals"*).`,
        principles: [
          {
            id: 'p-g5-ckla-ren',
            title: 'Prepositions, Correlative Pairs & Biography Research',
            standard: 'L.5.1a / L.5.1e',
            summary: 'Use prepositional phrases and correlative conjunction pairs accurately while drafting Renaissance biographies.',
            bank: G5_CKLA_BANKS.renaissanceReformation,
          },
        ],
      },
    ],
  },

  // UNIT 6: THE REFORMATION (ELA Literacy)
  {
    id: 'g5-ckla-u6',
    title: 'Unit 6: The Reformation — Comparing Multiple Accounts & Interjections (CKLA)',
    standards: ['RI.5.6', 'RI.5.9', 'W.5.7'],
    lessons: [
      {
        id: 'g5-ckla-u6-l1',
        unitId: 'g5-ckla-u6',
        title: 'Lesson 1: Point of View Across Historical Accounts & Prefixes en-',
        kind: 'lesson',
        partOf: 'CKLA G5 Reformation Unit',
        estimatedMinutes: 15,
        readerRef: 'Read Shifts in Power Reader (CKLA G5 U6)',
        videoUrl: U6_REFORMATION,
        videoTitle: 'CKLA Grade 5: Comparing Print Perspectives & Sources',
        attribution: CKLA_G5_ATTR,
        keyVocabulary: [
          { term: 'Multiple Accounts', definition: 'Comparing reports written by different observers to spot shared facts versus distinct viewpoints.' },
          { term: 'Interjection', definition: 'Short emotional exclamation ("Aha!", "Alas,") set off cleanly by comma or exclamation point.' },
        ],
        reading: `As 1500s printing presses multiplied leaflets across Europe, readers suddenly faced competing viewpoints side by side on identical events! Grade 5 CKLA Reformation studies train young readers to become critical historians by comparing **multiple informational accounts** on Gutenberg’s press, Martin Luther’s debates, and Copernicus’s sun-centered astronomy—spotting where sources agree on documented facts versus where personal beliefs shape tone and word choice.

Students also examine crisp **interjections** (*"Wait, did Galileo see Jupiter’s moons?"* / *"Bravo!"*) punctuated cleanly without breaking formal historical report tone.`,
        principles: [
          {
            id: 'p-g5-ckla-ref',
            title: 'Analyzing Multiple Accounts & Interjections',
            standard: 'RI.5.6 / RI.5.9',
            summary: 'Compare perspectives across two or more accounts of an event and punctuate interjections accurately.',
            bank: G5_CKLA_BANKS.renaissanceReformation,
          },
        ],
      },
    ],
  },

  // UNIT 7: A MIDSUMMER NIGHT'S DREAM
  {
    id: 'g5-ckla-u7',
    title: "Unit 7: A Midsummer Night's Dream — Drama, Stage Directions & Verse (CKLA)",
    standards: ['RL.5.5', 'RL.5.7', 'SL.5.6'],
    lessons: [
      {
        id: 'g5-ckla-u7-l1',
        unitId: 'g5-ckla-u7',
        title: 'Lesson 1: Play Script Structure, Stagecraft & Dramatic Comedy',
        kind: 'lesson',
        partOf: 'CKLA G5 Shakespeare Unit',
        estimatedMinutes: 15,
        readerRef: "Read A Midsummer Night's Dream Adaptation",
        videoUrl: U7_MIDSUMMER,
        videoTitle: 'CKLA Grade 5: Shakespearean Comedy, Dialogue & Stagecraft',
        attribution: CKLA_G5_ATTR,
        keyVocabulary: [
          { term: 'Stage Directions', definition: 'Italicized script notes instructing actors on movement, mood, props, and entrances without speaking aloud.' },
          { term: 'Dramatic Irony', definition: 'Playful comedy when the audience knows a secret (like Puck’s magic flower error) that characters miss.' },
        ],
        reading: `Stepping into William Shakespeare’s enchanted Athenian forest in *A Midsummer Night’s Dream*, fifth-graders learn how reading a **play script** differs dramatically from reading a novel! With no long narrator paragraphs explaining inner thoughts, actors bring plot, misunderstandings, and humor to life purely through lively spoken **dialogue** paired with italicized **stage directions** (telling performers when to enter moonlit clearings or whisper aside cleanly).

Mischievous fairy Puck’s flower-juice mix-up creates delightful **dramatic irony**—audience members giggle watching Lysander, Demetrius, Hermia, Helena, and clumsy weaver Nick Bottom tangle themselves up while audiences already know the spell! Performing scenes aloud builds expressive reading fluency, pacing, and literary confidence.`,
        principles: [
          {
            id: 'p-g5-ckla-mids',
            title: 'Drama Elements, Stage Directions & Dramatic Irony',
            standard: 'RL.5.5',
            summary: 'Explain how dialogue scenes, acts, stage directions, and dramatic irony drive comedic plot structure.',
            bank: G5_CKLA_BANKS.midsummerNativeAmericans,
          },
        ],
      },
    ],
  },

  // UNIT 8: NATIVE AMERICANS (ELA Informational & Persuasive Writing)
  {
    id: 'g5-ckla-u8',
    title: 'Unit 8: Native Americans — Verb Tense Consistency, Commas & Persuasive Research (CKLA)',
    standards: ['RI.5.8', 'L.5.1d', 'L.5.2a'],
    lessons: [
      {
        id: 'g5-ckla-u8-l1',
        unitId: 'g5-ckla-u8',
        title: 'Lesson 1: Verb Tense Shifts, Introductory Commas & Persuasive Essays',
        kind: 'lesson',
        partOf: 'CKLA G5 Unit 8, Lessons 1–15',
        estimatedMinutes: 15,
        readerRef: 'Read Native Americans Cultures Reader (CKLA G5 U8)',
        videoUrl: U8_NATIVE,
        videoTitle: 'CKLA Grade 5: Tense Consistency, Comma Mechanics & Essays',
        attribution: CKLA_G5_ATTR,
        keyVocabulary: [
          { term: 'Verb Tense Shift', definition: 'Changing time frame mid-sentence unfairly (e.g., jumping randomly from past "carved" to present "paints").' },
          { term: 'Introductory Element Comma', definition: 'Comma placed cleanly after an opening transition or phrase before the main clause begins.' },
        ],
        reading: `Concluding CKLA Grade 5 in Unit 8, students read rich regional portraits honoring Native American architecture, diplomacy, and modern cultural resilience—synthesizing informational facts into polished persuasive essays! Two sharp Grade 5 grammar standards guide clean final editing: first, keep **verb tense consistent** inside every timeline (*"Northwest artisans felled cedar logs, hollowed canoes, and carved tall totem poles"*—all consistent past tense, avoiding careless flips like *"and carve tall poles"*); second, place **commas cleanly** after introductory elements (*"Across snowy northern plains, hunters tracked herds"*), between three or more series items, and setting off direct address (*"Reader, consider how..."*).`,
        principles: [
          {
            id: 'p-g5-ckla-nat',
            title: 'Verb Tense Control & Comma Mechanics',
            standard: 'L.5.1d / L.5.2a',
            summary: 'Eliminate unintended verb tense shifts and apply introductory, series, and direct-address comma rules.',
            bank: G5_CKLA_BANKS.midsummerNativeAmericans,
          },
        ],
      },
      {
        id: 'g5-ckla-u8-test',
        unitId: 'g5-ckla-u8',
        title: 'Unit 8 Capstone Exam: CKLA Grade 5 Literature, Grammar & Rhetoric',
        kind: 'unit_test',
        estimatedMinutes: 18,
        readerRef: 'Units 5–8 Final Assessment',
        videoUrl: G5_SCOPE,
        videoTitle: 'CKLA Grade 5 Final Assessment',
        attribution: CKLA_G5_ATTR,
        questionCount: 8,
        reading: `Final CKLA Grade 5 assessment synthesizing correlative conjunctions, prepositional phrases, multiple historical accounts, dramatic stage directions, consistent verb tenses, and advanced comma rules.`,
        principles: [
          {
            id: 'p-g5-ckla-u8-t1',
            title: 'Informational Synthesis & Conjunctions',
            standard: 'RI.5.6 / L.5.1e',
            summary: 'Demonstrate mastery of multiple source comparison and correlative conjunctions.',
            bank: G5_CKLA_BANKS.renaissanceReformation,
          },
          {
            id: 'p-g5-ckla-u8-t2',
            title: 'Drama, Tense & Comma Mastery',
            standard: 'RL.5.5 / L.5.1d',
            summary: 'Demonstrate mastery of play scripts, tense consistency, and comma rules.',
            bank: G5_CKLA_BANKS.midsummerNativeAmericans,
          },
        ],
      },
    ],
  },

  // EXPLORE
  {
    id: 'g5-ckla-explore',
    title: "Explore: Shakespeare Readers' Theater & Rhetoric",
    kind: 'explore',
    standards: ['RL.5.5', 'W.5.3'],
    lessons: [],
    exploreItems: [
      {
        id: 'g5-ckla-exp-theater',
        title: "Readers' Theater: Performing Puck & Bottom's Forest Scene",
        type: 'project',
        description:
          'Practice reading dialogue aloud with expressive pacing and stage movement cues from Unit 7.',
        estimatedMinutes: 20,
        reflectionPrompt: 'How did voice tone and stage directions change the comedy of the scene?',
        requiresParentPin: false,
      },
    ],
  },

  // TEACHER RESOURCES
  {
    id: 'g5-ckla-res',
    title: 'Teacher Resources & CKLA Pacing',
    kind: 'teacher_resources',
    standards: ['CCSS.ELA.5', 'CKLA.5'],
    lessons: [],
    resources: [
      {
        id: 'g5-ckla-res-pacing',
        title: 'CKLA Grade 5 Full-Year 8-Unit Pacing Guide',
        kind: 'pacing_guide',
        description: 'Official Core Knowledge Language Arts Grade 5 domain progression integrating literature, history, grammar, and writing.',
        body: `### CKLA Grade 5 Pacing Guide
- **Unit 1**: Personal Narratives (*They Call Me Güero* / Memoir Craft) — 4 weeks
- **Unit 2**: Early American Civilizations (*Maya, Aztec, Inca*) — 5 weeks
- **Unit 3**: Poetry — Extended Metaphor, Tone & Meter — 3 weeks
- **Unit 4**: *Adventures of Don Quixote* — 5 weeks
- **Unit 5**: The Renaissance (*Patrons, Artists, and Scholars*) — 5 weeks
- **Unit 6**: The Reformation (*Shifts in Power*) — 4 weeks
- **Unit 7**: *A Midsummer Night's Dream* (Shakespeare) — 5 weeks
- **Unit 8**: Native Americans — Persuasive Research & Editing — 5 weeks`,
      },
    ],
  },
]
