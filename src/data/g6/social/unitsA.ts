import { Unit } from '../../../types'
import { G6_SOC_BANKS } from './banks'

export const CKHG_G6_ATTR =
  'Adapted from Core Knowledge History and Geography (CKHG) Grade 6 (CC BY-NC-SA 4.0), Core Knowledge Foundation. Free Student Readers at coreknowledge.org.'

const U_DESERTS = 'https://www.coreknowledge.org/free-resource/ckhg-unit-1-world-deserts/'
const U_GR_ROME = 'https://www.coreknowledge.org/free-resource/ckhg-unit-2-ancient-greece-rome/'
const U_ENLIGHT = 'https://www.coreknowledge.org/free-resource/ckhg-unit-3-enlightenment/'
const U_FRENCH =
  'https://www.coreknowledge.org/free-resource/ckhg-unit-4-the-french-revolution-and-romanticism/'

export const G6_SOCIAL_UNITS_A: Unit[] = [
  // UNIT 1: WORLD DESERTS (CKHG Grade 6 Unit 1)
  {
    id: 'g6-soc-u1',
    title: 'Unit 1: World Deserts (CKHG)',
    standards: ['C3.D2.Geo.2.6-8', 'C3.D2.Geo.4.6-8', 'OH.6.SS.5'],
    lessons: [
      {
        id: 'g6-soc-u1-l1',
        unitId: 'g6-soc-u1',
        title: 'Lesson 1: Latitude, Rain Shadows & Why Deserts Form',
        kind: 'lesson',
        partOf: 'CKHG Grade 6 Unit 1, Chapters 1–2',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–2, World Deserts Reader',
        videoUrl: U_DESERTS,
        videoTitle: 'CKHG Grade 6: Global Climate Belts & Desert Formation',
        attribution: CKHG_G6_ATTR,
        keyVocabulary: [
          { term: 'Arid Climate', definition: 'Dry region receiving under ten inches of rain or snow each year.' },
          { term: 'Rain Shadow', definition: 'Dry zone on a mountain range’s sheltered leeward side after moist air cools and rains.' },
          { term: 'Oasis', definition: 'Fertile desert patch where underground spring water or an aquifer reaches the surface.' },
        ],
        reading: `Across Earth’s continents stretch vast deserts covering nearly one-fifth of all dry land. Contrary to popular movies of endless yellow sand dunes, deserts include rocky plateaus, gravel plains, salt flats, and even bitterly cold basins! What unites every desert is scarcity of precipitation: receiving less than ten inches (25 centimeters) of rain or snow in an average year.

Geographers trace deserts to three main atmospheric engines. Near 30 degrees north and south latitude—such as Africa’s Sahara and Australia’s Outback—dry, sinking subtropical air warms as it descends, evaporating clouds rather than forming rain. Elsewhere, soaring mountains like the Andes trap wet ocean winds on one slope, casting a dry rain shadow across South America’s Atacama Desert, Earth’s driest nonpolar region.`,
        principles: [
          {
            id: 'p-g6-soc-des-1',
            title: 'Geographic Causes of World Deserts',
            standard: 'OH.6.SS.5',
            summary: 'Explain how latitude wind belts, cold currents, and mountain rain shadows form major world deserts.',
            bank: G6_SOC_BANKS.worldDeserts,
          },
        ],
      },
      {
        id: 'g6-soc-u1-l2',
        unitId: 'g6-soc-u1',
        title: 'Lesson 2: Desert Cultures — Sahara, Kalahari, Gobi & Atacama',
        kind: 'lesson',
        partOf: 'CKHG Grade 6 Unit 1, Chapters 3–5',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 3–5, World Deserts Reader',
        videoUrl: U_DESERTS,
        videoTitle: 'CKHG Grade 6: Human Adaptation & Desert Ecosystems',
        attribution: CKHG_G6_ATTR,
        keyVocabulary: [
          { term: 'Pastoral Nomads', definition: 'People moving seasonally with herds of camels, goats, or sheep toward water and pasture.' },
          { term: 'Wadi', definition: 'Dry rocky streambed that stays empty most of the year until sudden flash floods.' },
          { term: 'Adaptation', definition: 'Biological trait or cultural tool helping organisms survive intense heat and drought.' },
        ],
        reading: `Deserts test survival, yet human societies and wildlife thrive there through ingenious adaptation. In southern Africa’s Kalahari Basin, San hunters read faint tracks in red sand and store moisture in ostrich eggshells buried for dry months. Across the sprawling Sahara, Tuareg and Berber pastoralists travel between shaded oases guided by stars, winds, and resilient camels.

Far across Central Asia lies the Gobi Desert, framed by northern plateaus where winter winds plunge far below freezing while summers sizzle. Desert architecture everywhere echoes climate wisdom: thick earthen mudbrick walls shade interiors by day and release warmth during chilly desert nights.`,
        principles: [
          {
            id: 'p-g6-soc-des-2',
            title: 'Human Adaptation in Arid Landscapes',
            standard: 'C3.D2.Geo.4.6-8',
            summary: 'Compare Sahara, Kalahari, Gobi, and Atacama landscapes and human adaptation strategies.',
            bank: G6_SOC_BANKS.worldDeserts,
          },
        ],
      },
      {
        id: 'g6-soc-u1-test',
        unitId: 'g6-soc-u1',
        title: 'Unit 1 Checkpoint: World Deserts',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review World Deserts Reader & Map Key',
        videoUrl: U_DESERTS,
        videoTitle: 'CKHG Unit 1 Assessment: World Deserts',
        attribution: CKHG_G6_ATTR,
        reading: 'Unit 1 assessment checking desert climate causes, Sahara/Atacama/Kalahari/Gobi geography, rain shadows, and oases.',
        principles: [
          {
            id: 'p-g6-soc-u1-t',
            title: 'World Deserts Mastery',
            standard: 'OH.6.SS.5',
            summary: 'Demonstrate map literacy and climate understanding across world desert biomes.',
            bank: G6_SOC_BANKS.worldDeserts,
          },
        ],
      },
    ],
  },

  // UNIT 2: ANCIENT GREECE AND ROME (CKHG Grade 6 Unit 2)
  {
    id: 'g6-soc-u2',
    title: 'Unit 2: Ancient Greece and Rome (CKHG)',
    standards: ['C3.D2.His.1.6-8', 'OH.6.SS.9', 'OH.6.SS.10'],
    lessons: [
      {
        id: 'g6-soc-u2-l1',
        unitId: 'g6-soc-u2',
        title: 'Lesson 1: Athenian Democracy, Sparta & Greek Philosophy',
        kind: 'lesson',
        partOf: 'CKHG Grade 6 Unit 2, Chapters 1–3',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–3, Ancient Greece & Rome Reader',
        videoUrl: U_GR_ROME,
        videoTitle: 'CKHG Grade 6: Athens, Sparta & Classical Philosophy',
        attribution: CKHG_G6_ATTR,
        keyVocabulary: [
          { term: 'Polis', definition: 'Independent Greek city-state centering on a fortified acropolis and civic marketplace.' },
          { term: 'Direct Democracy', definition: 'Civic system in which eligible Athenian citizens debated and voted on every law personally.' },
          { term: 'Socratic Method', definition: 'Asking probing follow-up questions to uncover assumptions and clarify reasoned truth.' },
        ],
        reading: `Rugged mountains and scattered Aegean islands separated ancient Greece into dozens of fiercely proud city-states, each called a polis. Two rivals defined opposite models of civic life. Sparta organized society around strict military discipline and obedience, while fifth-century Athens built the world’s earliest direct democracy—gathering male citizens atop the Pnyx hill to debate war, trade, and law face-to-face.

Athenian curiosity also sparked classical philosophy. Thinkers such as Socrates, Plato, and Aristotle insisted that human reason could examine ethics, science, and justice rather than accepting custom blindly. Their dialogues and civic ideals left a vocabulary—democracy, citizen, philosophy, drama—still used around the world.`,
        principles: [
          {
            id: 'p-g6-soc-gr-1',
            title: 'Greek City-States & Civic Foundations',
            standard: 'OH.6.SS.9',
            summary: 'Compare Athenian direct democracy and Spartan discipline, and trace Greek philosophical traditions.',
            bank: G6_SOC_BANKS.greeceRome,
          },
        ],
      },
      {
        id: 'g6-soc-u2-l2',
        unitId: 'g6-soc-u2',
        title: 'Lesson 2: Roman Republic, Twelve Tables & Imperial Engineering',
        kind: 'lesson',
        partOf: 'CKHG Grade 6 Unit 2, Chapters 4–7',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 4–7, Ancient Greece & Rome Reader',
        videoUrl: U_GR_ROME,
        videoTitle: 'CKHG Grade 6: Roman Law, Republic & Engineering',
        attribution: CKHG_G6_ATTR,
        keyVocabulary: [
          { term: 'Republic', definition: 'Government where citizens elect representatives and leaders rather than obeying a king.' },
          { term: 'Twelve Tables', definition: 'Rome’s earliest written public law code carved onto bronze tablets in the Forum.' },
          { term: 'Aqueduct', definition: 'Elevated stone bridge and channel carrying clean mountain water into Roman cities.' },
        ],
        reading: `On Italy’s Tiber River, Romans overthrew their last king in 509 BCE and built a Republic designed to check single-person power. Voters elected two annual consuls, Senate elders advised policy, and written laws—the Twelve Tables—were posted openly in the Forum so ordinary plebeians knew every legal protection.

As Rome expanded from Spain to Syria, civil wars eventually toppled the Republic, turning power over to emperors starting with Augustus. Across two centuries of Pax Romana stability, Roman engineers bound the Mediterranean together with paved highways, concrete domes, amphitheaters, and soaring aqueducts carrying fresh water across deep valleys.`,
        principles: [
          {
            id: 'p-g6-soc-gr-2',
            title: 'Roman Republic, Rule of Law & Infrastructure',
            standard: 'OH.6.SS.10',
            summary: 'Analyze the Roman Republic’s balanced government, written legal codes, and engineering achievements.',
            bank: G6_SOC_BANKS.greeceRome,
          },
        ],
      },
      {
        id: 'g6-soc-u2-test',
        unitId: 'g6-soc-u2',
        title: 'Unit 2 Checkpoint: Ancient Greece and Rome',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review Ancient Greece & Rome Reader',
        videoUrl: U_GR_ROME,
        videoTitle: 'CKHG Unit 2 Assessment: Classical Mediterranean',
        attribution: CKHG_G6_ATTR,
        reading: 'Unit 2 checkpoint reviewing Athenian direct democracy, Socratic inquiry, Roman Republic institutions, Twelve Tables, and aqueduct engineering.',
        principles: [
          {
            id: 'p-g6-soc-u2-t',
            title: 'Classical Greece & Rome Mastery',
            standard: 'OH.6.SS.9',
            summary: 'Synthesize classical political systems and lasting cultural legacies.',
            bank: G6_SOC_BANKS.greeceRome,
          },
        ],
      },
    ],
  },

  // UNIT 3: THE ENLIGHTENMENT (CKHG Grade 6 Unit 3)
  {
    id: 'g6-soc-u3',
    title: 'Unit 3: The Enlightenment (CKHG)',
    standards: ['C3.D2.Civ.2.6-8', 'OH.6.SS.9'],
    lessons: [
      {
        id: 'g6-soc-u3-l1',
        unitId: 'g6-soc-u3',
        title: 'Lesson 1: Age of Reason — Locke, Montesquieu, Voltaire & Rousseau',
        kind: 'lesson',
        partOf: 'CKHG Grade 6 Unit 3, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, The Enlightenment Reader',
        videoUrl: U_ENLIGHT,
        videoTitle: 'CKHG Grade 6: Enlightenment Philosophers & Natural Rights',
        attribution: CKHG_G6_ATTR,
        keyVocabulary: [
          { term: 'Natural Rights', definition: 'Freedoms like life, liberty, and property belonging to every person from birth.' },
          { term: 'Separation of Powers', definition: 'Splitting government authority across legislative, executive, and judicial branches.' },
          { term: 'Social Contract', definition: 'Agreement in which citizens consent to fair laws in exchange for mutual protection.' },
        ],
        reading: `Inspired by Scientific Revolution discoveries like Isaac Newton’s laws of motion, 18th-century European writers asked a daring question: if reason reveals order in planets and gravity, could reason also design fairer human governments? Historians call this lively intellectual awakening the Enlightenment, or Age of Reason.

In England, John Locke argued that every human being possesses natural rights to life, liberty, and property—and if monarchs violate that trust, citizens may replace them. In France, Baron de Montesquieu urged splitting power into three balanced branches, Voltaire defended free speech against censorship, and Jean-Jacques Rousseau declared that rightful authority flows from the social contract of ordinary citizens. Their books crossed the Atlantic directly onto desks in Philadelphia.`,
        principles: [
          {
            id: 'p-g6-soc-enl-1',
            title: 'Enlightenment Principles & Modern Democracy',
            standard: 'C3.D2.Civ.2.6-8',
            summary: 'Connect Locke, Montesquieu, Voltaire, and Rousseau to natural rights and constitutional government.',
            bank: G6_SOC_BANKS.enlightenment,
          },
        ],
      },
      {
        id: 'g6-soc-u3-test',
        unitId: 'g6-soc-u3',
        title: 'Unit 3 Checkpoint: The Enlightenment',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review The Enlightenment Reader',
        videoUrl: U_ENLIGHT,
        videoTitle: 'CKHG Unit 3 Assessment: The Enlightenment',
        attribution: CKHG_G6_ATTR,
        reading: 'Unit 3 assessment testing natural rights, separation of powers, free speech, and the social contract.',
        principles: [
          {
            id: 'p-g6-soc-u3-t',
            title: 'Enlightenment Thinkers Mastery',
            standard: 'C3.D2.Civ.2.6-8',
            summary: 'Match key Enlightenment thinkers to their foundational civic principles.',
            bank: G6_SOC_BANKS.enlightenment,
          },
        ],
      },
    ],
  },

  // UNIT 4: THE FRENCH REVOLUTION AND ROMANTICISM (CKHG Grade 6 Unit 4)
  {
    id: 'g6-soc-u4',
    title: 'Unit 4: The French Revolution and Romanticism (CKHG)',
    standards: ['C3.D2.His.14.6-8', 'C3.D2.Civ.10.6-8'],
    lessons: [
      {
        id: 'g6-soc-u4-l1',
        unitId: 'g6-soc-u4',
        title: 'Lesson 1: Three Estates, Bastille Day & Declaration of Rights',
        kind: 'lesson',
        partOf: 'CKHG Grade 6 Unit 4, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, French Revolution & Romanticism Reader',
        videoUrl: U_FRENCH,
        videoTitle: 'CKHG Grade 6: Causes & Course of the French Revolution',
        attribution: CKHG_G6_ATTR,
        keyVocabulary: [
          { term: 'Three Estates', definition: 'France’s unequal pre-1789 social orders: Clergy, Nobility, and Commoners.' },
          { term: 'Bastille', definition: 'Royal fortress-prison in Paris stormed by citizens on July 14, 1789.' },
          { term: 'Popular Sovereignty', definition: 'Principle that ultimate political power belongs to citizens rather than kings.' },
        ],
        reading: `By 1789, France stood deep in debt while poor harvests pushed bread prices out of reach. Yet royal taxes fell almost solely upon the Third Estate—peasants, city artisans, and doctors or merchants making up 97 percent of France—while First Estate clergy and Second Estate nobles paid almost nothing.

On July 14, 1789, angry Parisians stormed the Bastille fortress, launching revolution. Weeks later, the National Assembly issued the Declaration of the Rights of Man and of the Citizen, proclaiming legal equality and free expression. Soon, however, foreign wars and internal fear spiraled into the harsh Reign of Terror under Maximilien Robespierre, opening a door for general Napoleon Bonaparte to seize order.`,
        principles: [
          {
            id: 'p-g6-soc-fr-1',
            title: 'Revolutionary Upheaval & Citizen Rights',
            standard: 'C3.D2.His.14.6-8',
            summary: 'Explain inequality across the Three Estates, Bastille Day, and shifts during the French Revolution.',
            bank: G6_SOC_BANKS.frenchRev,
          },
        ],
      },
      {
        id: 'g6-soc-u4-l2',
        unitId: 'g6-soc-u4',
        title: 'Lesson 2: Napoleon’s Europe & the Romantic Awakening',
        kind: 'lesson',
        partOf: 'CKHG Grade 6 Unit 4, Chapters 5–7',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 5–7, French Revolution & Romanticism Reader',
        videoUrl: U_FRENCH,
        videoTitle: 'CKHG Grade 6: Napoleon & the Romantic Movement',
        attribution: CKHG_G6_ATTR,
        keyVocabulary: [
          { term: 'Napoleonic Code', definition: 'Unified French legal code preserving equality before law while curbing civic freedoms.' },
          { term: 'Romanticism', definition: 'Early-1800s cultural movement celebrating untamed nature, deep emotion, and imagination.' },
          { term: 'Waterloo', definition: '1815 battle ending Napoleon’s European empire after allied armies defeated France.' },
        ],
        reading: `Crowded Europe watched anxiously as Napoleon Bonaparte crowned himself Emperor in 1804, reorganized laws under the Napoleonic Code, and reshaped borders from Spain to Germany before suffering disaster in Russia and final defeat at Waterloo (1815).

Out of revolutionary turbulence and cold mechanical reason rose a fierce artistic counter-wave: Romanticism! Poets like William Wordsworth and Samuel Taylor Coleridge, novelists like Mary Shelley, and composers like Ludwig van Beethoven turned away from rigid rules to celebrate stormy mountains, heroic folklore, freedom, and powerful human emotion.`,
        principles: [
          {
            id: 'p-g6-soc-fr-2',
            title: 'Napoleonic Era & Romantic Culture',
            standard: 'C3.D2.His.14.6-8',
            summary: 'Describe Napoleon’s legacy and contrast Romanticism’s ideals with strict Enlightenment reason.',
            bank: G6_SOC_BANKS.frenchRev,
          },
        ],
      },
      {
        id: 'g6-soc-u4-test',
        unitId: 'g6-soc-u4',
        title: 'Unit 4 Checkpoint: French Revolution & Romanticism',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review French Revolution & Romanticism Reader',
        videoUrl: U_FRENCH,
        videoTitle: 'CKHG Unit 4 Assessment: French Revolution & Romanticism',
        attribution: CKHG_G6_ATTR,
        reading: 'Unit 4 assessment reviewing the Three Estates, July 14 Bastille Day, Rights of Man, Napoleon Bonaparte, and Romanticism.',
        principles: [
          {
            id: 'p-g6-soc-u4-t',
            title: 'French Revolution & Romanticism Mastery',
            standard: 'C3.D2.His.14.6-8',
            summary: 'Analyze causes, turning points, and cultural shifts of revolutionary Europe.',
            bank: G6_SOC_BANKS.frenchRev,
          },
        ],
      },
    ],
  },
]
