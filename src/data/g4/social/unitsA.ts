import { Unit } from '../../../types'
import { G4_SOC_BANKS } from './banks'

export const CKHG_G4_ATTR =
  'Adapted from Core Knowledge History and Geography (CKHG) Grade 4 (CC BY-NC-SA 4.0), Core Knowledge Foundation. Free Student Readers at coreknowledge.org.'

const U_MAPS = 'https://www.coreknowledge.org/free-resource/ckhg-unit-01-using-maps/'
const U_MTNS = 'https://www.coreknowledge.org/free-resource/ckhg-unit-02-world-mountains/'
const U_MEDIEVAL = 'https://www.coreknowledge.org/free-resource/ckhg-unit-03-medieval-europe/'
const U_ISLAM =
  'https://www.coreknowledge.org/product/early-islamic-civilizations-african-kingdoms-ckhg-student-reader/'
const U_AFRICA =
  'https://www.coreknowledge.org/free-resource/ckhg-unit-05-early-medieval-african-kingdoms/'
const U_CHINA = 'https://www.coreknowledge.org/free-resource/ckhg-unit-06-dynasties-china/'

export const G4_SOCIAL_UNITS_A: Unit[] = [
  // UNIT 1: USING MAPS (CKHG Grade 4 Unit 1)
  {
    id: 'g4-soc-u1',
    title: 'Unit 1: Using Maps (CKHG)',
    standards: ['C3.D2.Geo.1.3-5', 'C3.D2.Geo.2.3-5'],
    lessons: [
      {
        id: 'g4-soc-u1-l1',
        unitId: 'g4-soc-u1',
        title: 'Lesson 1: Map Symbols, Compass Rose & Map Scale',
        kind: 'lesson',
        partOf: 'CKHG Unit 1, Chapters 1–2',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–2, Using Maps Reader',
        videoUrl: U_MAPS,
        videoTitle: 'CKHG Grade 4: Using Maps — Legends, Directions & Scale',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Map Legend (Key)', definition: 'A small box decoding every symbol, dot, icon, and colored line drawn on a map.' },
          { term: 'Compass Rose', definition: 'A directional emblem showing cardinal points (North, South, East, West) and intermediate directions.' },
          { term: 'Map Scale', definition: 'A measured bar translating inches or centimeters on paper into real miles or kilometers on Earth.' },
        ],
        reading: `Every map shrinks our enormous world onto a flat rectangle you can hold across your desk. Because mapmakers cannot draw full-sized highways, tall skyscrapers, and winding rivers cleanly on one sheet of paper, they invent clear visual shortcuts. Learning to decode these shortcuts turns any road map, park trail map, or globe into a dependable navigation guide.

First, a careful traveler reads the map key—also called the legend. Inside the legend box, simple pictures and colored lines tell you what each mark stands for: a tiny star marks a state capital, a dashed gray line might trace a hiking trail, and shaded green marks national parkland. Next, check the compass rose to confirm orientation. Cardinal directions mark North, South, East, and West, while intermediate directions—Northeast, Northwest, Southeast, and Southwest—describe routes angled neatly in between.

Finally, you need the map scale to measure real distances accurately. A bar scale shows that one inch across your page equals ten miles, fifty miles, or five hundred miles across real ground depending on how zoomed-out the map is. By lining a scrap sheet of paper or ruler between two dots and comparing against the scale bar, travelers calculate road distances cleanly before ever packing a suitcase!`,
        principles: [
          {
            id: 'p-g4-soc-maps-1',
            title: 'Map Keys, Cardinal Directions & Scales',
            standard: 'C3.D2.Geo.1.3-5',
            summary: 'Use map legends, compass roses, and scale bars to interpret direction and ground distance.',
            bank: G4_SOC_BANKS.maps,
          },
        ],
      },
      {
        id: 'g4-soc-u1-l2',
        unitId: 'g4-soc-u1',
        title: 'Lesson 2: Latitude, Longitude, Coordinates & Time Zones',
        kind: 'lesson',
        partOf: 'CKHG Unit 1, Chapters 3–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 3–4, Using Maps Reader',
        videoUrl: U_MAPS,
        videoTitle: 'CKHG Grade 4: Latitude, Longitude & World Time Zones',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Latitude', definition: 'Horizontal parallels measuring distance north or south of the 0-degree Equator.' },
          { term: 'Longitude', definition: 'Vertical meridians pole-to-pole measuring distance east or west of the Prime Meridian.' },
          { term: 'Time Zone', definition: 'One of 24 longitudinal bands keeping noon aligned with when the Sun passes overhead locally.' },
        ],
        reading: `Imagine trying to tell a rescue helicopter exactly where your sailboat drifted in the middle of the Atlantic Ocean with no street signs or landmarks nearby. Centuries ago, navigators solved that exact problem by wrapping Earth inside an imaginary coordinate grid of latitude and longitude lines.

Lines of latitude—called parallels because they never cross each other—circle the globe horizontally like steps on a ladder. The central 0-degree line is the Equator, splitting Earth into Northern and Southern Hemispheres. Lines of longitude—called meridians—sweep vertically from the North Pole down to the South Pole like orange slices. The 0-degree Prime Meridian runs through Greenwich, England, dividing the Eastern and Western Hemispheres. Pairing a latitude reading with a longitude reading creates an exact global address anywhere on land or sea!

This spinning global grid also explains world time zones. Because Earth completes one 360-degree rotation every 24 hours, sunlight sweeps across 15 degrees of longitude each hour. Dividing the planet into 24 main time zones ensures midday clocks strike 12:00 PM roughly when the Sun stands highest overhead in every city—meaning morning happens three hours earlier in New York than in California to the west.`,
        principles: [
          {
            id: 'p-g4-soc-maps-2',
            title: 'Geographic Coordinates & Time Zones',
            standard: 'C3.D2.Geo.2.3-5',
            summary: 'Locate places using latitude and longitude coordinates and explain why time shifts across zones.',
            bank: G4_SOC_BANKS.maps,
          },
        ],
      },
      {
        id: 'g4-soc-u1-test',
        unitId: 'g4-soc-u1',
        title: 'Unit 1 Exam: Using Maps Mastery',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Unit 1 Reader Assessment',
        videoUrl: U_MAPS,
        videoTitle: 'CKHG Unit 1 Exam: Using Maps',
        attribution: CKHG_G4_ATTR,
        reading: `Cumulative Unit 1 assessment covering map symbols, scales, cardinal and intermediate directions, the Equator and Prime Meridian, coordinate grids, and US/global time zones.`,
        principles: [
          {
            id: 'p-g4-soc-u1-t',
            title: 'Map Reading & Coordinates Mastery',
            standard: 'C3.D2.Geo.1.3-5',
            summary: 'Apply map reading skills to interpret scales, directions, and global grid coordinates.',
            bank: G4_SOC_BANKS.maps,
          },
        ],
      },
    ],
  },

  // UNIT 2: WORLD MOUNTAINS (CKHG Grade 4 Unit 2)
  {
    id: 'g4-soc-u2',
    title: 'Unit 2: World Mountains (CKHG)',
    standards: ['C3.D2.Geo.2.3-5', 'C3.D2.Geo.6.3-5'],
    lessons: [
      {
        id: 'g4-soc-u2-l1',
        unitId: 'g4-soc-u2',
        title: 'Lesson 1: How Mountains Form & Mountain Weather',
        kind: 'lesson',
        partOf: 'CKHG Unit 2, Chapters 1–2',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–2, World Mountains Reader',
        videoUrl: U_MTNS,
        videoTitle: 'CKHG Grade 4: Mountain Formation & Altitude Climate',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Fold Mountain', definition: 'Mountain range pushed skyward when slow-moving continental plates collide and crumple rock.' },
          { term: 'Altitude', definition: 'Vertical height rising above sea level—causing air to turn thinner and colder.' },
          { term: 'Timberline', definition: 'The mountain elevation above which freezing winds stop forest trees from growing.' },
        ],
        reading: `Towering thousands of feet into drifting clouds, major mountain chains shape where rivers start, where rain falls, and where historic nations traded or guarded their borders. Yet how does solid Earth thrust miles of granite skyward? Deep beneath our continents, huge puzzle pieces of crust called tectonic plates glide slowly over Earth’s mantle. Where two continental plates collide head-on over millions of years, immense rocky pressure crumples upward into fold mountains like the Himalayas and Alps. Elsewhere, molten magma erupting through crust builds cone-shaped volcanic mountains, or giant cracked blocks tilt upward into fault-block peaks.

Climbing upward from a warm valley floor up a high peak reveals rapid climate shifts. Air at higher altitudes grows thinner and noticeably colder—meaning you can stand in green tropical heat at the foot of South America’s Andes while peering upward at sparkling glaciers capped with snow year-round! Past a mountain’s invisible timberline, fierce cold winds prevent tall pines from surviving, leaving only hardy alpine moss, cushion plants, sure-footed mountain goats, and windswept snowfields subject to sudden late-winter avalanches.`,
        principles: [
          {
            id: 'p-g4-soc-mtn-1',
            title: 'Mountain Formation & Altitude Climate',
            standard: 'C3.D2.Geo.6.3-5',
            summary: 'Explain tectonic mountain formation and how rising elevation transforms temperature, timberlines, and hazards.',
            bank: G4_SOC_BANKS.mountains,
          },
        ],
      },
      {
        id: 'g4-soc-u2-l2',
        unitId: 'g4-soc-u2',
        title: 'Lesson 2: Great Ranges — Himalayas, Andes, Rockies & Alps',
        kind: 'lesson',
        partOf: 'CKHG Unit 2, Chapters 3–5',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 3–5, World Mountains Reader',
        videoUrl: U_MTNS,
        videoTitle: 'CKHG Grade 4: Major Mountain Ranges Around the World',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Himalayas', definition: 'Asia’s towering range bordering India and Tibet, home to Mount Everest.' },
          { term: 'Andes', definition: 'The world’s longest continental mountain range stretching down western South America.' },
          { term: 'Mountain Pass', definition: 'A lower winding gap cutting through high ridges that lets hikers, highways, and traders cross safely.' },
        ],
        reading: `Across every continent, majestic mountain chains anchor geography and human culture. In Asia stretches the mighty Himalaya range—nicknamed "the abode of snow"—crowned by Earth’s highest summit above sea level, Mount Everest, soaring over 29,000 feet! Melting snowpacks in the Himalayas feed great Asian rivers like the Ganges and Yangtze that nourish hundreds of millions of people downstream.

Down the western spine of South America runs the longest continental mountain range on Earth: the Andes, stretching over 4,300 miles from warm Caribbean coasts near Venezuela all the way to icy southern Patagonia. Centuries ago, Inca engineers carved stone stair-step terraces straight into steep Andes slopes to grow hardy potatoes and corn! In North America rise the jagged Rocky Mountains alongside older weathered eastern Appalachians, while Europe’s snow-draped Alps guard ancient trade passes connecting Italy with northern nations.

Across history, steep ranges acted as natural fortresses slowing invading armies, yet determined travelers found winding low gaps called mountain passes. Modern engineers tunnel railways through alpine rock and maintain passes so travelers cross safely despite blizzard winds.`,
        principles: [
          {
            id: 'p-g4-soc-mtn-2',
            title: 'Global Mountain Ranges & Human Geography',
            standard: 'C3.D2.Geo.2.3-5',
            summary: 'Locate the Himalayas, Andes, Rockies, and Alps and explain how mountain passes and rivers affect settlement.',
            bank: G4_SOC_BANKS.mountains,
          },
        ],
      },
      {
        id: 'g4-soc-u2-test',
        unitId: 'g4-soc-u2',
        title: 'Unit 2 Exam: World Mountains Mastery',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Unit 2 Reader Assessment',
        videoUrl: U_MTNS,
        videoTitle: 'CKHG Unit 2 Exam: World Mountains',
        attribution: CKHG_G4_ATTR,
        reading: `Unit 2 assessment covering plate-collision fold mountains, alpine climate elevation zones, avalanches, and global mountain chains (Himalayas, Andes, Rockies, Alps).`,
        principles: [
          {
            id: 'p-g4-soc-u2-t',
            title: 'World Mountains Synthesis',
            standard: 'C3.D2.Geo.2.3-5',
            summary: 'Synthesize mountain geography, formation, and human adaptation.',
            bank: G4_SOC_BANKS.mountains,
          },
        ],
      },
    ],
  },

  // UNIT 3: MEDIEVAL EUROPE (CKHG Grade 4 Unit 3)
  {
    id: 'g4-soc-u3',
    title: 'Unit 3: Medieval Europe (CKHG)',
    standards: ['C3.D2.His.1.3-5', 'C3.D2.Civ.2.3-5'],
    lessons: [
      {
        id: 'g4-soc-u3-l1',
        unitId: 'g4-soc-u3',
        title: 'Lesson 1: Feudalism, Manors, Knights & Chivalry',
        kind: 'lesson',
        partOf: 'CKHG Unit 3, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, Medieval Europe Reader',
        videoUrl: U_MEDIEVAL,
        videoTitle: 'CKHG Grade 4: European Feudalism & Castle Life',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Feudalism', definition: 'Medieval European social order trading land (fiefs) and protection for loyalty and military knighthood.' },
          { term: 'Serf', definition: 'A medieval manor peasant legally bound to farm the lord’s estate in return for shelter.' },
          { term: 'Chivalry', definition: 'The knightly code stressing bravery, honesty, courtesy, and defending the weak.' },
        ],
        reading: `After the Western Roman Empire collapsed in 476 CE, Europe lost its unified roads, laws, and central armies. Over the next thousand years—the Middle Ages—townspeople and villagers faced frequent Viking, Magyar, and local raids. Out of that urgent need for local defense grew feudalism, a tight pyramid of mutual promises built around land ownership and armed knights.

At the top stood a king who could not personally patrol every distant forest. To hold power, kings granted large land estates called fiefs to wealthy noble lords in exchange for sworn loyalty and soldiers. Lords in turn granted smaller estates to vassal knights—armored horsemen trained from childhood as pages and squires, sworn by the code of chivalry to fight bravely and protect the manor. On stony hillsides rose thick fortified castles ringed by protective water moats and drawbridges.

At the broad base of medieval society labored thousands of peasants and serfs. Serfs were not enslaved property to be sold away like objects, yet they were legally tied to the manor estate and could not leave without permission. Serfs plowed manor grain fields, repaired stone roads, and shared crops with the lord in exchange for simple cottages and castle shelter whenever raiders attacked.`,
        principles: [
          {
            id: 'p-g4-soc-med-1',
            title: 'Feudal System & Manor Society',
            standard: 'C3.D2.His.1.3-5',
            summary: 'Describe how kings, lords, knights, and serfs structured security and farming in medieval Europe.',
            bank: G4_SOC_BANKS.medievalEurope,
          },
        ],
      },
      {
        id: 'g4-soc-u3-l2',
        unitId: 'g4-soc-u3',
        title: 'Lesson 2: Towns, Craft Guilds, Magna Carta & Changing Europe',
        kind: 'lesson',
        partOf: 'CKHG Unit 3, Chapters 5–9',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 5–9, Medieval Europe Reader',
        videoUrl: U_MEDIEVAL,
        videoTitle: 'CKHG Grade 4: Guilds, Magna Carta & Late Middle Ages',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Guild', definition: 'A town association of craftspeople (like weavers or bakers) guarding fair prices, quality, and apprentice training.' },
          { term: 'Magna Carta', definition: 'Historic 1215 English charter forcing the king to obey written laws and fair court trials.' },
          { term: 'Black Death', definition: 'Deadly 1300s plague that swept Europe, drastically shrinking populations and weakening serfdom.' },
        ],
        reading: `As centuries passed, trade gradually revived across Europe. Bustling walled towns sprang up along busy rivers and crossroads, freeing enterprising craftspeople and merchants from rural manors. Inside towns, skilled artisans joined craft guilds—such as goldsmiths, cobblers, bakers, and weavers. A young apprentice trained for years under a master, crafted a fine "masterpiece" test project to become a journeyman, and ensured town goods stayed durable and fairly priced. Meanwhile, the Christian Church united communities across kingdoms, copying books inside peaceful monasteries and raising soaring stone Gothic cathedrals adorned with glowing stained glass.

Medieval England also planted vital seeds for modern constitutional freedom. When unpopular King John taxed nobles heavily and imprisoned foes unfairly without trial, angry English barons cornered him on a meadow at Runnymede in 1215 CE and forced him to place his royal seal on the Magna Carta ("Great Charter"). For the first time, the document declared that even a king is not above the law and must honor due process!

By the 1300s, terrible shocks altered medieval Europe forever. Long conflicts like the Hundred Years’ War introduced powerful longbows and cannons that reduced castle walls, while the devastating Black Death plague swept trade ports in 1347. With tragic worker shortages across fields, surviving peasants gained bargaining power to demand cash wages and leave feudal serfdom behind.`,
        principles: [
          {
            id: 'p-g4-soc-med-2',
            title: 'Guilds, Magna Carta & End of Feudalism',
            standard: 'C3.D2.Civ.2.3-5',
            summary: 'Explain how growing towns, guilds, the Magna Carta, and labor changes reshaped medieval Europe.',
            bank: G4_SOC_BANKS.medievalEurope,
          },
        ],
      },
      {
        id: 'g4-soc-u3-test',
        unitId: 'g4-soc-u3',
        title: 'Unit 3 Exam: Medieval Europe Mastery',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Unit 3 Reader Assessment',
        videoUrl: U_MEDIEVAL,
        videoTitle: 'CKHG Unit 3 Exam: Medieval Europe',
        attribution: CKHG_G4_ATTR,
        reading: `Cumulative Unit 3 assessment covering European feudalism, manor serfs, castles, knights, town guilds, monasteries, the 1215 Magna Carta, and the Black Death.`,
        principles: [
          {
            id: 'p-g4-soc-u3-t',
            title: 'Medieval Europe Mastery',
            standard: 'C3.D2.His.1.3-5',
            summary: 'Demonstrate understanding of medieval European social, economic, and legal developments.',
            bank: G4_SOC_BANKS.medievalEurope,
          },
        ],
      },
    ],
  },

  // UNIT 4: EARLY ISLAMIC CIVILIZATIONS (CKHG Grade 4 Unit 4)
  {
    id: 'g4-soc-u4',
    title: 'Unit 4: Early Islamic Civilizations (CKHG)',
    standards: ['C3.D2.His.2.3-5', 'C3.D2.Geo.4.3-5'],
    lessons: [
      {
        id: 'g4-soc-u4-l1',
        unitId: 'g4-soc-u4',
        title: 'Lesson 1: Arabian Crossroads, Origins & Spread of Islam',
        kind: 'lesson',
        partOf: 'CKHG Unit 4, Chapters 1–3',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–3, Early Islamic Civilizations Reader',
        videoUrl: U_ISLAM,
        videoTitle: 'CKHG Grade 4: Arabian Geography & Early Islamic World',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Arabian Peninsula', definition: 'Dry crossroads desert region lying between Asia, Africa, and the Mediterranean Sea.' },
          { term: 'Oasis', definition: 'A fertile green water spot fed by an underground spring inside a wide desert.' },
          { term: 'Caravan', definition: 'A large group of desert merchants and pack camels traveling together for safety.' },
        ],
        reading: `Between the Red Sea and the Persian Gulf lies the sun-baked Arabian Peninsula, a vital geographic bridge connecting Africa, Europe, and Asia. Across its vast gravel plains and towering sand dunes, early Arabian nomadic herders—called Bedouins—learned to track stars cleanly, guide camel caravans from fertile water oasis to oasis, and trade valuable spices, frankincense, and fine cloth along dusty crossroads towns like Mecca.

In the 600s CE, the religion of Islam began in Mecca and Medina around the teachings of the Prophet Muhammad, recorded in the holy Quran and centered on worship of one God (Allah), charity toward neighbors, prayer, and pilgrimage. Within a single century after 632 CE, Muslim armies, merchants, and scholars expanded across an enormous connected realm stretching eastward into Persia and northern India, westward across all North Africa, and northward onto Spain’s Iberian Peninsula.

Instead of splitting into isolated villages like early feudal Europe, cities across the early Islamic caliphate shared a common Arabic language of government and scholarship while connecting Indian Ocean ships with Mediterranean harbors in unprecedented long-distance trade.`,
        principles: [
          {
            id: 'p-g4-soc-isl-1',
            title: 'Arabian Geography & Islamic Expansion',
            standard: 'C3.D2.Geo.4.3-5',
            summary: 'Locate the Arabian Peninsula and trace how trade routes and unified culture linked distant regions.',
            bank: G4_SOC_BANKS.islamicCiv,
          },
        ],
      },
      {
        id: 'g4-soc-u4-l2',
        unitId: 'g4-soc-u4',
        title: 'Lesson 2: Golden Age of Learning — Baghdad, Math & Art',
        kind: 'lesson',
        partOf: 'CKHG Unit 4, Chapters 4–6',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 4–6, Early Islamic Civilizations Reader',
        videoUrl: U_ISLAM,
        videoTitle: 'CKHG Grade 4: The House of Wisdom & Islamic Golden Age',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'House of Wisdom', definition: 'Famous medieval Baghdad library and translation center uniting scholars from many backgrounds.' },
          { term: 'Algebra', definition: 'Systematic problem-solving branch of math pioneered in Baghdad using unknown variables.' },
          { term: 'Calligraphy', definition: 'Artistic decorative handwriting treasured across Islamic books, tiles, and mosque domes.' },
        ],
        reading: `While much of early medieval Europe struggled with local wars, great Islamic capitals such as Baghdad, Cairo, and Cordoba blazed with libraries, public hospitals, observatories, and paved lit streets! At Baghdad’s famed House of Wisdom, Arabic, Persian, Jewish, and Christian scholars translated ancient Greek, Indian, and Persian scrolls onto fine paper so precious discoveries in astronomy and engineering would not vanish.

Scientific breakthroughs flowed steadily from these cities. Mathematicians adopted Indian numerals and the symbol for zero—turning clumsy Roman numerals into fast modern Hindu-Arabic arithmetic—and mathematician al-Khwarizmi authored foundational books introducing algebra and step-by-step problem rules (algorithms). Physicians like Ibn Sina wrote detailed medical encyclopedias classifying hundreds of herbal medicines and opening free public teaching hospitals long before Europe established similar wards.

Islamic visual artists channeled extraordinary creativity into non-figurative beauty: shimmering blue mosaic tile domes, intricate endlessly interlocking geometric stars, graceful plant motifs (arabesques), and soaring Arabic calligraphy gracing brass astrolabes and grand courtyards.`,
        principles: [
          {
            id: 'p-g4-soc-isl-2',
            title: 'House of Wisdom, Science & Architecture',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Describe lasting Islamic Golden Age contributions in numerals, algebra, medicine, optics, and geometric art.',
            bank: G4_SOC_BANKS.islamicCiv,
          },
        ],
      },
    ],
  },

  // UNIT 5: EARLY & MEDIEVAL AFRICAN KINGDOMS (CKHG Grade 4 Unit 5)
  {
    id: 'g4-soc-u5',
    title: 'Unit 5: Early & Medieval African Kingdoms (CKHG)',
    standards: ['C3.D2.Geo.4.3-5', 'C3.D2.Eco.1.3-5'],
    lessons: [
      {
        id: 'g4-soc-u5-l1',
        unitId: 'g4-soc-u5',
        title: 'Lesson 1: Saharan Trade — Ghana & the Salt-Gold Route',
        kind: 'lesson',
        partOf: 'CKHG Unit 5, Chapters 1–3',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–3, African Kingdoms Reader',
        videoUrl: U_AFRICA,
        videoTitle: 'CKHG Grade 4: Trans-Saharan Caravans & Kingdom of Ghana',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Trans-Saharan Trade', definition: 'Long camel caravan routes crossing the Sahara Desert to link North Africa with West Africa.' },
          { term: 'Ghana', definition: 'Earliest great West African trading empire thriving between 400 and 1200 CE near the Niger and Senegal rivers.' },
          { term: 'Savanna', definition: 'Broad grassy plains dotted with scattered acacia trees sitting south of the Sahara Desert.' },
        ],
        reading: `Across the second-largest continent on Earth, dramatic landscapes span Mediterranean coasts, the vast scorching Sahara Desert, grassy tropical savannas, and dense lush rainforests along the equator. Around 400 CE, wise West African leaders living on the southern savanna frontier discovered a remarkable opportunity: turning simple geographic imbalance into golden prosperity!

Northern desert mines yielded gleaming white blocks of pure rock salt—an essential nutrient everyone needs in hot climates to survive and preserve food, yet rare across southern forests. Meanwhile, deep southern riverbeds hid rich alluvial gold deposits that northern kingdoms craved for jewelry and royal coins. Thanks to tough desert camels ("ships of the desert") with padded toes and closable nostrils, giant Berber caravans began crossing two months of scorching Saharan dunes carrying heavy salt slabs southward to trade directly for yellow gold!

Standing squarely between northern desert salt routes and southern gold mines sat the Kingdom of Ghana. Ghana did not even own all the gold mines itself—instead, its smart kings taxed every donkey and camel caravan entering or exiting their territory, using gold wealth and iron-tipped spears to build prosperous orderly cities and grand royal courts.`,
        principles: [
          {
            id: 'p-g4-soc-afr-1',
            title: 'Salt-for-Gold Trade & Ghana',
            standard: 'C3.D2.Eco.1.3-5',
            summary: 'Explain why Saharan salt and forest gold drove West African trade and how Ghana prospered as a crossroads.',
            bank: G4_SOC_BANKS.africanKingdoms,
          },
        ],
      },
      {
        id: 'g4-soc-u5-l2',
        unitId: 'g4-soc-u5',
        title: 'Lesson 2: Mali, Mansa Musa, Timbuktu & Great Zimbabwe',
        kind: 'lesson',
        partOf: 'CKHG Unit 5, Chapters 4–7',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 4–7, African Kingdoms Reader',
        videoUrl: U_AFRICA,
        videoTitle: 'CKHG Grade 4: Mansa Musa, Timbuktu & Griot Storytellers',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Mansa Musa', definition: 'Famous 1300s ruler of Mali whose dazzling pilgrimage and patronage turned Timbuktu into a world learning center.' },
          { term: 'Griot', definition: 'Trusted West African oral historian and musician preserving laws and royal legends through generations.' },
          { term: 'Timbuktu', definition: 'Legendary Malian desert port housing mud-brick mosques, universities, and thousands of priceless books.' },
        ],
        reading: `As Ghana faded, the dynamic West African Empire of Mali rose along the fertile Niger River under courageous founder Sundiata Keita, whose heroic rise oral storytellers and musicians called griots still chant vividly today! Griots memorized centuries of kings, proverbs, battles, and legal customs without needing printed volumes.

Mali reached its golden peak under Emperor Mansa Musa (reigned 1312–1337 CE). In 1324, Mansa Musa set out on a legendary 4,000-mile pilgrimage to Mecca accompanied by thousands of attendants and dozens of camels laden with shimmering gold dust. Everywhere Mansa Musa passed—especially Cairo, Egypt—he handed out generous gold gifts, built mosques, and put Mali prominently on famous European world maps! Returning home, he invited master architects and scholars to Timbuktu, transforming the Niger River trading crossroads into a world-class university hub overflowing with astronomers, doctors, judges, and handwritten Arabic manuscripts.

Later, powerful Songhai succeeded Mali in West Africa, while across eastern and southern Africa Swahili stone coastal cities sailed Arab dhows across the Indian Ocean and massive dry-stone enclosures rose at Great Zimbabwe without a single drop of mortar.`,
        principles: [
          {
            id: 'p-g4-soc-afr-2',
            title: 'Mali, Timbuktu, Griots & African Kingdoms',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Describe Mansa Musa’s legacy in Timbuktu, the cultural role of griots, and later empires Songhai and Great Zimbabwe.',
            bank: G4_SOC_BANKS.africanKingdoms,
          },
        ],
      },
      {
        id: 'g4-soc-u5-test',
        unitId: 'g4-soc-u5',
        title: 'Unit 5 Exam: Early Islamic Civilizations & African Kingdoms',
        kind: 'unit_test',
        estimatedMinutes: 16,
        readerRef: 'Units 4–5 Reader Assessment',
        videoUrl: U_AFRICA,
        videoTitle: 'CKHG Units 4–5 Exam: Islamic World & African Empires',
        attribution: CKHG_G4_ATTR,
        questionCount: 8,
        reading: `Comprehensive assessment synthesizing Arabian oasis trade, Baghdad’s House of Wisdom, algebra and geometric art, Saharan salt-for-gold caravans, Ghana, Mali under Mansa Musa, Timbuktu, and griot oral history.`,
        principles: [
          {
            id: 'p-g4-soc-u5-t1',
            title: 'Islamic Golden Age Review',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Synthesize geographic spread and scientific achievements.',
            bank: G4_SOC_BANKS.islamicCiv,
          },
          {
            id: 'p-g4-soc-u5-t2',
            title: 'African Kingdoms Review',
            standard: 'C3.D2.Eco.1.3-5',
            summary: 'Synthesize trans-Saharan trade, Mansa Musa, and Timbuktu.',
            bank: G4_SOC_BANKS.africanKingdoms,
          },
        ],
      },
    ],
  },

  // UNIT 6: DYNASTIES OF CHINA (CKHG Grade 4 Unit 6)
  {
    id: 'g4-soc-u6',
    title: 'Unit 6: Dynasties of China (CKHG)',
    standards: ['C3.D2.His.2.3-5', 'C3.D2.Geo.5.3-5'],
    lessons: [
      {
        id: 'g4-soc-u6-l1',
        unitId: 'g4-soc-u6',
        title: 'Lesson 1: First Emperor Qin, Great Wall & Han Silk Road',
        kind: 'lesson',
        partOf: 'CKHG Unit 6, Chapters 1–3',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–3, Dynasties of China Reader',
        videoUrl: U_CHINA,
        videoTitle: 'CKHG Grade 4: Qin Shi Huang, Terracotta Warriors & Silk Road',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Dynasty', definition: 'A long line of hereditary emperors or rulers from the same family.' },
          { term: 'Great Wall of China', definition: 'Connected stone and rammed-earth border wall guarding northern farming valleys against nomad raids.' },
          { term: 'Silk Road', definition: 'Ancient overland caravan network linking China across Central Asia with India, Persia, and Rome.' },
        ],
        reading: `After centuries of rival states battling one another across fertile Yellow and Yangtze river valleys, a fierce ruler named Qin Shi Huang unified China in 221 BCE as its First Emperor. Qin standardized Chinese writing characters, coin shapes, axle widths, and weights so merchants across distant provinces could trade cleanly. To protect northern farms from fast mounted raiders, Qin ordered hundreds of thousands of workers to join separate frontier fortifications into an early Great Wall—while preparing an astonishing underground tomb guarded by thousands of life-sized clay Terracotta Soldiers!

Following Qin’s harsh rule, the golden Han Dynasty (206 BCE–220 CE) guided China for over four centuries. Han craftspeople perfected strong iron plows, invented smooth tree-bark paper, and spun precious glowing silk thread harvested from silkworm cocoons. Caravans loaded with fine Chinese silk rode westward across deserts and snowy mountain passes along the Silk Road, trading silk bolts in Central Asia for sturdy horses, jade, spices, and Mediterranean glassware. Ideas traveled alongside merchandise—carrying Buddhism cleanly across mountain paths into East Asia.`,
        principles: [
          {
            id: 'p-g4-soc-chn-1',
            title: 'Qin Unification & Han Silk Road',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Explain how Qin Shi Huang unified China and how Han merchants connected Eurasia along the Silk Road.',
            bank: G4_SOC_BANKS.china,
          },
        ],
      },
      {
        id: 'g4-soc-u6-l2',
        unitId: 'g4-soc-u6',
        title: 'Lesson 2: Tang, Song & Ming — Inventions, Exams & Voyages',
        kind: 'lesson',
        partOf: 'CKHG Unit 6, Chapters 4–7',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 4–7, Dynasties of China Reader',
        videoUrl: U_CHINA,
        videoTitle: 'CKHG Grade 4: Tang & Song Inventions & Ming Forbidden City',
        attribution: CKHG_G4_ATTR,
        keyVocabulary: [
          { term: 'Civil Service Exam', definition: 'Tough written government test letting talented scholars earn official posts regardless of noble birth.' },
          { term: 'Woodblock & Movable Type', definition: 'Printing inventions allowing Chinese books and paper money to spread rapidly.' },
          { term: 'Forbidden City', definition: 'Vast walled Beijing palace complex built under the Ming Dynasty for emperors and court officials.' },
        ],
        reading: `During the flourishing Tang and Song dynasties (618–1279 CE), China boasted the largest, wealthiest cities in the world! Tang and Song emperors governed vast provinces using educated scholar-officials chosen through competitive civil service exams testing poetry, history, and Confucian ethics. Meanwhile, Song inventors astonished the world with four transformative inventions: clean paper, woodblock and early movable-type printing, magnetic compass needles that helped ocean sailors steer blindly under cloudy skies, and gunpowder! Song merchants even pioneered convenient lightweight paper money and gleaming white-and-blue porcelain pottery ("china").

After nomadic Mongol leader Kublai Khan ruled as Yuan Emperor (welcoming Venetian traveler Marco Polo to dazzling court cities), native Chinese leaders overthrew the Mongols to establish the Ming Dynasty (1368–1644). Ming architects rebuilt China’s Great Wall in towering brick with watchtowers, laid out the magnificent Crimson Forbidden City palace inside Beijing, and dispatched Admiral Zheng He’s gigantic multi-masted wooden treasure ships across the Indian Ocean to India, Arabia, and East Africa!`,
        principles: [
          {
            id: 'p-g4-soc-chn-2',
            title: 'Tang/Song Golden Age & Ming Voyages',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Describe civil service exams, transformative Chinese inventions, and the Ming Forbidden City and Zheng He fleets.',
            bank: G4_SOC_BANKS.china,
          },
        ],
      },
      {
        id: 'g4-soc-u6-test',
        unitId: 'g4-soc-u6',
        title: 'Unit 6 Exam: Dynasties of China Mastery',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Unit 6 Reader Assessment',
        videoUrl: U_CHINA,
        videoTitle: 'CKHG Unit 6 Exam: Dynasties of China',
        attribution: CKHG_G4_ATTR,
        reading: `Unit 6 assessment covering Qin Shi Huang’s Great Wall and standardizations, the Han Silk Road, civil service examinations, Tang and Song inventions (paper, printing, compass, gunpowder), and the Ming Dynasty.`,
        principles: [
          {
            id: 'p-g4-soc-u6-t',
            title: 'Dynasties of China Synthesis',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Synthesize key Chinese emperors, inventions, trade networks, and institutions.',
            bank: G4_SOC_BANKS.china,
          },
        ],
      },
    ],
  },
]
