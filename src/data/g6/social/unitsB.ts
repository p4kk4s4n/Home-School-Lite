import { Unit } from '../../../types'
import { G6_SOC_BANKS } from './banks'
import { CKHG_G6_ATTR } from './unitsA'

const U_IND = 'https://www.coreknowledge.org/free-resource/ckhg-unit-5-industrial-revolution/'
const U_LAT = 'https://www.coreknowledge.org/free-resource/ckhg-unit-6-independence-for-latin-america/'
const U_IMM = 'https://www.coreknowledge.org/free-resource/ckhg-unit-7-immigration/'
const U_URB =
  'https://www.coreknowledge.org/free-resource/ckhg-unit-8-industrialization-and-urbanization-in-america/'
const U_REF = 'https://www.coreknowledge.org/free-resource/ckhg-unit-9-reform-in-industrial-america/'

export const G6_SOCIAL_UNITS_B: Unit[] = [
  // UNIT 5: THE INDUSTRIAL REVOLUTION (CKHG Grade 6 Unit 5)
  {
    id: 'g6-soc-u5',
    title: 'Unit 5: The Industrial Revolution: Changes and Challenges (CKHG)',
    standards: ['C3.D2.Eco.1.6-8', 'C3.D2.His.2.6-8'],
    lessons: [
      {
        id: 'g6-soc-u5-l1',
        unitId: 'g6-soc-u5',
        title: 'Lesson 1: Steam Power, Textile Mills & Factory Growth',
        kind: 'lesson',
        partOf: 'CKHG Grade 6 Unit 5, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, Industrial Revolution Reader',
        videoUrl: U_IND,
        videoTitle: 'CKHG Grade 6: Steam Engines & Industrialization',
        attribution: CKHG_G6_ATTR,
        keyVocabulary: [
          { term: 'Industrial Revolution', definition: 'Shift from hand tools and rural craftwork to machine-driven factory manufacturing.' },
          { term: 'Steam Engine', definition: 'Heat engine burning coal to turn water into high-pressure steam driving gears and locomotives.' },
          { term: 'Urbanization', definition: 'Rapid migration of workers from farms into densely crowded industrial towns and cities.' },
        ],
        reading: `Starting in mid-1700s Great Britain, human muscle and animal plows yielded swiftly to coal, iron, and iron-hearted machines. Earlier families spun wool inside cottage rooms at their own pace; soon Eli Whitney’s interchangeable parts, spinning jennies, and James Watt’s vastly improved steam engine gathered hundreds of workers under one factory roof driven by mechanical shafts and roaring boilers.

Railroads and steamships compressed geography, hauling raw cotton and iron ore to humming cities like Manchester and Birmingham. Yet industrial speed brought harsh shadows: smoky skies, sixteen-hour workdays, dangerous unguarded belts, and exhausted children working looms rather than sitting in schoolrooms.`,
        principles: [
          {
            id: 'p-g6-soc-ind-1',
            title: 'Inventions & Factory Transformation',
            standard: 'C3.D2.His.2.6-8',
            summary: 'Explain how steam engines, railroads, and factories reshaped daily work and city life.',
            bank: G6_SOC_BANKS.industrialRev,
          },
        ],
      },
      {
        id: 'g6-soc-u5-l2',
        unitId: 'g6-soc-u5',
        title: 'Lesson 2: Adam Smith, Labor Unions & Economic Reform Debates',
        kind: 'lesson',
        partOf: 'CKHG Grade 6 Unit 5, Chapters 5–8',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 5–8, Industrial Revolution Reader',
        videoUrl: U_IND,
        videoTitle: 'CKHG Grade 6: Capitalism, Labor & Reform Responses',
        attribution: CKHG_G6_ATTR,
        keyVocabulary: [
          { term: 'Capitalism', definition: 'Economic system where private owners invest capital and compete to supply goods for profit.' },
          { term: 'Labor Union', definition: 'Association of workers bargaining together for safer shops, fair wages, and shorter hours.' },
          { term: 'Supply & Demand', definition: 'Interaction between available goods and buyer demand that helps determine market prices.' },
        ],
        reading: `As factories multiplied wealth while straining workers, thinkers debated how industrial economies ought to work. Scottish economist Adam Smith explained in The Wealth of Nations (1776) how free markets, division of labor, and open competition spur efficiency. Later critics demanded stronger safeguards for ordinary laborers.

Inside mill towns, workers themselves formed labor unions, staged peaceful strikes, and petitioned Parliament. Step by step, reformers won Factory Acts limiting child labor, setting ten-hour workdays, expanding schooling, and cleaning urban water supplies—proving democratic law could temper industrial greed.`,
        principles: [
          {
            id: 'p-g6-soc-ind-2',
            title: 'Economic Ideas & Labor Reforms',
            standard: 'C3.D2.Eco.1.6-8',
            summary: 'Contrast Adam Smith’s market ideas with labor union organizing and reform laws.',
            bank: G6_SOC_BANKS.industrialRev,
          },
        ],
      },
      {
        id: 'g6-soc-u5-test',
        unitId: 'g6-soc-u5',
        title: 'Unit 5 Checkpoint: Industrial Revolution',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review Industrial Revolution Reader',
        videoUrl: U_IND,
        videoTitle: 'CKHG Unit 5 Assessment: Industrial Revolution',
        attribution: CKHG_G6_ATTR,
        reading: 'Unit 5 assessment reviewing steam engines, factory urbanization, Adam Smith, and early labor unions.',
        principles: [
          {
            id: 'p-g6-soc-u5-t',
            title: 'Industrial Revolution Mastery',
            standard: 'C3.D2.Eco.1.6-8',
            summary: 'Evaluate technological, urban, and economic impacts of industrialization.',
            bank: G6_SOC_BANKS.industrialRev,
          },
        ],
      },
    ],
  },

  // UNIT 6: INDEPENDENCE FOR LATIN AMERICA (CKHG Grade 6 Unit 6)
  {
    id: 'g6-soc-u6',
    title: 'Unit 6: Independence for Latin America (CKHG)',
    standards: ['C3.D2.His.1.6-8', 'OH.6.SS.7'],
    lessons: [
      {
        id: 'g6-soc-u6-l1',
        unitId: 'g6-soc-u6',
        title: 'Lesson 1: Haitian Revolution & Mexican Call for Independence',
        kind: 'lesson',
        partOf: 'CKHG Grade 6 Unit 6, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, Latin American Independence Reader',
        videoUrl: U_LAT,
        videoTitle: 'CKHG Grade 6: Toussaint Louverture & Father Hidalgo',
        attribution: CKHG_G6_ATTR,
        keyVocabulary: [
          { term: 'Haitian Revolution', definition: '1791–1804 uprising in Saint-Domingue establishing the world’s first Black-led republic.' },
          { term: 'Criollos', definition: 'People of Spanish heritage born in the Americas who led early independence movements.' },
          { term: 'Grito de Dolores', definition: '1810 church bell speech by Father Miguel Hidalgo launching Mexico’s fight for freedom.' },
        ],
        reading: `Enlightenment writings and news of 1776 and 1789 echoed swiftly across Caribbean harbors and Andean valleys. In France’s richest sugar colony, Saint-Domingue, enslaved Africans rose in 1791 under gifted strategist Toussaint Louverture, fighting off European armies to found independent Haiti in 1804—the first independent nation in Latin America and the first republic born from an enslaved people’s revolution.

Six years later in New Spain, parish priest Father Miguel Hidalgo rang his church bell in Dolores on September 16, 1810, rallying Indigenous villagers and mestizos to overturn centuries of Spanish colonial inequality. Though captured in 1811, his Grito de Dolores lit an unstoppable spark leading to Mexican independence in 1821.`,
        principles: [
          {
            id: 'p-g6-soc-lat-1',
            title: 'Haiti & Mexico Independence Movements',
            standard: 'C3.D2.His.1.6-8',
            summary: 'Trace how Haiti and Mexico won independence and challenged colonial hierarchies.',
            bank: G6_SOC_BANKS.latinAmerica,
          },
        ],
      },
      {
        id: 'g6-soc-u6-l2',
        unitId: 'g6-soc-u6',
        title: 'Lesson 2: Simon Bolivar, Jose de San Martin & South American Republics',
        kind: 'lesson',
        partOf: 'CKHG Grade 6 Unit 6, Chapters 5–7',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 5–7, Latin American Independence Reader',
        videoUrl: U_LAT,
        videoTitle: 'CKHG Grade 6: Liberators of South America',
        attribution: CKHG_G6_ATTR,
        keyVocabulary: [
          { term: 'El Libertador', definition: 'Honorific title given to Simon Bolivar for freeing six South American nations.' },
          { term: 'Andes Crossing', definition: 'Daring 1817 march led by Jose de San Martin over icy mountain passes into Chile.' },
          { term: 'Gran Colombia', definition: 'Short-lived federation uniting Venezuela, Colombia, and Ecuador under Bolivar’s presidency.' },
        ],
        reading: `While Mexico forged freedom northward, two bold generals attacked Spanish armies from opposite ends of South America. In Venezuela and Colombia, wealthy Caracas-born leader Simon Bolivar endured defeats, rallied llanero cavalry, and earned the name El Libertador as republic after republic broke free from Madrid.

Simultaneously from Argentina, soldier-statesman Jose de San Martin shocked Spanish commanders in 1817 by marching an army and cannon straight over towering snow-packed Andes peaks to liberate Chile alongside Bernardo O’Higgins before sailing north to Peru. Within two astonishing decades, nearly every Spanish colony on the mainland stood independent.`,
        principles: [
          {
            id: 'p-g6-soc-lat-2',
            title: 'Bolivar & San Martin in South America',
            standard: 'OH.6.SS.7',
            summary: 'Trace the campaigns of Simon Bolivar and Jose de San Martin across the Andes and northern South America.',
            bank: G6_SOC_BANKS.latinAmerica,
          },
        ],
      },
      {
        id: 'g6-soc-u6-test',
        unitId: 'g6-soc-u6',
        title: 'Unit 6 Checkpoint: Latin American Independence',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review Latin American Independence Reader',
        videoUrl: U_LAT,
        videoTitle: 'CKHG Unit 6 Assessment: Independence for Latin America',
        attribution: CKHG_G6_ATTR,
        reading: 'Unit 6 checkpoint checking Haiti, Father Hidalgo, Simon Bolivar, Jose de San Martin, and Enlightenment roots.',
        principles: [
          {
            id: 'p-g6-soc-u6-t',
            title: 'Latin American Independence Mastery',
            standard: 'C3.D2.His.1.6-8',
            summary: 'Synthesize key leaders, turning points, and causes of Latin American independence.',
            bank: G6_SOC_BANKS.latinAmerica,
          },
        ],
      },
    ],
  },

  // UNIT 7: THE MAKING OF AMERICA: IMMIGRATION, INDUSTRIALIZATION & REFORM (CKHG Grade 6 Units 7–9)
  {
    id: 'g6-soc-u7',
    title: 'Unit 7: Making of America — Immigration, Cities & Reform (CKHG)',
    standards: ['C3.D2.His.4.6-8', 'C3.D2.Civ.14.6-8'],
    lessons: [
      {
        id: 'g6-soc-u7-l1',
        unitId: 'g6-soc-u7',
        title: 'Lesson 1: Ellis Island, Angel Island & Urban Growth',
        kind: 'lesson',
        partOf: 'CKHG Grade 6 Units 7–8',
        estimatedMinutes: 15,
        readerRef: 'Read CKHG Grade 6 Unit 7 Immigration & Unit 8 Urbanization Readers',
        videoUrl: U_IMM,
        videoTitle: 'CKHG Grade 6: Immigration & the Growth of American Cities',
        attribution: CKHG_G6_ATTR,
        keyVocabulary: [
          { term: 'Ellis Island', definition: 'Federal immigration station in New York Harbor welcoming millions from Europe.' },
          { term: 'Skyscraper', definition: 'Multi-story city building engineered around a riveted steel skeleton and elevators.' },
          { term: 'Tenement', definition: 'Crowded multi-family urban apartment block often lacking safe light or plumbing.' },
        ],
        reading: `Between 1880 and 1920, over twenty million newcomers crossed Atlantic and Pacific waters toward the United States seeking factory wages, religious safety, and fresh opportunity. Ships arriving in New York Harbor passed beneath the Statue of Liberty into Ellis Island, while Asian newcomers entered through California’s Angel Island.

Steel girders, suspension bridges, and electric streetcars transformed modest harbor ports into soaring metropolises like Chicago and New York. Immigrants worked long shifts in steel mills and garment shops, filling neighborhood streets with lively languages, mutual aid societies, bakeries, and newspapers while confronting crowded tenement housing and nativist prejudice.`,
        principles: [
          {
            id: 'p-g6-soc-mak-1',
            title: 'Immigration Waves & Industrial Cities',
            standard: 'C3.D2.His.4.6-8',
            summary: 'Describe immigrant journeys through Ellis Island and how steel technology reshaped growing US cities.',
            bank: G6_SOC_BANKS.makingAmerica,
          },
        ],
      },
      {
        id: 'g6-soc-u7-l2',
        unitId: 'g6-soc-u7',
        title: 'Lesson 2: Muckrakers, Progressive Reform & Women’s Suffrage',
        kind: 'lesson',
        partOf: 'CKHG Grade 6 Unit 9 (Reform in Industrial America)',
        estimatedMinutes: 15,
        readerRef: 'Read CKHG Grade 6 Unit 9 Reform in Industrial America Reader',
        videoUrl: U_REF,
        videoTitle: 'CKHG Grade 6: Progressive Reformers & Voting Rights',
        attribution: CKHG_G6_ATTR,
        keyVocabulary: [
          { term: 'Muckrakers', definition: 'Investigative journalists uncovering corruption, unsafe foods, and child labor abuses.' },
          { term: 'Hull House', definition: 'Chicago settlement center founded by Jane Addams offering classes and aid to immigrants.' },
          { term: 'Nineteenth Amendment', definition: '1920 Constitutional amendment guaranteeing American women the right to vote.' },
        ],
        reading: `Shocked by tenement slums, tainted meatpacking plants, and child factory shifts, Progressive reformers demanded civic action. Journalists dubbed muckrakers—including Upton Sinclair, Ida Tarbell, and photographer Jacob Riis—published vivid exposés spurring Pure Food and Drug laws and building codes.

Social pioneers like Jane Addams opened Hull House in Chicago to provide childcare, night English classes, and clean neighborhood parks, while suffragists organized marches across Washington until ratifying the Nineteenth Amendment in 1920 doubled democracy’s promise.`,
        principles: [
          {
            id: 'p-g6-soc-mak-2',
            title: 'Progressive Era Reforms & Suffrage',
            standard: 'C3.D2.Civ.14.6-8',
            summary: 'Explain how investigative journalism, settlement houses, and suffragists expanded civic protections.',
            bank: G6_SOC_BANKS.makingAmerica,
          },
        ],
      },
      {
        id: 'g6-soc-u7-test',
        unitId: 'g6-soc-u7',
        title: 'Unit 7 Checkpoint: Making of America',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review CKHG Making of America Units 7–9',
        videoUrl: U_URB,
        videoTitle: 'CKHG Unit 7 Assessment: Immigration, Urbanization & Reform',
        attribution: CKHG_G6_ATTR,
        reading: 'Unit 7 checkpoint testing Ellis Island immigration, steel skyscrapers, muckrakers, and the Nineteenth Amendment.',
        principles: [
          {
            id: 'p-g6-soc-u7-t',
            title: 'Making of America Mastery',
            standard: 'C3.D2.Civ.14.6-8',
            summary: 'Evaluate how immigration, industrial growth, and Progressive reforms reshaped America.',
            bank: G6_SOC_BANKS.makingAmerica,
          },
        ],
      },
    ],
  },

  // UNIT 8: OPTIONAL OHIO HISTORY & CIVICS EXTENSION (isOhioExtension: true)
  {
    id: 'g6-soc-u8-ohio',
    title: 'Unit 8: Ohio History & Civics (Optional State Extension)',
    standards: ['OH.6.SS.1', 'OH.4.SS.7'],
    isOhioExtension: true,
    lessons: [
      {
        id: 'g6-soc-u8-l1',
        unitId: 'g6-soc-u8-ohio',
        title: 'Lesson 1: Northwest Ordinance (1787) & Ohio Statehood (1803)',
        kind: 'lesson',
        partOf: 'Ohio History & Civics Module',
        isOhioExtension: true,
        estimatedMinutes: 15,
        readerRef: 'Ohio History Connection: Northwest Ordinance & 1803 Statehood',
        videoUrl: 'https://www.ohiohistory.org',
        videoTitle: 'Ohio History Connection: Territorial Rule to 1803 Statehood',
        reading: `Before Ohio became a state in 1803, Congress passed the landmark Northwest Ordinance of 1787. It created an orderly blueprint for western territories to enter the Union as full, equal states—while banning slavery across the Northwest Territory, safeguarding religious freedom, and setting aside public land to fund community schools.

Chillicothe delegates ratified Ohio’s first Constitution, and Ohio joined the United States as the 17th state on March 1, 1803, anchoring constitutional democracy between the Ohio River and Lake Erie.`,
        principles: [
          {
            id: 'p-g6-soc-ohio-1',
            title: 'Northwest Ordinance & Statehood',
            standard: 'OH.6.SS.1',
            summary: 'Identify rights and education guarantees under the 1787 Northwest Ordinance and 1803 statehood.',
            bank: G6_SOC_BANKS.ohioCivics,
          },
        ],
      },
      {
        id: 'g6-soc-u8-l2',
        unitId: 'g6-soc-u8-ohio',
        title: 'Lesson 2: Ohio Canals & the Underground Railroad',
        kind: 'lesson',
        partOf: 'Ohio History & Civics Module',
        isOhioExtension: true,
        estimatedMinutes: 15,
        readerRef: 'Ohio Memory & ODNR Canal Archives',
        videoUrl:
          'https://ohiodnr.gov/discover-and-learn/safety-conservation/about-ODNR/real-estate/canal-lands/recreation-ohio-canals',
        videoTitle: 'ODNR & Ohio Memory: Canal Commerce & Freedom Seekers',
        reading: `Carving the Ohio and Erie Canal connected interior farm valleys cleanly to Lake Erie harbors and East Coast shipping, slashing freight costs so Ohio wheat and pork reached distant ports.

At the same time, Ohio’s free soil bordering the Ohio River placed towns like Ripley, Marietta, and Oberlin at the heart of the Underground Railroad, where brave stationmasters such as John Rankin and John Parker risked imprisonment helping freedom seekers cross north toward safety.`,
        principles: [
          {
            id: 'p-g6-soc-ohio-2',
            title: 'Ohio Canals & Underground Railroad',
            standard: 'OH.6.SS.1',
            summary: 'Trace how canal infrastructure and border geography placed Ohio at the center of trade and abolition.',
            bank: G6_SOC_BANKS.ohioCivics,
          },
        ],
      },
    ],
  },

  // UNIT 9: EXPLORE HISTORY THROUGH VIRTUAL TOURS & ARCHIVES (UNGRADED)
  {
    id: 'g6-soc-u9-explore',
    title: 'Unit 9: Explore History Through Virtual Tours & Primary Sources',
    standards: ['C3 Social Studies Inquiry Arc'],
    kind: 'explore',
    lessons: [],
    exploreItems: [
      {
        id: 'exp-so6-smithsonian-tour',
        title: 'Smithsonian National Museum of Natural History Virtual Tour',
        type: 'virtual_tour',
        description: 'Walk through 360-degree digital museum exhibits exploring human cultures, ecosystems, and historic artifacts.',
        url: 'https://naturalhistory.si.edu/visit/virtual-tour',
        estimatedMinutes: 20,
        requiresParentPin: false,
        reflectionPrompt: 'Which museum exhibit surprised you most, and what evidence helped historians interpret it?',
      },
      {
        id: 'exp-so6-british-museum-timeline',
        title: 'British Museum: Museum of the World Interactive Timeline',
        type: 'simulation',
        description: 'Navigate an interactive 3D visual timeline connecting classical Greece, Rome, Africa, Asia, and the Americas.',
        url: 'https://britishmuseum.withgoogle.com/',
        estimatedMinutes: 20,
        requiresParentPin: false,
      },
      {
        id: 'exp-so6-google-earth-deserts',
        title: 'Google Earth: Desert Landscapes & Classical Landmarks',
        type: 'virtual_tour',
        description: 'Inspect satellite terrain of the Sahara, Atacama rain shadows, the Athenian Acropolis, and the Roman Forum.',
        url: 'https://earth.google.com/web/',
        estimatedMinutes: 15,
        requiresParentPin: false,
      },
      {
        id: 'exp-so6-ohio-history-connection',
        title: 'Ohio Memory Digital Primary Source Collections',
        type: 'reading',
        description: 'Inspect historic photographs, canal maps, and newspapers from Ohio’s early statehood and reform era.',
        url: 'https://ohiomemory.org/',
        estimatedMinutes: 15,
        requiresParentPin: false,
      },
    ],
  },

  // UNIT 10: TEACHER RESOURCES
  {
    id: 'g6-soc-u10-teacher',
    title: 'Unit 10: Teacher Resources (CKHG Grade 6)',
    standards: ['Teacher Reference'],
    kind: 'teacher_resources',
    lessons: [],
    resources: [
      {
        id: 'tr-so6-pacing',
        title: 'CKHG Grade 6 Social Studies 36-Week Pacing Guide',
        kind: 'pacing_guide',
        description: 'Full-year curriculum map aligning Core Knowledge History & Geography Grade 6 units and optional Ohio civics.',
        body: `### Grade 6 CKHG 36-Week Sequence
- **Weeks 1–4**: Unit 1 — World Deserts (Climate Belts, Rain Shadows, Sahara, Atacama, Kalahari, Gobi)
- **Weeks 5–10**: Unit 2 — Ancient Greece & Rome (Direct Democracy, Philosophy, Roman Republic, Twelve Tables)
- **Weeks 11–14**: Unit 3 — The Enlightenment (Locke, Montesquieu, Voltaire, Rousseau)
- **Weeks 15–19**: Unit 4 — The French Revolution & Romanticism (Estates, Bastille, Napoleon, Arts)
- **Weeks 20–24**: Unit 5 — The Industrial Revolution (Steam Engines, Factory Urbanization, Labor Unions)
- **Weeks 25–28**: Unit 6 — Independence for Latin America (Haiti, Hidalgo, Bolivar, San Martin)
- **Weeks 29–34**: Unit 7 — The Making of America (Ellis Island, Cities, Progressive Reform & Suffrage)
- **Weeks 35–36**: Unit 8 (Optional Ohio Extension) — Northwest Ordinance, 1803 Statehood & Ohio Canals`,
      },
      {
        id: 'tr-so6-maps',
        title: 'HIPPO Primary Source Analysis Protocol',
        kind: 'printable',
        description: 'Structured framework for analyzing Enlightenment pamphlets, revolutionary declarations, and Progressive articles.',
        body: `### Document Analysis Questions (HIPPO Method)
- **Historical Context**: When and where was this source created? What crisis or debate surrounded it?
- **Intended Audience**: Who did the author expect to persuade or inform?
- **Purpose**: What civic reform or political argument drove the author?
- **Point of View**: How did the author’s estate, role, or background shape the claim?
- **Outside Knowledge**: Which historical turning points confirm or challenge this document?`,
      },
    ],
  },
]
