import { Unit } from '../../../types'
import { G4_SOC_BANKS } from './banks'
import { CKHG_G4_ATTR } from './unitsA'

const U_REV = 'https://www.coreknowledge.org/free-resource/ckhg-unit-07-american-revolution/'
const U_CONST = 'https://www.coreknowledge.org/product/ckhg-grade-4-student-reader/'
const U_PRES = 'https://www.coreknowledge.org/free-resource/ckhg-unit-09-early-presidents/'
const U_REF = 'https://www.coreknowledge.org/free-resource/ckhg-unit-10-american-reformers/'
const U_CIVICS = 'https://www.coreknowledge.org/free-resource/ckhg-unit-11-understanding-civics/'

const KHAN_SERPENT =
  'https://www.khanacademy.org/humanities/seeing-america-sh/x35b7de5e9cd6796d:theme-geography-and-the-environment/x35b7de5e9cd6796d:1000-1875/a/the-great-serpent-mound'
const KHAN_REVOLUTION =
  'https://www.khanacademy.org/humanities/us-history/road-to-revolution'
const OHIO_CANALS =
  'https://ohiodnr.gov/discover-and-learn/safety-conservation/about-ODNR/real-estate/canal-lands/recreation-ohio-canals'
const OHIO_HIST = 'https://www.ohiohistory.org'

export const G4_SOCIAL_UNITS_B: Unit[] = [
  // UNIT 7: THE AMERICAN REVOLUTION (CKHG Grade 4 Unit 7)
  {
    id: 'g4-soc-u7',
    title: 'Unit 7: The American Revolution (CKHG)',
    standards: ['C3.D2.His.4.3-5', 'C3.D2.His.14.3-5'],
    lessons: [
      {
        id: 'g4-soc-u7-l1',
        unitId: 'g4-soc-u7',
        title: 'Lesson 1: Colonies, Taxes & "No Taxation Without Representation"',
        kind: 'lesson',
        partOf: 'CKHG Unit 7, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, American Revolution Reader',
        videoUrl: U_REV,
        videoTitle: 'CKHG Grade 4: Colonial Taxes & Protests',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Parliament', definition: 'Great Britain’s lawmaking body where American colonies had no elected voting members.' },
          { term: 'Stamp Act', definition: 'Unpopular 1765 British tax requiring paid stamps on newspapers, playing cards, and legal paper.' },
          { term: 'Boycott', definition: 'Refusal to buy British cloth, tea, or taxed goods as peaceful economic protest.' },
        ],
        reading: `By the 1760s, thirteen bustling British colonies lined North America’s Atlantic coast from Massachusetts down to Georgia. After winning the expensive French and Indian War alongside colonists in 1763, Britain stood deep in debt—and Parliament decided colonists ought to pay new taxes to support British troops stationed across North America.

Outrage erupted cleanly over a timeless principle: colonists had elected their own local assemblies for generations, yet held zero seats inside London’s Parliament! Passing the Stamp Act on newspapers, legal paper, and dice struck colonists as unfair taxation without representation. Merchant groups and Sons and Daughters of Liberty organized city boycotts, spinning homespun wool instead of purchasing imported British cloth. When British troops opened fire on an angry crowd in the 1770 Boston Massacre and Parliament later taxed tea under the Tea Act, Boston patriots disguised themselves quietly in December 1773 and dumped 342 chests of East India tea straight into Boston Harbor—triggering harsh Intolerable Acts that united nearly all thirteen colonies in defiance.`,
        principles: [
          {
            id: 'p-g4-soc-rev-1',
            title: 'Colonial Grievances & Road to Resistance',
            standard: 'C3.D2.His.4.3-5',
            summary: 'Explain why British taxes, lack of Parliamentary representation, and the Boston Tea Party sparked colonial unity.',
            bank: G4_SOC_BANKS.revolution,
          },
        ],
      },
      {
        id: 'g4-soc-u7-l2',
        unitId: 'g4-soc-u7',
        title: 'Lesson 2: Declaration of Independence, Saratoga & Yorktown',
        kind: 'lesson',
        partOf: 'CKHG Unit 7, Chapters 5–9',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 5–9, American Revolution Reader',
        videoUrl: U_REV,
        videoTitle: 'CKHG Grade 4: Independence & Victory in the Revolution',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Declaration of Independence', definition: 'July 4, 1776 statement authored chiefly by Thomas Jefferson proclaiming American liberty.' },
          { term: 'Continental Army', definition: 'National army led by General George Washington unifying soldiers across all colonies.' },
          { term: 'Battle of Saratoga', definition: '1777 American victory in New York that won crucial French military alliance.' },
        ],
        reading: `In April 1775, Paul Revere and fellow midnight riders warned Massachusetts farmers before dawn as British troops marched toward Lexington and Concord, igniting the "shot heard ’round the world." Soon Congress appointed Virginian George Washington to lead a ragged Continental Army. On July 4, 1776, Congress adopted the Declaration of Independence—written largely by young Thomas Jefferson—boldly stating that all people possess unalienable rights to life, liberty, and the pursuit of happiness, and that governments derive power solely from citizens’ consent!

Victory demanded immense endurance. Outnumbered in New York, Washington lifted desperate patriots’ spirits by crossing the icy Delaware River on Christmas night 1776 to capture Trenton. Then came the war’s huge turning point: at Saratoga in October 1777, American forces surrounded and forced an entire British army to surrender, persuading rival France to send desperately needed ships, gold, and soldiers! After enduring freezing winter shortages at Valley Forge under Prussian trainer Baron von Steuben, Washington teamed seamlessly with French fleets in 1781 to trap General Cornwallis at Yorktown, Virginia—securing American independence formally in the 1783 Treaty of Paris.`,
        principles: [
          {
            id: 'p-g4-soc-rev-2',
            title: '1776 Declaration & Military Turning Points',
            standard: 'C3.D2.His.14.3-5',
            summary: 'Trace natural-rights ideas in the Declaration of Independence and key Revolutionary turning points.',
            bank: G4_SOC_BANKS.revolution,
          },
        ],
      },
    ],
  },

  // UNIT 8: THE UNITED STATES CONSTITUTION (CKHG Grade 4 Unit 8)
  {
    id: 'g4-soc-u8',
    title: 'Unit 8: The United States Constitution (CKHG)',
    standards: ['C3.D2.Civ.3.3-5', 'C3.D2.Civ.4.3-5'],
    lessons: [
      {
        id: 'g4-soc-u8-l1',
        unitId: 'g4-soc-u8',
        title: 'Lesson 1: Constitutional Convention, Compromise & Three Branches',
        kind: 'lesson',
        partOf: 'CKHG Unit 8, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, US Constitution Reader',
        videoUrl: U_CONST,
        videoTitle: 'CKHG Grade 4: Creating the Constitution & Separation of Powers',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Articles of Confederation', definition: 'America’s first weak national plan leaving Congress powerless to tax or unify trade.' },
          { term: 'Great Compromise', definition: '1787 agreement forming a two-house Congress balancing population-based House and equal two-per-state Senate.' },
          { term: 'Checks and Balances', definition: 'Constitutional limits letting each government branch restrain the other two branches.' },
        ],
        reading: `Winning freedom on the battlefield left thirteen states facing a fragile puzzle: how do independent states stay united without recreating a harsh king? Under America’s first plan—the Articles of Confederation—Congress could neither collect national taxes to pay soldiers nor enforce shared trade laws. Alarmed leaders met behind locked doors in Philadelphia during the hot summer of 1787, with George Washington presiding and James Madison taking careful notes, to craft our enduring US Constitution.

Delegates reached delicate agreements, led by the Great Compromise creating a two-house Congress: small states gained equal votes (two per state) in the Senate, while populous states gained proportional seats in the House of Representatives. Most famously, the Framers split national power neatly across three separate branches so no tyrant could ever dominate: the Legislative Branch (Congress) writes laws, the Executive Branch (President) enforces laws, and the Judicial Branch (Supreme Court) interprets laws fairly. Each branch holds built-in checks and balances over the others, from presidential vetoes to congressional overrides and judicial review.`,
        principles: [
          {
            id: 'p-g4-soc-con-1',
            title: 'Separation of Powers & Constitutional Compromises',
            standard: 'C3.D2.Civ.4.3-5',
            summary: 'Explain why the Constitution replaced the Articles of Confederation and divided power across three balanced branches.',
            bank: G4_SOC_BANKS.constitution,
          },
        ],
      },
      {
        id: 'g4-soc-u8-l2',
        unitId: 'g4-soc-u8',
        title: 'Lesson 2: Ratification, Federalism & the Bill of Rights',
        kind: 'lesson',
        partOf: 'CKHG Unit 8, Chapters 5–7',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 5–7, US Constitution Reader',
        videoUrl: U_CONST,
        videoTitle: 'CKHG Grade 4: The Bill of Rights & Living Constitution',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Preamble', definition: 'Famous opening paragraph starting "We the People" stating six core goals of US government.' },
          { term: 'Bill of Rights', definition: 'The first ten constitutional amendments added in 1791 protecting individual liberties.' },
          { term: 'Amendment', definition: 'A formal written addition or change allowing the Constitution to endure across centuries.' },
        ],
        reading: `"We the People of the United States..." So opens the inspiring Preamble to the US Constitution—proclaiming clearly that citizens themselves, not kings, establish national government! Before states agreed to ratify the document, however, skeptical patriots noticed one troubling omission: the draft listed government powers yet lacked an explicit list guaranteeing individual liberties.

To win approval, James Madison drafted crucial protections ratified in 1791 as the Bill of Rights—our Constitution’s first ten amendments. The First Amendment shields five bedrock freedoms: speech, religion, press, peaceful assembly, and petitioning leaders cleanly. Other amendments protect homes from unfair police searches, guarantee speedy fair jury trials, and reserve powers not granted to Washington cleanly back to states and citizens. Later generations used that amendment process cleanly to end slavery, extend equal citizenship, and guarantee voting rights regardless of race or sex.`,
        principles: [
          {
            id: 'p-g4-soc-con-2',
            title: 'Bill of Rights & Constitutional Amendments',
            standard: 'C3.D2.Civ.3.3-5',
            summary: 'Identify fundamental freedoms in the Bill of Rights and explain how amendments let the Constitution grow.',
            bank: G4_SOC_BANKS.constitution,
          },
        ],
      },
      {
        id: 'g4-soc-u8-test',
        unitId: 'g4-soc-u8',
        title: 'Unit 8 Exam: Revolution & US Constitution Mastery',
        kind: 'unit_test',
        estimatedMinutes: 16,
        readerRef: 'Units 7–8 Reader Assessment',
        videoUrl: U_REV,
        videoTitle: 'CKHG Exam: American Revolution & Constitution',
        attribution: CKHG_G4_ATTR,
        questionCount: 8,
        reading: `Assessment synthesizing colonial taxation protests, the 1776 Declaration, Saratoga/Yorktown, the 1787 Constitutional Convention, three balanced branches, and the Bill of Rights.`,
        principles: [
          {
            id: 'p-g4-soc-u8-t1',
            title: 'Revolution Synthesis',
            standard: 'C3.D2.His.4.3-5',
            summary: 'Synthesize Revolutionary principles and events.',
            bank: G4_SOC_BANKS.revolution,
          },
          {
            id: 'p-g4-soc-u8-t2',
            title: 'Constitution Synthesis',
            standard: 'C3.D2.Civ.4.3-5',
            summary: 'Synthesize constitutional structure and individual rights.',
            bank: G4_SOC_BANKS.constitution,
          },
        ],
      },
    ],
  },

  // UNIT 9: EARLY PRESIDENTS & AMERICAN REFORMERS (CKHG Grade 4 Units 9–10)
  {
    id: 'g4-soc-u9',
    title: 'Unit 9: Early Presidents & American Reformers (CKHG)',
    standards: ['C3.D2.His.3.3-5', 'C3.D2.His.14.3-5'],
    lessons: [
      {
        id: 'g4-soc-u9-l1',
        unitId: 'g4-soc-u9',
        title: 'Lesson 1: Washington, Adams, Jefferson & Louisiana Purchase',
        kind: 'lesson',
        partOf: 'CKHG Unit 9, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, Early Presidents Reader',
        videoUrl: U_PRES,
        videoTitle: 'CKHG Grade 4: Washington, Jefferson & Early Presidents',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Precedent', definition: 'An early example or custom set by President George Washington that future leaders followed.' },
          { term: 'Cabinet', definition: 'Advisory team of top department secretaries helping the President run the executive branch.' },
          { term: 'Louisiana Purchase', definition: 'Landmark 1803 treaty buying vast territory from France that doubled US size.' },
        ],
        reading: `When George Washington placed his hand upon a Bible in New York City in 1789 as America’s first President, no guidebook existed showing how a democratic leader should dress, speak, or hire helpers. Nearly every choice Washington made set an enduring precedent: he picked expert cabinet advisers including Alexander Hamilton and Thomas Jefferson, insisted on plain title "Mr. President" rather than royal nicknames, and shocked monarchs around the globe in 1797 by stepping down peacefully after two terms!

After John Adams protected young US neutrality and navigated rival political parties, Thomas Jefferson won election in 1800 in a peaceful transfer of power. In 1803, Jefferson seized a historic opportunity from French ruler Napoleon Bonaparte: signing the Louisiana Purchase for fifteen million dollars, doubling the young nation overnight from the Mississippi River all the way toward the snowy Rocky Mountains—soon mapped courageously by Meriwether Lewis, William Clark, and Sacagawea! Subsequent presidents James Madison (guiding through the War of 1812) and James Monroe continued strengthening US diplomacy and borders.`,
        principles: [
          {
            id: 'p-g4-soc-pres-1',
            title: 'Early Presidential Precedents & Expansion',
            standard: 'C3.D2.His.3.3-5',
            summary: 'Describe lasting precedents set by Washington and explain how the 1803 Louisiana Purchase reshaped America.',
            bank: G4_SOC_BANKS.presidentsReformers,
          },
        ],
      },
      {
        id: 'g4-soc-u9-l2',
        unitId: 'g4-soc-u9',
        title: 'Lesson 2: 1800s Reformers — Abolition, Schools & Women’s Rights',
        kind: 'lesson',
        partOf: 'CKHG Unit 10, Chapters 1–5',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–5, American Reformers Reader',
        videoUrl: U_REF,
        videoTitle: 'CKHG Grade 4: Abolitionists, Public Schools & Seneca Falls',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Abolitionist', definition: 'A reformer working bravely to end the cruel system of enslaved labor across America.' },
          { term: 'Suffrage', definition: 'The legal right for citizens to cast votes in public elections.' },
          { term: 'Reform Movement', definition: 'Organized citizen effort to improve unfair laws, hospitals, or public education.' },
        ],
        reading: `Even as the young republic grew, courageous Americans noticed painful gaps between the Declaration’s promise that "all are created equal" and everyday reality. During the early 1800s, visionary citizens launched peaceful reform movements demanding public improvement in schools, hospitals, abolition, and women’s rights.

Massachusetts educator Horace Mann fought tirelessly for free, tax-supported public schools open cleanly to every child—while advocate Dorothea Dix exposed cruel dungeon-like conditions for people with mental illness and convinced lawmakers to build humane care hospitals. Most urgently of all, abolitionists fought to end slavery. Escaping bondage in Maryland, eloquent writer Frederick Douglass published gripping memoirs and lectured across America and Britain proving slavery violated every human right, joined closely by brave ex-enslaved speaker Sojourner Truth and Underground Railroad guide Harriet Tubman. Meanwhile, at the 1848 Seneca Falls Convention in New York, Elizabeth Cady Stanton and Lucretia Mott launched the long, persistent movement winning American women equal citizenship and suffrage.`,
        principles: [
          {
            id: 'p-g4-soc-ref-2',
            title: 'Abolition, Education & Women’s Rights Reformers',
            standard: 'C3.D2.His.14.3-5',
            summary: 'Describe how Frederick Douglass, Sojourner Truth, Elizabeth Cady Stanton, Horace Mann, and Dorothea Dix advanced equality.',
            bank: G4_SOC_BANKS.presidentsReformers,
          },
        ],
      },
    ],
  },

  // UNIT 10: UNDERSTANDING CIVICS (CKHG Grade 4 Unit 11)
  {
    id: 'g4-soc-u10',
    title: 'Unit 10: Understanding Civics (CKHG)',
    standards: ['C3.D2.Civ.1.3-5', 'C3.D2.Civ.7.3-5'],
    lessons: [
      {
        id: 'g4-soc-u10-l1',
        unitId: 'g4-soc-u10',
        title: 'Lesson 1: Forms of Government, Federalism & Citizenship Duties',
        kind: 'lesson',
        partOf: 'CKHG Unit 11, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, Understanding Civics Reader',
        videoUrl: U_CIVICS,
        videoTitle: 'CKHG Grade 4: Understanding Civics & Active Citizenship',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Representative Democracy', definition: 'Government where citizens hold power by voting for leaders who speak and make laws for them.' },
          { term: 'Federalism', definition: 'Constitutional sharing of governing duties between national government and individual states.' },
          { term: 'Civic Virtue', definition: 'Everyday habits of informed voting, jury duty, volunteering, and respecting neighbors’ rights.' },
        ],
        reading: `Why do communities form governments in the first place? Imagine driving on highways with zero speed limits, building bridges with no safety rules, or settling property disputes without fair courts! Communities create governments to keep shared peace, defend citizens, run schools, pave roads, and safeguard personal freedoms. Across history, societies tried varied structures: absolute monarchies ruled by hereditary kings, dictatorships ruled by force, direct democracies where citizens voted on every rule, and representative democracies (republics) where citizens vote for trusted lawmakers.

Inside the United States, federalism spreads responsibility cleanly across three layers: local city and county councils handle fire stations, libraries, and street signs; state governments manage public education, state parks, and driver licenses; and our federal government in Washington prints money, protects national borders, and runs postal routes. Ultimately, democracy survives only when everyday people practice civic virtue—staying well-informed on news, serving faithfully on court juries, paying taxes honestly, and voting respectfully every election season.`,
        principles: [
          {
            id: 'p-g4-soc-civ-1',
            title: 'Federalism & Civic Responsibilities',
            standard: 'C3.D2.Civ.1.3-5',
            summary: 'Compare forms of government, describe federalism across national/state/local tiers, and explain key citizen duties.',
            bank: G4_SOC_BANKS.civics,
          },
        ],
      },
      {
        id: 'g4-soc-u10-test',
        unitId: 'g4-soc-u10',
        title: 'Unit 10 Exam: Early Presidents, Reformers & Civics',
        kind: 'unit_test',
        estimatedMinutes: 16,
        readerRef: 'Units 9–10 Assessment',
        videoUrl: U_CIVICS,
        videoTitle: 'CKHG Exam: Presidents, Reformers & Civics',
        attribution: CKHG_G4_ATTR,
        questionCount: 8,
        reading: `Assessment covering George Washington’s precedents, Thomas Jefferson’s Louisiana Purchase, 1800s abolition and education reformers, US federalism tiers, and civic responsibilities like jury duty.`,
        principles: [
          {
            id: 'p-g4-soc-u10-t1',
            title: 'Presidents & Reformers',
            standard: 'C3.D2.His.3.3-5',
            summary: 'Review early presidential traditions and 19th-century reform movements.',
            bank: G4_SOC_BANKS.presidentsReformers,
          },
          {
            id: 'p-g4-soc-u10-t2',
            title: 'Civics & Citizenship',
            standard: 'C3.D2.Civ.7.3-5',
            summary: 'Apply federalism and democratic duties.',
            bank: G4_SOC_BANKS.civics,
          },
        ],
      },
    ],
  },

  // UNIT 11: OPTIONAL OHIO EXTENSION — OHIO HISTORY & STATEHOOD
  {
    id: 'g4-soc-u11',
    title: 'Unit 11: Ohio State Extension — Mound Builders, Statehood & Canals',
    isOhioExtension: true,
    standards: ['OH.4.SS.2', 'OH.4.SS.3'],
    lessons: [
      {
        id: 'g4-soc-u11-l1',
        unitId: 'g4-soc-u11',
        title: 'Ohio Mound Builders & the Great Serpent Mound',
        isOhioExtension: true,
        estimatedMinutes: 12,
        readerRef: 'Ohio History Connection: Indigenous Earthworks',
        videoUrl: KHAN_SERPENT,
        videoTitle: 'Great Serpent Mound & Hopewell Earthworks',
        attribution: 'Adapted from Ohio History Connection & Khan Academy Seeing America.',
        keyVocabulary: [
          { term: 'Serpent Mound', definition: 'Monumental 1,348-foot coiled snake effigy earthwork in Adams County, Ohio.' },
          { term: 'Hopewell Tradition', definition: 'Prehistoric Ohio Valley network building geometric earthworks aligned with sun and moon.' },
        ],
        reading: `Long before European ships reached North America, sophisticated Indigenous cultures flourished across Ohio’s river valleys. Known today as the Adena, Hopewell, and Fort Ancient peoples, these skilled architects engineered massive geometric earthworks and burial mounds across southern and central Ohio—culminating in the monumental Great Serpent Mound curling gracefully over 1,300 feet along Brush Creek cliff in Adams County!

Archaeologists studying Hopewell Ceremonial Earthworks near Chillicothe and Newark uncovered obsidian blades from Wyoming, copper hammered cleanly from Lake Superior, and conch shells carried inland from Florida’s Gulf Coast—proving prehistoric Ohio villages stood at the heart of a vibrant continent-wide Native trade network.`,
        principles: [
          {
            id: 'p-g4-soc-ohio-1',
            title: 'Ohio Prehistoric Earthworks',
            standard: 'OH.4.SS.2',
            summary: 'Describe Adena, Hopewell, and Fort Ancient mound builders and continental Indigenous trade across Ohio.',
            bank: G4_SOC_BANKS.ohioHistory,
          },
        ],
      },
      {
        id: 'g4-soc-u11-l2',
        unitId: 'g4-soc-u11',
        title: 'Northwest Ordinance of 1787, 1803 Statehood & Ohio Canals',
        isOhioExtension: true,
        estimatedMinutes: 12,
        readerRef: 'Ohio History Connection & ODNR Canal Lands',
        videoUrl: KHAN_REVOLUTION,
        videoTitle: 'Northwest Ordinance (1787), Ohio Statehood (1803) & Canals',
        attribution: 'Adapted from Ohio History Connection & ODNR Canal Archives.',
        keyVocabulary: [
          { term: 'Northwest Ordinance', definition: '1787 law governing Ohio territories, banning slavery north of the Ohio River and reserving school lands.' },
          { term: 'Ohio & Erie Canal', definition: '1830s artificial waterway linking Cleveland on Lake Erie to Portsmouth on the Ohio River.' },
        ],
        reading: `In 1787, Congress passed the landmark Northwest Ordinance guiding how territories north of the Ohio River could join the nation as equal states. Remarkably, the law guaranteed trial by jury, dedicated land parcels to support public schools, and outlawed slavery permanently across the Northwest Territory! As settlers poured westward, delegates drafted a constitution in Chillicothe in 1802, and Ohio proudly entered the Union as the 17th state in 1803.

Soon after statehood, pioneers dug the 308-mile Ohio & Erie Canal connecting Lake Erie at Cleveland to the Ohio River at Portsmouth—slashing crop freight shipping costs by nearly 90 percent and sparking rapid growth across Akron, Columbus, Dayton, and Cincinnati alongside America’s paved National Road and booming steam railroads.`,
        principles: [
          {
            id: 'p-g4-soc-ohio-2',
            title: 'Northwest Ordinance, 1803 Statehood & Canals',
            standard: 'OH.4.SS.3',
            summary: 'Explain how the 1787 Ordinance shaped Ohio statehood in 1803 and how canals transformed pioneer trade.',
            bank: G4_SOC_BANKS.ohioHistory,
          },
        ],
      },
      {
        id: 'g4-soc-u11-l3',
        unitId: 'g4-soc-u11',
        title: 'Ohio Canal Waterways Field Exploration & Quiz',
        kind: 'lesson_review',
        isOhioExtension: true,
        estimatedMinutes: 10,
        readerRef: 'ODNR Ohio Canal Lands',
        videoUrl: OHIO_CANALS,
        videoTitle: 'ODNR: Recreation & History of Ohio Canals',
        attribution: 'Adapted from Ohio DNR & Ohio History Connection.',
        reading: `Review how Great Serpent Mound, the 1787 Northwest Ordinance, Ohio’s 1803 admission as the 17th state, and Ohio’s canal locks and railroads linked early Midwest farms to national markets.`,
        principles: [
          {
            id: 'p-g4-soc-ohio-rev',
            title: 'Ohio History Comprehensive Check',
            standard: 'OH.4.SS.2',
            summary: 'Synthesize Ohio’s early inhabitants, 1803 statehood, and 19th-century canals.',
            bank: G4_SOC_BANKS.ohioHistory,
          },
        ],
      },
    ],
  },

  // UNIT 12: EXPLORE HISTORY & CULTURE PROJECTS (Enrichment, Unlocked)
  {
    id: 'g4-soc-u12',
    title: 'Unit 12: Explore CKHG & Ohio History Projects',
    kind: 'explore',
    standards: ['C3.D2.Geo.2.3-5', 'OH.4.SS.2'],
    lessons: [],
    exploreItems: [
      {
        id: 'g4-soc-exp-statehouse',
        title: 'Virtual Field Trip: The Ohio Statehouse in Columbus',
        type: 'virtual_tour',
        description:
          'Take a 360-degree interactive tour of the Greek Revival Ohio Statehouse, including the Governor’s office, Senate chamber, and rotunda.',
        url: 'https://www.ohiostatehouse.org/virtual-tour',
        estimatedMinutes: 20,
        reflectionPrompt: 'Which architectural detail in the Ohio Statehouse rotunda did you find most impressive?',
        requiresParentPin: false,
      },
      {
        id: 'g4-soc-exp-hopewell-earthworks',
        title: 'UNESCO World Heritage 3D Tour: Hopewell Ceremonial Earthworks',
        type: 'virtual_tour',
        description:
          'Explore high-resolution LiDAR and 3D renderings of the octagonal earthworks and mounds built by Indigenous architects over 2,000 years ago.',
        url: 'https://www.nps.gov/hocu/index.htm',
        estimatedMinutes: 20,
        reflectionPrompt: 'How do astronomical alignments in Hopewell earthworks show the builders were skilled engineers?',
        requiresParentPin: false,
      },
      {
        id: 'g4-soc-exp-ohio-archive',
        title: 'Primary Sources: Ohio History Connection',
        type: 'reading',
        description:
          'Browse Ohio statehood timelines, pioneer artifacts, and historic documents curated by Ohio History Connection.',
        url: OHIO_HIST,
        estimatedMinutes: 15,
        reflectionPrompt: 'Which primary source artifact taught you something surprising about daily pioneer life?',
        requiresParentPin: false,
      },
    ],
  },

  // UNIT 13: TEACHER RESOURCES & PACING
  {
    id: 'g4-soc-u13',
    title: 'Unit 13: Teacher Resources & Pacing',
    kind: 'teacher_resources',
    standards: ['C3.Framework', 'CKHG.4', 'OH.4.SS'],
    lessons: [],
    resources: [
      {
        id: 'g4-soc-res-pacing',
        title: 'Grade 4 CKHG Full-Year 36-Week Pacing Guide',
        kind: 'pacing_guide',
        description: 'Full-year curriculum sequence aligned cleanly to Core Knowledge History and Geography (CKHG) Grade 4.',
        body: `## Grade 4 History & Geography (CKHG) 36-Week Pacing Guide

- **Weeks 1–3**: Unit 1 — Using Maps (Legends, Scales, Latitude/Longitude, Time Zones)
- **Weeks 4–6**: Unit 2 — World Mountains (Formation, Climate, Himalayas, Andes, Rockies, Alps)
- **Weeks 7–11**: Unit 3 — Medieval Europe (Feudalism, Castles, Guilds, Magna Carta, Black Death)
- **Weeks 12–15**: Unit 4 — Early Islamic Civilizations (Arabia, House of Wisdom, Math & Art)
- **Weeks 16–19**: Unit 5 — Early & Medieval African Kingdoms (Ghana, Salt-Gold Trade, Mali, Mansa Musa, Timbuktu)
- **Weeks 20–23**: Unit 6 — Dynasties of China (Qin Great Wall, Han Silk Road, Tang/Song Inventions, Ming)
- **Weeks 24–27**: Unit 7 — The American Revolution (Colonial Taxes, Declaration of 1776, Saratoga, Yorktown)
- **Weeks 28–30**: Unit 8 — The United States Constitution (Convention, Three Branches, Bill of Rights)
- **Weeks 31–33**: Unit 9 — Early Presidents & American Reformers (Washington, Jefferson, Abolition & Suffrage)
- **Weeks 34–35**: Unit 10 — Understanding Civics (Federalism & Citizen Duties)
- **Week 36 (Optional Ohio)**: Unit 11 — Ohio Mound Builders, 1803 Statehood & Canals.`,
      },
    ],
  },
]
