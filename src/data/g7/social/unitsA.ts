import { Unit } from '../../../types'
import { G7_SOC_BANKS } from './banks'

export const CKHG_G7_ATTR =
  'Adapted from Core Knowledge History and Geography (CKHG) Grade 7: A History of the United States, Volume 1 (CC BY-NC-SA 4.0), Core Knowledge Foundation.'

const U_US_VOL1_PRODUCT =
  'https://www.coreknowledge.org/product/a-history-of-the-united-states-volume-1-precolonial-to-the-1800s-ckhg-student-reader/'
const U_US_VOL1_PDF =
  'https://www.coreknowledge.org/wp-content/uploads/2021/04/CKHG-G7_The-US-History-Volume-1-SR.pdf'

export const G7_SOCIAL_UNITS_A: Unit[] = [
  // UNIT 1: INDIGENOUS PEOPLES & EUROPEAN EXPLORATION
  {
    id: 'g7-soc-u1',
    title: 'Unit 1: Indigenous Peoples & European Exploration (CKHG)',
    standards: ['C3.D2.His.1.6-8', 'C3.D2.Geo.4.6-8'],
    lessons: [
      {
        id: 'g7-soc-u1-l1',
        unitId: 'g7-soc-u1',
        title: 'Lesson 1: Diverse Indigenous Nations of North America',
        kind: 'lesson',
        partOf: 'CKHG US History Vol. 1, Chapter 1',
        estimatedMinutes: 15,
        readerRef: 'Read Unit 1 (Precolonial North America), US History Vol. 1 Reader',
        videoUrl: U_US_VOL1_PRODUCT,
        videoTitle: 'CKHG Grade 7: Native American Nations Before 1492',
        attribution: CKHG_G7_ATTR,
        keyVocabulary: [
          { term: 'Three Sisters', definition: 'Indigenous intercropping of corn, climbing beans, and squash sustaining villages.' },
          { term: 'Haudenosaunee Confederacy', definition: 'League of Iroquois nations practicing representative council governance in New York.' },
          { term: 'Adobe Pueblo', definition: 'Multi-story sun-dried clay apartment home engineered in the arid American Southwest.' },
        ],
        reading: `Long before European sails touched Atlantic beaches, hundreds of distinct Indigenous nations flourished from subarctic birch forests to lush Pacific cedars and sun-baked canyon mesas. Societies adapted ingeniously to regional climates: Haudenosaunee (Iroquois) communities built bark longhouses surrounded by productive Three Sisters gardens of corn, beans, and squash; Plains nations followed massive bison herds; and Ancestral Pueblo builders crafted shaded stone and adobe towns in the Southwest.

Trade paths linked Great Lakes copper mines, Atlantic shell workshops, and Gulf Coast plazas centuries prior to 1492, fostering rich diplomatic confederacies, oral histories, and intricate arts across the continent.`,
        principles: [
          {
            id: 'p-g7-soc-ind-1',
            title: 'Pre-Columbian Diversity & Adaptation',
            standard: 'C3.D2.Geo.4.6-8',
            summary: 'Compare environmental adaptations, agriculture, and governance among North American Indigenous nations.',
            bank: G7_SOC_BANKS.indigenousExploration,
          },
        ],
      },
      {
        id: 'g7-soc-u1-l2',
        unitId: 'g7-soc-u1',
        title: 'Lesson 2: Atlantic Voyages & the Columbian Exchange',
        kind: 'lesson',
        partOf: 'CKHG US History Vol. 1, Chapter 2',
        estimatedMinutes: 15,
        readerRef: 'Read Unit 1 (Exploration & Encounter), US History Vol. 1 Reader',
        videoUrl: U_US_VOL1_PDF,
        videoTitle: 'CKHG Grade 7 PDF: Exploration & Columbian Exchange',
        attribution: CKHG_G7_ATTR,
        keyVocabulary: [
          { term: 'Columbian Exchange', definition: 'Global transfer of plants, animals, people, ideas, and diseases between hemispheres.' },
          { term: 'Caravel', definition: 'Nimble ocean-going sailing ship combining lateen triangular and square sails.' },
          { term: 'Smallpox', definition: 'Deadly viral disease introduced after 1492 against which Indigenous groups lacked immunity.' },
        ],
        reading: `Driven by desires to reach Asian spice ports directly, fifteenth-century navigators using magnetic compasses, astrolabes, and agile caravels crossed the Atlantic beginning with Christopher Columbus’s 1492 expedition. Soon Spanish, French, English, and Dutch expeditions claimed territories across the Americas.

Contact triggered the Columbian Exchange—forever connecting Eastern and Western hemispheres. Potatoes, tomatoes, and maize from the Americas reshaped diets globally, while cattle, horses, steel tools, and tragically lethal diseases like smallpox crossed westward, shattering millions of Indigenous lives.`,
        principles: [
          {
            id: 'p-g7-soc-ind-2',
            title: 'Consequences of Early Global Contact',
            standard: 'C3.D2.His.1.6-8',
            summary: 'Evaluate motivations for European exploration and effects of the Columbian Exchange.',
            bank: G7_SOC_BANKS.indigenousExploration,
          },
        ],
      },
      {
        id: 'g7-soc-u1-test',
        unitId: 'g7-soc-u1',
        title: 'Unit 1 Checkpoint: Precolonial Americas & Encounter',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review US History Vol. 1, Unit 1',
        videoUrl: U_US_VOL1_PRODUCT,
        videoTitle: 'CKHG Grade 7 Assessment: Unit 1',
        attribution: CKHG_G7_ATTR,
        reading: 'Unit 1 assessment reviewing precolonial Indigenous societies, Three Sisters farming, exploration motives, and the Columbian Exchange.',
        principles: [
          {
            id: 'p-g7-soc-u1-t',
            title: 'Indigenous & Exploration Mastery',
            standard: 'C3.D2.His.1.6-8',
            summary: 'Synthesize regional Indigenous adaptations and Atlantic encounter consequences.',
            bank: G7_SOC_BANKS.indigenousExploration,
          },
        ],
      },
    ],
  },

  // UNIT 2: THE THIRTEEN COLONIES & COLONIAL LIFE
  {
    id: 'g7-soc-u2',
    title: 'Unit 2: The Thirteen Colonies & Colonial Life (CKHG)',
    standards: ['C3.D2.His.2.6-8', 'C3.D2.Eco.2.6-8'],
    lessons: [
      {
        id: 'g7-soc-u2-l1',
        unitId: 'g7-soc-u2',
        title: 'Lesson 1: Jamestown, Plymouth & Colonial Regions',
        kind: 'lesson',
        partOf: 'CKHG US History Vol. 1, Chapter 3',
        estimatedMinutes: 15,
        readerRef: 'Read Colonial America Chapters, US History Vol. 1 Reader',
        videoUrl: U_US_VOL1_PRODUCT,
        videoTitle: 'CKHG Grade 7: New England, Middle & Southern Colonies',
        attribution: CKHG_G7_ATTR,
        keyVocabulary: [
          { term: 'Mayflower Compact', definition: '1620 Pilgrim agreement establishing consent-based self-government in Plymouth.' },
          { term: 'House of Burgesses', definition: 'First elected legislative assembly in English North America (Virginia, 1619).' },
          { term: 'Chattel Slavery', definition: 'Cruel system treating enslaved Africans as lifelong hereditary property.' },
        ],
        reading: `English settlements gained footholds along Atlantic bays at Jamestown (1607) and Plymouth (1620). Facing harsh winters, colonists drew upon elected Virginia burgesses and Plymouth’s Mayflower Compact—pledging mutual agreement under fair rules—laying seeds for American self-rule.

Soon thirteen colonies diverged by geography. Rocky New England turned toward timber shipbuilding, whaling, and Atlantic ports; fertile Middle Colonies grew wheat earned the nickname "breadbasket"; and warm Southern tidewaters cultivated tobacco and rice plantations, tragically expanding brutal chattel slavery of kidnapped Africans.`,
        principles: [
          {
            id: 'p-g7-soc-col-1',
            title: 'Colonial Economies & Early Self-Government',
            standard: 'C3.D2.His.2.6-8',
            summary: 'Contrast the economies, civic charters, and labor systems of the thirteen colonies.',
            bank: G7_SOC_BANKS.thirteenColonies,
          },
        ],
      },
      {
        id: 'g7-soc-u2-test',
        unitId: 'g7-soc-u2',
        title: 'Unit 2 Checkpoint: Thirteen Colonies',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review Colonial America Chapters',
        videoUrl: U_US_VOL1_PDF,
        videoTitle: 'CKHG Grade 7 Assessment: Thirteen Colonies',
        attribution: CKHG_G7_ATTR,
        reading: 'Unit 2 checkpoint reviewing Jamestown, Mayflower Compact, colonial economies, and enslaved labor.',
        principles: [
          {
            id: 'p-g7-soc-u2-t',
            title: 'Thirteen Colonies Mastery',
            standard: 'C3.D2.Eco.2.6-8',
            summary: 'Analyze regional specialization, self-government, and colonial inequality.',
            bank: G7_SOC_BANKS.thirteenColonies,
          },
        ],
      },
    ],
  },

  // UNIT 3: ROAD TO INDEPENDENCE & THE AMERICAN REVOLUTION
  {
    id: 'g7-soc-u3',
    title: 'Unit 3: Road to Independence & American Revolution (CKHG)',
    standards: ['C3.D2.Civ.2.6-8', 'C3.D2.His.14.6-8'],
    lessons: [
      {
        id: 'g7-soc-u3-l1',
        unitId: 'g7-soc-u3',
        title: 'Lesson 1: Protests, Common Sense & Declaration of Independence',
        kind: 'lesson',
        partOf: 'CKHG US History Vol. 1, Chapter 4',
        estimatedMinutes: 15,
        readerRef: 'Read American Revolution Chapters, US History Vol. 1 Reader',
        videoUrl: U_US_VOL1_PRODUCT,
        videoTitle: 'CKHG Grade 7: Road to Revolution & 1776',
        attribution: CKHG_G7_ATTR,
        keyVocabulary: [
          { term: 'Common Sense', definition: '1776 pamphlet by Thomas Paine arguing clearly for complete colonial independence.' },
          { term: 'Unalienable Rights', definition: 'Natural freedoms—life, liberty, and pursuit of happiness—no law may rightly take.' },
          { term: 'Boycott', definition: 'Coordinated refusal to buy British imported goods in protest against taxes.' },
        ],
        reading: `Victory in the French and Indian War (1763) left Britain deeply in debt. When Parliament passed the Stamp Act and Tea Act without colonial representation, town halls, merchants, and Sons and Daughters of Liberty organized boycotts, pamphlets, and the Boston Tea Party.

After opening shots rang out at Lexington and Concord in April 1775, Thomas Paine’s Common Sense galvanized public opinion. On July 4, 1776, Congress adopted Thomas Jefferson’s Declaration of Independence, asserting that all people are born equal with unalienable rights.`,
        principles: [
          {
            id: 'p-g7-soc-rev-1',
            title: 'Colonial Grievances & 1776 Principles',
            standard: 'C3.D2.Civ.2.6-8',
            summary: 'Explain taxation protests, Common Sense, and the ideals in the Declaration of Independence.',
            bank: G7_SOC_BANKS.revolution,
          },
        ],
      },
      {
        id: 'g7-soc-u3-l2',
        unitId: 'g7-soc-u3',
        title: 'Lesson 2: Valley Forge, Saratoga, Yorktown & Independence',
        kind: 'lesson',
        partOf: 'CKHG US History Vol. 1, Chapter 5',
        estimatedMinutes: 15,
        readerRef: 'Read Revolutionary War Campaigns, US History Vol. 1 Reader',
        videoUrl: U_US_VOL1_PDF,
        videoTitle: 'CKHG Grade 7 PDF: War for Independence',
        attribution: CKHG_G7_ATTR,
        keyVocabulary: [
          { term: 'Continental Army', definition: 'Unified colonial military force led through hardship by General George Washington.' },
          { term: 'Saratoga', definition: '1777 American victory persuading France to join as a formal military ally.' },
          { term: 'Yorktown', definition: '1781 joint American-French siege trapping Cornwallis and securing independence.' },
        ],
        reading: `Winning independence on paper meant defending it across eight grueling years against the world’s mightiest navy. Following stunning winter victories at Trenton and Saratoga (1777)—which brought French alliance—General George Washington kept the ragged Continental Army disciplined through freezing camps at Valley Forge.

Finally, in October 1781, Washington’s troops, French soldiers under Rochambeau, and Admiral de Grasse’s fleet trapped British forces at Yorktown, Virginia, winning freedom sealed in the 1783 Treaty of Paris.`,
        principles: [
          {
            id: 'p-g7-soc-rev-2',
            title: 'Turning Points of the Revolutionary War',
            standard: 'C3.D2.His.14.6-8',
            summary: 'Evaluate turning points from Saratoga and Valley Forge to French alliance and Yorktown.',
            bank: G7_SOC_BANKS.revolution,
          },
        ],
      },
      {
        id: 'g7-soc-u3-test',
        unitId: 'g7-soc-u3',
        title: 'Unit 3 Checkpoint: American Revolution',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review Revolution Chapters, US History Vol. 1',
        videoUrl: U_US_VOL1_PRODUCT,
        videoTitle: 'CKHG Grade 7 Assessment: American Revolution',
        attribution: CKHG_G7_ATTR,
        reading: 'Unit 3 checkpoint reviewing taxation without representation, Thomas Paine, Declaration of Independence, and Yorktown.',
        principles: [
          {
            id: 'p-g7-soc-u3-t',
            title: 'American Revolution Mastery',
            standard: 'C3.D2.Civ.2.6-8',
            summary: 'Connect Revolutionary ideals to military and diplomatic victory.',
            bank: G7_SOC_BANKS.revolution,
          },
        ],
      },
    ],
  },

  // UNIT 4: CREATING THE U.S. CONSTITUTION & BILL OF RIGHTS
  {
    id: 'g7-soc-u4',
    title: 'Unit 4: U.S. Constitution & Bill of Rights (CKHG)',
    standards: ['C3.D2.Civ.4.6-8', 'C3.D2.Civ.10.6-8'],
    lessons: [
      {
        id: 'g7-soc-u4-l1',
        unitId: 'g7-soc-u4',
        title: 'Lesson 1: Constitutional Convention, Compromises & Bill of Rights',
        kind: 'lesson',
        partOf: 'CKHG US History Vol. 1, Chapter 6',
        estimatedMinutes: 15,
        readerRef: 'Read Constitutional Founding Chapters, US History Vol. 1 Reader',
        videoUrl: U_US_VOL1_PRODUCT,
        videoTitle: 'CKHG Grade 7: Writing the Constitution & Checks and Balances',
        attribution: CKHG_G7_ATTR,
        keyVocabulary: [
          { term: 'Great Compromise', definition: 'Created a two-chamber Congress balancing population in the House and equal Senate votes.' },
          { term: 'Checks & Balances', definition: 'Constitutional limits letting legislative, executive, and judicial branches curb one another.' },
          { term: 'Bill of Rights', definition: 'First ten amendments protecting speech, religion, press, jury trials, and reserved powers.' },
        ],
        reading: `America’s wartime charter, the Articles of Confederation, left Congress powerless to collect taxes, pay veterans, or settle state border quarrels. In summer 1787, fifty-five delegates gathered secretly in Philadelphia inside Independence Hall to draft a stronger yet limited Constitution.

Through sharp debate, the Great Compromise created a bicameral Congress while checks and balances divided power across President, Congress, and Supreme Court. To win broad ratification, Congress quickly added ten amendments in 1791—the Bill of Rights—guaranteeing free speech, religious liberty, due process, and constitutional protections.`,
        principles: [
          {
            id: 'p-g7-soc-con-1',
            title: 'Constitutional Design & Civil Liberties',
            standard: 'C3.D2.Civ.4.6-8',
            summary: 'Analyze why the Constitution replaced the Articles, how compromises worked, and what the Bill of Rights protects.',
            bank: G7_SOC_BANKS.constitution,
          },
        ],
      },
      {
        id: 'g7-soc-u4-test',
        unitId: 'g7-soc-u4',
        title: 'Unit 4 Checkpoint: The U.S. Constitution',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review Constitutional Founding Chapters',
        videoUrl: U_US_VOL1_PDF,
        videoTitle: 'CKHG Grade 7 Assessment: Constitution & Bill of Rights',
        attribution: CKHG_G7_ATTR,
        reading: 'Unit 4 checkpoint verifying Articles weaknesses, the Great Compromise, checks and balances, and the Bill of Rights.',
        principles: [
          {
            id: 'p-g7-soc-u4-t',
            title: 'U.S. Constitution Mastery',
            standard: 'C3.D2.Civ.4.6-8',
            summary: 'Demonstrate mastery of federal structure and constitutional protections.',
            bank: G7_SOC_BANKS.constitution,
          },
        ],
      },
    ],
  },
]
