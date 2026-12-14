import { Unit } from '../../../types'
import { G5_SOC_BANKS } from './banks'

export const CKHG_G5_ATTR =
  'Adapted from Core Knowledge History and Geography (CKHG) Grade 5 (CC BY-NC-SA 4.0), Core Knowledge Foundation. Free Student Readers at coreknowledge.org.'

const U_LAKES = 'https://www.coreknowledge.org/product/world-lakes-ckhg-student-reader/'
const U_MAI = 'https://www.coreknowledge.org/free-resource/ckhg-unit-02-maya-aztec-inca-civilizations/'
const U_EXP = 'https://www.coreknowledge.org/product/age-exploration-ckhg-student-reader/'
const U_REN =
  'https://www.coreknowledge.org/product/renaissance-englands-golden-age-ckhg-student-reader/'
const U_REF = 'https://www.coreknowledge.org/free-resource/ckhg-unit-05-reformation/'
const U_ENG = 'https://www.coreknowledge.org/free-resource/ckhg-unit-06-england-golden-age/'

export const G5_SOCIAL_UNITS_A: Unit[] = [
  // UNIT 1: WORLD LAKES (CKHG Grade 5 Unit 1)
  {
    id: 'g5-soc-u1',
    title: 'Unit 1: World Lakes (CKHG)',
    standards: ['C3.D2.Geo.2.3-5', 'C3.D2.Geo.4.3-5'],
    lessons: [
      {
        id: 'g5-soc-u1-l1',
        unitId: 'g5-soc-u1',
        title: 'Lesson 1: Great Lakes of North America & Lake Titicaca',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 1, Chapters 1–3',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–3, World Lakes Reader',
        videoUrl: U_LAKES,
        videoTitle: 'CKHG Grade 5: North American Great Lakes & Andean Lakes',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Great Lakes', definition: 'Five linked freshwater lakes (Superior, Michigan, Huron, Erie, Ontario) along US-Canada border.' },
          { term: 'Lock System', definition: 'Water-filled canal chambers raising or lowering cargo ships safely past steep waterfalls.' },
          { term: 'Lake Titicaca', definition: 'High-altitude Andean lake sitting over 12,500 feet above sea level between Peru and Bolivia.' },
        ],
        reading: `Just as rivers wind across every continent like liquid highways, great lakes act as vast freshwater reservoirs shaping settlement, weather, and trade. Nowhere in the Western Hemisphere are freshwater lakes larger than along the border between the United States and Canada: the five linked Great Lakes—Superior, Michigan, Huron, Erie, and Ontario! Together they hold nearly twenty percent of all unfrozen surface freshwater on planet Earth, carved out smoothly by colossal Ice Age glaciers. Shipping barges glide cleanly from grain fields in Duluth through locks past Niagara Falls and St. Lawrence River canals straight to Atlantic oceans!

Far south high in South America’s rugged Andes Mountains glistens another extraordinary body of water: Lake Titicaca, resting over two miles above sea level between Peru and Bolivia. Indigenous Uros communities living along Lake Titicaca have woven buoyant golden totora reeds for centuries to construct floating village islands, reed homes, and swift narrow fishing boats right atop sparkling cold highland waters.`,
        principles: [
          {
            id: 'p-g5-soc-lakes-1',
            title: 'Western Hemisphere Great Lakes & Trade',
            standard: 'C3.D2.Geo.2.3-5',
            summary: 'Locate the Great Lakes and Lake Titicaca and explain how locks and lakes support human settlement.',
            bank: G5_SOC_BANKS.worldLakes,
          },
        ],
      },
      {
        id: 'g5-soc-u1-l2',
        unitId: 'g5-soc-u1',
        title: 'Lesson 2: Lakes of Africa & Eurasia — Victoria, Caspian & Baikal',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 1, Chapters 4–5',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 4–5, World Lakes Reader',
        videoUrl: U_LAKES,
        videoTitle: 'CKHG Grade 5: Lakes of Africa, Asia & Closed Salt Basins',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Lake Victoria', definition: 'Africa’s largest lake by area, feeding the White Nile river system.' },
          { term: 'Closed Basin (Salt Lake)', definition: 'Inland lake where water leaves only by evaporation, concentrating dissolved salt (like the Caspian Sea).' },
          { term: 'Lake Baikal', definition: 'Deepest freshwater lake in the world, lying in Russian Siberia.' },
        ],
        reading: `Crossing the Atlantic to Africa reveals sprawling Lake Victoria—nested across Uganda, Kenya, and Tanzania as Africa’s largest lake and key headwater source feeding the mighty Nile River northward toward Egypt! Nearby long deep Rift Valley lakes such as Tanganyika hold dazzling colorful cichlid fish species found nowhere else on Earth.

Venture northeast into Eurasia and you encounter two geographic record-holders. First sits the enormous Caspian Sea—technically Earth’s largest enclosed inland lake! Because rivers pour in yet zero rivers flow out to the ocean, desert sunlight evaporates pure water upward while leaving trace mineral salts trapped forever, turning Caspian water salty and supporting prized sturgeon fisheries and oil shipping. Farther east across forested Russian Siberia lies ancient Lake Baikal—plunging over a mile straight down inside a rocky rift valley as Earth’s deepest and oldest freshwater lake, housing freshwater seals and twenty percent of Earth’s unfrozen freshwater!`,
        principles: [
          {
            id: 'p-g5-soc-lakes-2',
            title: 'Global Lakes: Nile Headwaters & Salt Basins',
            standard: 'C3.D2.Geo.4.3-5',
            summary: 'Contrast freshwater outlet lakes (Victoria, Baikal) with enclosed salty basins (Caspian Sea).',
            bank: G5_SOC_BANKS.worldLakes,
          },
        ],
      },
    ],
  },

  // UNIT 2: MAYA, AZTEC, AND INCA CIVILIZATIONS (CKHG Grade 5 Unit 2)
  {
    id: 'g5-soc-u2',
    title: 'Unit 2: Maya, Aztec, and Inca Civilizations (CKHG)',
    standards: ['C3.D2.His.2.3-5', 'C3.D2.Geo.5.3-5'],
    lessons: [
      {
        id: 'g5-soc-u2-l1',
        unitId: 'g5-soc-u2',
        title: 'Lesson 1: Maya Cities, Calendars & Mesoamerican Zero',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 2, Chapters 1–3',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–3, Maya, Aztec, and Inca Reader',
        videoUrl: U_MAI,
        videoTitle: 'CKHG Grade 5: Maya Science, Writing & Stepped Pyramids',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Mesoamerica', definition: 'Cultural region stretching across southern Mexico and northern Central America.' },
          { term: 'Hieroglyphs', definition: 'Intricate carved Maya picture-and-syllable symbols recording royal chronicles and astronomy.' },
          { term: 'Vigesimal Math (Zero)', definition: 'Base-20 Maya number system independently inventing the concept of zero (a shell symbol).' },
        ],
        reading: `Long before European ships reached the Western Hemisphere, dazzling urban civilizations flourished across humid rainforests and cool highlands of Mesoamerica. Earliest among these great builders stood the Maya—thriving across southern Mexico, Guatemala, and Belize from roughly 250 to 900 CE in independent stone city-states like Tikal, Palenque, and Chichen Itza!

Even beneath dense jungle canopy, Maya architects engineered towering limestone step-pyramids, stone ballcourts, and rainwater reservoirs. Maya scribes wrote books on beaten fig-bark paper using hundreds of graceful carved hieroglyphs, while Maya astronomers charted planets accurately from tall round observatories. Most astonishingly, Maya mathematicians independently invented a symbol for zero (shaped cleanly like a tiny shell) paired with base-20 dot-and-bar numerals to build remarkably precise 365-day solar calendars!`,
        principles: [
          {
            id: 'p-g5-soc-mai-1',
            title: 'Maya Astronomy, Zero & City-States',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Describe Maya achievements in architecture, hieroglyphic books, calendars, and base-20 math with zero.',
            bank: G5_SOC_BANKS.mayaAztecInca,
          },
        ],
      },
      {
        id: 'g5-soc-u2-l2',
        unitId: 'g5-soc-u2',
        title: 'Lesson 2: Aztec Tenochtitlan, Inca Andes & Spanish Conquest',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 2, Chapters 4–8',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 4–8, Maya, Aztec, and Inca Reader',
        videoUrl: U_MAI,
        videoTitle: 'CKHG Grade 5: Aztecs, Incas, Quipus & Conquistadors',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Chinampas', definition: 'Aztec floating island gardens anchored by willow roots on Lake Texcoco yielding abundant harvests.' },
          { term: 'Terrace Farming & Quipu', definition: 'Inca mountain stair farms (terraces) and knotted record cords (quipus) across the Andes.' },
          { term: 'Conquistadors', definition: 'Spanish soldiers (Cortes and Pizarro) who toppled Aztec and Inca empires in the 1500s.' },
        ],
        reading: `In the 1300s and 1400s, two immense empires dominated opposite ends of Latin America. Inside Mexico’s high valley, Aztec engineers built dazzling island capital Tenochtitlan right atop shallow Lake Texcoco! Joined cleanly to shores by stone causeways and watered by aqueducts, Aztec farmers wove lush reed-and-mud floating gardens called chinampas producing abundant maize, squash, beans, and chocolate. Meanwhile across 2,500 miles of South America’s towering Andes Mountains, the Inca Empire carved sunlit stone cities like Machu Picchu, farmed mountain terraces, connected provinces via paved runner roads and suspension bridges, and tracked grain and census records on knotted cotton cords called quipus!

Tragically, arrival of Spanish conquistadors—Hernan Cortes reaching Aztec Moctezuma II in 1519 and Francisco Pizarro reaching Inca Atahualpa in 1532—forever shattered both empires. Though vastly outnumbered, Spaniards possessed steel armor, horses, gunpowder, restless Indigenous allies eager to break tribute taxes, and invisible European diseases like smallpox that devastated populations lacking immunity.`,
        principles: [
          {
            id: 'p-g5-soc-mai-2',
            title: 'Aztec Chinampas, Inca Engineering & Encounter',
            standard: 'C3.D2.Geo.5.3-5',
            summary: 'Compare Aztec lake-island agriculture and Inca mountain terraces/quipus, and explain factors behind Spanish conquest.',
            bank: G5_SOC_BANKS.mayaAztecInca,
          },
        ],
      },
      {
        id: 'g5-soc-u2-test',
        unitId: 'g5-soc-u2',
        title: 'Unit 2 Exam: World Lakes & Ancient American Civilizations',
        kind: 'unit_test',
        estimatedMinutes: 16,
        readerRef: 'Units 1–2 Reader Assessment',
        videoUrl: U_MAI,
        videoTitle: 'CKHG Exam: World Lakes & Maya, Aztec, Inca',
        attribution: CKHG_G5_ATTR,
        questionCount: 8,
        reading: `Cumulative exam synthesizing North American Great Lakes, Lake Titicaca, Victoria, Caspian, and Baikal, plus Maya math/zero, Aztec chinampas, Inca terraces and quipus, and European contact.`,
        principles: [
          {
            id: 'p-g5-soc-u2-t1',
            title: 'World Lakes Review',
            standard: 'C3.D2.Geo.2.3-5',
            summary: 'Synthesize global lake systems.',
            bank: G5_SOC_BANKS.worldLakes,
          },
          {
            id: 'p-g5-soc-u2-t2',
            title: 'Maya, Aztec & Inca Mastery',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Synthesize Indigenous innovations and conquest causes.',
            bank: G5_SOC_BANKS.mayaAztecInca,
          },
        ],
      },
    ],
  },

  // UNIT 3: THE AGE OF EXPLORATION (CKHG Grade 5 Unit 3)
  {
    id: 'g5-soc-u3',
    title: 'Unit 3: The Age of Exploration (CKHG)',
    standards: ['C3.D2.His.1.3-5', 'C3.D2.Geo.4.3-5'],
    lessons: [
      {
        id: 'g5-soc-u3-l1',
        unitId: 'g5-soc-u3',
        title: 'Lesson 1: Spice Routes, Astrolabes & Portuguese Caravels',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 3, Chapters 1–3',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–3, Age of Exploration Reader',
        videoUrl: U_EXP,
        videoTitle: 'CKHG Grade 5: Spice Trade, Caravels & Navigational Tools',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Caravel', definition: 'Fast nimble 1400s Iberian ship combining square ocean sails with triangular lateen sails.' },
          { term: 'Astrolabe & Compass', definition: 'Brass angle-finder measuring Sun/star latitude (astrolabe) paired with magnetized north needle.' },
          { term: 'Spice Trade', definition: 'Lucrative Asian commerce in pepper, cinnamon, nutmeg, and cloves driving sea exploration.' },
        ],
        reading: `Why did European sailors suddenly risk storm-tossed unknown oceans across the late 1400s? Look straight into medieval spice chests! Without refrigerators, cooks relied fiercely on fragrant Asian black pepper, cinnamon, nutmeg, and cloves from India and the Spice Islands to preserve meats and season winter stews. Yet overland Silk Road spices changed hands dozens of times through taxed caravan routes, making a single pound of cloves almost worth its weight in gold!

To cut out costly middlemen, Portugal’s Prince Henry the Navigator founded coastal navigation workshops in the early 1400s. Skilled shipbuilders designed fast agile caravels blending sturdy ocean hulls with triangular lateen sails able to tack smoothly into headwinds. Equipped with magnetized compasses and brass astrolabes measuring star angles to calculate north-south latitude, Portuguese captains Bartolomeu Dias (rounding Africa’s Cape of Good Hope in 1488) and Vasco da Gama (reaching India in 1498) finally unlocked direct ocean commerce linking Atlantic harbors to Asian spice ports!`,
        principles: [
          {
            id: 'p-g5-soc-exp-1',
            title: 'Motivations & Navigation Technology',
            standard: 'C3.D2.His.1.3-5',
            summary: 'Explain spice-trade motives and how caravels, compasses, and astrolabes enabled open-ocean voyages.',
            bank: G5_SOC_BANKS.exploration,
          },
        ],
      },
      {
        id: 'g5-soc-u3-l2',
        unitId: 'g5-soc-u3',
        title: 'Lesson 2: Columbus, Magellan & the Columbian Exchange',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 3, Chapters 4–7',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 4–7, Age of Exploration Reader',
        videoUrl: U_EXP,
        videoTitle: 'CKHG Grade 5: Global Voyages & The Columbian Exchange',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Circumnavigate', definition: 'To sail completely around the entire Earth, first achieved by Magellan’s 1519–1522 voyage.' },
          { term: 'Columbian Exchange', definition: 'Permanent global swap of crops, livestock, peoples, and diseases between Americas and Afro-Eurasia.' },
          { term: 'Treaty of Tordesillas', definition: '1494 dividing line splitting non-European Atlantic discovery claims between Spain and Portugal.' },
        ],
        reading: `While Portuguese ships rounded Africa eastward, Genoese mariner Christopher Columbus persuaded Spanish rulers Ferdinand and Isabella in 1492 that Asia lay quickly across the western Atlantic. Misjudging Earth’s true circumference, Columbus stepped ashore in the Caribbean Bahamas instead—uniting two long-separated hemispheres permanently! Soon Ferdinand Magellan’s 1519 Spanish fleet pushed around icy southern South America into the vast Pacific Ocean; though Magellan died in the Philippines, Basque captain Juan Sebastian Elcano steered the battered ship Victoria safely home to Spain in 1522 as the first expedition to circumnavigate Earth!

That permanent linkage triggered the world-altering Columbian Exchange. Native American crops—potatoes, corn (maize), tomatoes, squash, and cacao—transformed diets across Europe, Africa, and China, fueling booming populations. Conversely, horses, cattle, wheat, honeybees, and tragic European infectious diseases like smallpox forever reshaped Indigenous American life, while European plantations sparked the brutal Transatlantic Slave Trade forcing millions of West Africans across the Middle Passage.`,
        principles: [
          {
            id: 'p-g5-soc-exp-2',
            title: 'Global Voyages & Columbian Exchange Impact',
            standard: 'C3.D2.Geo.4.3-5',
            summary: 'Describe circumnavigation voyages and evaluate ecological and human consequences of the Columbian Exchange.',
            bank: G5_SOC_BANKS.exploration,
          },
        ],
      },
    ],
  },

  // UNIT 4: THE RENAISSANCE (CKHG Grade 5 Unit 4)
  {
    id: 'g5-soc-u4',
    title: 'Unit 4: The Renaissance (CKHG)',
    standards: ['C3.D2.His.2.3-5', 'C3.D2.His.4.3-5'],
    lessons: [
      {
        id: 'g5-soc-u4-l1',
        unitId: 'g5-soc-u4',
        title: 'Lesson 1: Florence, Humanism, Da Vinci & Michelangelo',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 4, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, Renaissance Reader',
        videoUrl: U_REN,
        videoTitle: 'CKHG Grade 5: Italian Renaissance, Humanism & Master Art',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Renaissance', definition: 'Literally "rebirth"—cultural flowering across Europe (1350–1600) reviving classical Greek/Roman learning.' },
          { term: 'Humanism', definition: 'Renaissance philosophy celebrating human creativity, literature, civic life, and real-world observation.' },
          { term: 'Linear Perspective', definition: 'Art technique using vanishing points so flat painted scenes look convincingly deep and three-dimensional.' },
        ],
        reading: `As thriving Mediterranean trade poured gold into bustling northern Italian city-states—Florence, Venice, Milan, and Rome—bankers like Florence’s powerful Medici family became enthusiastic art patrons. Out of their sunlit workshops blossomed the Renaissance, French for "rebirth," sparking centuries of thrilling rediscovery across painting, sculpture, architecture, science, and humanist literature!

Renaissance scholars called humanists studied neglected Greek and Roman manuscripts alongside present-day nature, celebrating human potential rather than focusing solely on medieval isolation. Artists transformed painting forever: Filippo Brunelleschi raised Florence’s towering brick cathedral dome and pioneered linear perspective so painted backgrounds shrink accurately toward vanishing horizons. Master polymath Leonardo da Vinci painted enigmatic portraits like the Mona Lisa while filling thousands of mirror-written notebook pages with anatomy sketches and flying machines, while towering sculptor Michelangelo Buonarroti chiseled the marble David and painted sweeping ceiling frescoes high inside Rome’s Sistine Chapel!`,
        principles: [
          {
            id: 'p-g5-soc-ren-1',
            title: 'Italian Humanism & Renaissance Art',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Explain how Italian trade, patronage, humanism, perspective, Da Vinci, and Michelangelo reshaped European culture.',
            bank: G5_SOC_BANKS.renaissanceReformation,
          },
        ],
      },
      {
        id: 'g5-soc-u4-l2',
        unitId: 'g5-soc-u4',
        title: 'Lesson 2: Northern Renaissance & Gutenberg’s Printing Press',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 4, Chapters 5–6',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 5–6, Renaissance Reader',
        videoUrl: U_REN,
        videoTitle: 'CKHG Grade 5: Gutenberg’s Press & Northern Renaissance',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Movable-Type Printing Press', definition: '1450s European press invented by Johannes Gutenberg using reusable metal letter blocks.' },
          { term: 'Vernacular', definition: 'Everyday spoken national languages (like German, English, French) rather than scholarly Latin alone.' },
        ],
        reading: `For centuries, European books were luxury treasures copied painfully word-by-word onto animal parchment by monastery scribes—meaning a single Bible could take a monk over a year to hand-letter! Around 1450 in Mainz, Germany, metalworker Johannes Gutenberg combined earlier Asian printing principles with durable cast metal letters, oil-based ink, and a sturdy screw wine-press to unveil Europe’s first movable-type printing press!

Within fifty years, millions of affordable printed books rolled out of bustling print shops from Antwerp to Venice in everyday vernacular languages like German, French, and English—igniting a continental literacy boom! Northern Renaissance artists such as Jan van Eyck mastered luminous oil glazes painting ordinary village weddings cleanly, while Dutch humanist Erasmus and English statesman Thomas More used crisp printed satire to encourage moral civic reform.`,
        principles: [
          {
            id: 'p-g5-soc-ren-2',
            title: 'Gutenberg Press & Literacy Revolution',
            standard: 'C3.D2.His.4.3-5',
            summary: 'Analyze how movable-type printing accelerated literacy, vernacular writing, and spread Renaissance learning northward.',
            bank: G5_SOC_BANKS.renaissanceReformation,
          },
        ],
      },
    ],
  },

  // UNIT 5: THE REFORMATION (CKHG Grade 5 Unit 5)
  {
    id: 'g5-soc-u5',
    title: 'Unit 5: The Reformation (CKHG)',
    standards: ['C3.D2.His.3.3-5', 'C3.D2.Civ.2.3-5'],
    lessons: [
      {
        id: 'g5-soc-u5-l1',
        unitId: 'g5-soc-u5',
        title: 'Lesson 1: Martin Luther, Printing & Protestant Branches',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 5, Chapters 1–3',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–3, Reformation Reader',
        videoUrl: U_REF,
        videoTitle: 'CKHG Grade 5: Martin Luther & The Protestant Reformation',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Reformation', definition: '1500s religious reform movement splitting Western Christianity into Catholic and Protestant churches.' },
          { term: 'Indulgence', definition: 'Document sold to reduce spiritual penalty for sin, strongly criticized by Martin Luther.' },
          { term: 'Protestant', definition: 'Christians separating from Roman Catholic authority during the 1500s reforms.' },
        ],
        reading: `As Gutenberg’s presses put affordable Bibles into everyday readers’ hands across Europe, intense debate broke out over Church wealth and practices. In 1517, earnest German monk and professor Martin Luther grew outraged watching sellers collect cash for printed indulgences promising spiritual pardon. Luther wrote Ninety-Five Theses—arguments questioning indulgence sales and teaching salvation rests on sincere faith and reading scripture directly—and circulated them for scholarly debate!

Thanks immediately to printing presses, German pamphlets translated Luther’s ideas across kingdoms within weeks, sparking the sweeping Protestant Reformation! When imperial rulers summoned Luther before the Diet of Worms demanding he recant his books, Luther refused boldly on conscience. Soon distinct Protestant traditions emerged across Europe: Lutheranism across Germany and Scandinavia, John Calvin’s Reformed movement in Geneva, and the Church of England. Across Europe, religious reform pushed nations to translate scriptures into native tongues and slowly sowed early debates toward religious liberty.`,
        principles: [
          {
            id: 'p-g5-soc-ref-1',
            title: 'Luther, Printing & Protestant Reform',
            standard: 'C3.D2.His.3.3-5',
            summary: 'Explain Martin Luther’s Ninety-Five Theses, how print amplified reform, and major Reformation branches.',
            bank: G5_SOC_BANKS.renaissanceReformation,
          },
        ],
      },
      {
        id: 'g5-soc-u5-l2',
        unitId: 'g5-soc-u5',
        title: 'Lesson 2: Counter-Reformation, Council of Trent & Scientific Curiosity',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 5, Chapters 4–5',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 4–5, Reformation Reader',
        videoUrl: U_REF,
        videoTitle: 'CKHG Grade 5: Counter-Reformation & Council of Trent',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Counter-Reformation', definition: 'Catholic Church internal renewal addressing clergy abuses and founding Jesuit schools.' },
          { term: 'Jesuits', definition: 'Society of Jesus order founded by Ignatius of Loyola famous for rigorous schools worldwide.' },
        ],
        reading: `Recognizing urgent problems inside their own ranks, Catholic leaders launched a sweeping internal renewal known as the Counter-Reformation. Meeting across several years between 1545 and 1563 at the Council of Trent, bishops reaffirmed core Catholic beliefs while halting indulgence sales, requiring stricter seminary training for priests, and banning corruption in parishes. Simultaneously, Spanish soldier-scholar Ignatius of Loyola organized the Society of Jesus—or Jesuits—creating rigorous classical universities and schools across Europe, Asia, and the Americas.

Even amid bitter European wars over religion across the 1500s and early 1600s, new curiosity about natural laws surged forward as astronomers Copernicus and Galileo peered upward through newly ground glass telescopes—bridging Europe’s Age of Discovery steadily toward modern empirical science.`,
        principles: [
          {
            id: 'p-g5-soc-ref-2',
            title: 'Catholic Renewal & Council of Trent',
            standard: 'C3.D2.Civ.2.3-5',
            summary: 'Describe internal reforms of the Council of Trent and Jesuit schools during the Counter-Reformation.',
            bank: G5_SOC_BANKS.renaissanceReformation,
          },
        ],
      },
      {
        id: 'g5-soc-u5-test',
        unitId: 'g5-soc-u5',
        title: 'Unit 5 Exam: Exploration, Renaissance & Reformation',
        kind: 'unit_test',
        estimatedMinutes: 16,
        readerRef: 'Units 3–5 Reader Assessment',
        videoUrl: U_REN,
        videoTitle: 'CKHG Exam: Exploration, Renaissance & Reformation',
        attribution: CKHG_G5_ATTR,
        questionCount: 8,
        reading: `Cumulative exam synthesizing spice-trade ocean navigation, Magellan’s circumnavigation, the Columbian Exchange, Italian Renaissance humanism and art, Gutenberg printing, and the Reformation.`,
        principles: [
          {
            id: 'p-g5-soc-u5-t1',
            title: 'Age of Exploration',
            standard: 'C3.D2.Geo.4.3-5',
            summary: 'Synthesize ocean exploration and global biological exchanges.',
            bank: G5_SOC_BANKS.exploration,
          },
          {
            id: 'p-g5-soc-u5-t2',
            title: 'Renaissance & Reformation',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Synthesize Renaissance art, print, and religious reforms.',
            bank: G5_SOC_BANKS.renaissanceReformation,
          },
        ],
      },
    ],
  },

  // UNIT 6: ENGLAND IN THE GOLDEN AGE (CKHG Grade 5 Unit 6)
  {
    id: 'g5-soc-u6',
    title: 'Unit 6: England in the Golden Age (CKHG)',
    standards: ['C3.D2.His.1.3-5', 'C3.D2.Civ.3.3-5'],
    lessons: [
      {
        id: 'g5-soc-u6-l1',
        unitId: 'g5-soc-u6',
        title: 'Lesson 1: Tudor England, Elizabeth I & Shakespeare',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 6, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, England in the Golden Age Reader',
        videoUrl: U_ENG,
        videoTitle: 'CKHG Grade 5: Queen Elizabeth I, Armada & Shakespeare',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Spanish Armada', definition: '1588 giant Spanish invasion fleet defeated by nimble English ships and Fierce North Sea storms.' },
          { term: 'Globe Theatre', definition: 'Open-air octagonal London playhouse where William Shakespeare’s dramas thrilled crowds.' },
        ],
        reading: `During the 1500s, England transformed under the colorful Tudor monarchs from a modest island kingdom into a daring maritime and literary powerhouse! After Henry VIII severed ties with Rome to establish the Church of England, his brilliant red-haired daughter Queen Elizabeth I ascended the throne in 1558 amid bitter religious tension. Balancing Catholics and Protestants carefully at home while inspiring fierce national loyalty, Elizabeth presided over England’s legendary Golden Age!

In 1588, Spain’s King Philip II launched the mighty Spanish Armada—130 towering warships—to invade England. Outmaneuvered by Sir Francis Drake’s swift English ships and scattered by fierce Atlantic gales, the Armada limped home shattered, opening the Atlantic wide to future English voyages! Meanwhile, along London’s Thames River inside the packed open-air Globe Theatre, playwright William Shakespeare delighted nobles and penny-paying groundlings alike with timeless comedies, tragedies, and historical dramas.`,
        principles: [
          {
            id: 'p-g5-soc-eng-1',
            title: 'Elizabethan Golden Age & Sea Power',
            standard: 'C3.D2.His.1.3-5',
            summary: 'Describe Queen Elizabeth I’s leadership, the 1588 Spanish Armada victory, and William Shakespeare’s cultural impact.',
            bank: G5_SOC_BANKS.englandRussiaJapan,
          },
        ],
      },
      {
        id: 'g5-soc-u6-l2',
        unitId: 'g5-soc-u6',
        title: 'Lesson 2: English Civil War, Glorious Revolution & Bill of Rights',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 6, Chapters 5–7',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 5–7, England in the Golden Age Reader',
        videoUrl: U_ENG,
        videoTitle: 'CKHG Grade 5: Civil War to the 1689 English Bill of Rights',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Parliamentarians', definition: 'Supporters of elected Parliament led by Oliver Cromwell battling King Charles I.' },
          { term: 'English Bill of Rights', definition: '1689 landmark law confirming Parliament’s supremacy over monarchs and protecting citizen liberties.' },
        ],
        reading: `Following Elizabeth I, Stuart kings James I and Charles I clashed fiercely with elected English Parliament by claiming absolute "divine right of kings" to rule and tax without citizens’ consent! That bitter quarrel exploded in the 1640s English Civil War between royal Cavaliers and Oliver Cromwell’s Parliamentary forces—ending with Charles I’s execution and a brief Puritan Commonwealth before Parliament restored the monarchy carefully under Charles II.

Decades later in 1688, Parliament invited William and Mary to take the throne peacefully in the Glorious Revolution on one historic condition: signing the 1689 English Bill of Rights! That foundational law guaranteed free elections, banned kings from taxing or keeping armies without Parliament’s approval, and protected trial by jury—ideas American colonists later wove directly into the US Constitution!`,
        principles: [
          {
            id: 'p-g5-soc-eng-2',
            title: 'English Civil War & Constitutional Monarchy',
            standard: 'C3.D2.Civ.3.3-5',
            summary: 'Trace England’s struggle between royal absolutism and Parliament culminating in the 1689 Bill of Rights.',
            bank: G5_SOC_BANKS.englandRussiaJapan,
          },
        ],
      },
    ],
  },
]
