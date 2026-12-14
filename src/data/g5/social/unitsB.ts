import { Unit } from '../../../types'
import { G5_SOC_BANKS } from './banks'
import { CKHG_G5_ATTR } from './unitsA'

const U_RUSSIA = 'https://www.coreknowledge.org/free-resource/ckhg-unit-07-early-russia/'
const U_JAPAN = 'https://www.coreknowledge.org/free-resource/ckhg-unit-08-feudal-japan/'
const U_US_GEO = 'https://www.coreknowledge.org/free-resource/ckhg-unit-09-geography-united-states/'
const U_WEST_PRE =
  'https://www.coreknowledge.org/free-resource/ckhg-unit-10-westward-expansion-civil-war/'
const U_CIVIL_WAR = 'https://www.coreknowledge.org/product/civil-war-ckhg-student-reader/'
const U_NATIVE_POST =
  'https://www.coreknowledge.org/free-resource/ckhg-unit-13-native-americans-cultures-conflicts/'

export const G5_SOCIAL_UNITS_B: Unit[] = [
  // UNIT 7: EARLY RUSSIA & FEUDAL JAPAN (CKHG Grade 5 Units 7–8)
  {
    id: 'g5-soc-u7',
    title: 'Unit 7: Early Russia & Feudal Japan (CKHG)',
    standards: ['C3.D2.Geo.4.3-5', 'C3.D2.His.2.3-5'],
    lessons: [
      {
        id: 'g5-soc-u7-l1',
        unitId: 'g5-soc-u7',
        title: 'Lesson 1: Early Russia — Moscow, Ivan III & Peter the Great',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 7, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, Early Russia Reader',
        videoUrl: U_RUSSIA,
        videoTitle: 'CKHG Grade 5: Geography & Rise of Czars in Early Russia',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Steppes', definition: 'Immense flat treeless grasslands stretching across southern Russia and Eurasia.' },
          { term: 'Czar', definition: 'Russian title for emperor derived from Roman "Caesar," first claimed formally by Ivan IV.' },
          { term: 'Westernization', definition: 'Peter the Great’s campaign bringing European shipyards, schools, and science into Russia.' },
        ],
        reading: `Stretching smoothly across northern Europe and Asia past the gentle Ural Mountains, immense Russia unfolds across frozen Arctic tundra, thick pine taiga forests, and windswept grassy steppes watered by broad rivers like the Volga! Out of early medieval trading principalities centered in Kiev and Moscow grew an immense Eurasian state shaped by Eastern Orthodox Christianity and fierce resistance to Mongol rule.

Moscow’s Grand Prince Ivan III ("Ivan the Great") finally unified Russian lands and ended Mongol tribute in 1480, while his grandson Ivan IV ("Ivan the Terrible") claimed the supreme Roman-inspired title Czar and constructed colorful St. Basil’s Cathedral. Over a century later, energetic Czar Peter the Great traveled across Holland and England disguised as an apprentice shipwright to learn modern naval engineering, founding sparkling northern port city St. Petersburg as Russia’s "Window on the West"—followed by Catherine the Great expanding Russian borders and arts toward the Black Sea.`,
        principles: [
          {
            id: 'p-g5-soc-rus',
            title: 'Russian Geography & Czarist Modernization',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Describe how geography, Moscow’s rise, Ivan III, and Peter the Great transformed Russia into a Eurasian empire.',
            bank: G5_SOC_BANKS.englandRussiaJapan,
          },
        ],
      },
      {
        id: 'g5-soc-u7-l2',
        unitId: 'g5-soc-u7',
        title: 'Lesson 2: Feudal Japan — Shoguns, Samurai, Bushido & Isolation',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 8, Chapters 1–5',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–5, Feudal Japan Reader',
        videoUrl: U_JAPAN,
        videoTitle: 'CKHG Grade 5: Samurai, Shoguns & Tokugawa Isolation',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Archipelago', definition: 'A chain of mountainous Pacific islands (Honshu, Hokkaido, Kyushu, Shikoku) forming Japan.' },
          { term: 'Shogun & Samurai', definition: 'Supreme military ruler (Shogun) commanding daimyo lords and noble samurai knights.' },
          { term: 'Bushido', definition: 'The "Way of the Warrior" code valuing fearless loyalty, honor, self-discipline, and courtesy.' },
        ],
        reading: `East of mainland Asia lies Japan—a rugged mountainous volcanic archipelago ringed by stormy Pacific seas! Surrounded by ocean water yet short on flat farmland, Japanese communities turned creatively toward fishing, hillside rice terraces, graceful Shinto reverence for natural spirits (kami), and peaceful Zen Buddhist art forms including ink painting, origami, tea ceremonies, and seventeen-syllable haiku poetry.

During medieval centuries much like feudal Europe, rival noble daimyo warlords competed for farmland until a supreme military commander called the Shogun unified power beneath a respected yet largely ceremonial Emperor in Kyoto. Daimyo relied upon skilled, fiercely loyal samurai warriors guided by Bushido ("the way of the warrior"). In 1603, Tokugawa Ieyasu ended civil wars cleanly and shut Japanese ports tightly against most foreign traders for over 200 years (sakoku isolation) to preserve peaceful internal stability.`,
        principles: [
          {
            id: 'p-g5-soc-jap',
            title: 'Feudal Japanese Hierarchy & Cultural Arts',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Compare Japanese shoguns, daimyo, and samurai with European feudalism and explain Tokugawa isolation.',
            bank: G5_SOC_BANKS.englandRussiaJapan,
          },
        ],
      },
      {
        id: 'g5-soc-u7-test',
        unitId: 'g5-soc-u7',
        title: 'Unit 7 Exam: England, Early Russia & Feudal Japan',
        kind: 'unit_test',
        estimatedMinutes: 16,
        readerRef: 'Units 6–7 Assessment',
        videoUrl: U_JAPAN,
        videoTitle: 'CKHG Exam: England, Early Russia & Feudal Japan',
        attribution: CKHG_G5_ATTR,
        questionCount: 8,
        reading: `Assessment covering Elizabeth I and the Spanish Armada, English Civil War and 1689 Bill of Rights, Peter the Great’s westernization in Russia, and Japan’s shoguns, samurai, and isolation.`,
        principles: [
          {
            id: 'p-g5-soc-u7-t',
            title: 'Early Modern Eurasia Synthesis',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Demonstrate mastery of Tudor/Stuart England, Russia, and Feudal Japan.',
            bank: G5_SOC_BANKS.englandRussiaJapan,
          },
        ],
      },
    ],
  },

  // UNIT 8: THE GEOGRAPHY OF THE UNITED STATES (CKHG Grade 5 Unit 9)
  {
    id: 'g5-soc-u8',
    title: 'Unit 8: The Geography of the United States (CKHG)',
    standards: ['C3.D2.Geo.2.3-5', 'C3.D2.Geo.4.3-5'],
    lessons: [
      {
        id: 'g5-soc-u8-l1',
        unitId: 'g5-soc-u8',
        title: 'Lesson 1: New England, Mid-Atlantic, South & Midwest Regions',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 9, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, US Geography Reader',
        videoUrl: U_US_GEO,
        videoTitle: 'CKHG Grade 5: Eastern & Heartland US Regions',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Region', definition: 'A large geographic area sharing similar climate, landforms, resources, and history.' },
          { term: 'Fall Line & Harbors', definition: 'Where upland rivers drop onto coastal plains generating waterpower near port bays.' },
          { term: 'Mississippi River System', definition: 'North America’s central river highway fed by Missouri and Ohio tributaries.' },
        ],
        reading: `Traveling westward across the continental United States reveals dramatic shifts in climate, landforms, natural resources, and work! Geographers organize all fifty states cleanly into distinct geographic regions. Starting on rocky northeastern Atlantic coasts sits New England—dense with pine timber, cool glacial bays, natural fishing harbors, and swift upland rivers that powered early textile mills. Immediately south along the Mid-Atlantic rise bustling port hubs like New York Harbor, Philadelphia, and Chesapeake Bay near America’s capital!

Southward across broad sunny Atlantic and Gulf coastal plains lies the South—enjoying long humid growing seasons ideal for rice, cotton, citrus fruits, and pine forestry alongside thriving technology hubs. Cross the ancient wooded Appalachian Mountains westward and you descend into the fertile Heartland Midwest—ringed on the north by the Great Lakes and watered cleanly by Ohio, Missouri, and Mississippi river barges carrying golden corn, soybeans, and dairy across the world.`,
        principles: [
          {
            id: 'p-g5-soc-usg-1',
            title: 'Eastern & Midwestern US Regions',
            standard: 'C3.D2.Geo.4.3-5',
            summary: 'Contrast climates, waterways, and economies of New England, Mid-Atlantic, South, and Midwest.',
            bank: G5_SOC_BANKS.usGeography,
          },
        ],
      },
      {
        id: 'g5-soc-u8-l2',
        unitId: 'g5-soc-u8',
        title: 'Lesson 2: Great Plains, Rocky Mountains, Southwest & Pacific',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 9, Chapters 5–8',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 5–8, US Geography Reader',
        videoUrl: U_US_GEO,
        videoTitle: 'CKHG Grade 5: Western US Regions, Plains & Alaska/Hawaii',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Great Plains', definition: 'Broad central grass prairies east of the Rockies producing immense grain and cattle harvests.' },
          { term: 'Continental Divide', definition: 'High Rocky Mountain crest line separating rivers draining west toward the Pacific from rivers flowing east.' },
          { term: 'Rain Shadow', definition: 'Dry desert land downwind of high coastal mountain ranges that strip moisture from ocean air.' },
        ],
        reading: `Continuing west across the 100th meridian, lush green tallgrass gradually opens into the dry windy Great Plains—"America’s Breadbasket" supporting wheat ranches and cattle grazing beneath huge skies! Rising abruptly along the western horizon soar the jagged Rocky Mountains, holding North America’s Continental Divide where melted snows split either westward toward the Pacific or eastward toward the Gulf of Mexico!

Southward through canyons carved deeply by the Colorado River—most famously the Grand Canyon—spreads the sun-drenched Southwest across Texas, New Mexico, and Arizona, rich in desert cacti, solar energy, oil, and Spanish-Indigenous heritage. Beyond dry Great Basin deserts and Sierra Nevada rain shadows unfold coastal valleys of the Pacific region (California, Oregon, Washington), redwood forests, plus sweeping Arctic tundra in Alaska and volcanic Pacific islands of Hawaii!`,
        principles: [
          {
            id: 'p-g5-soc-usg-2',
            title: 'Western US Regions & Continental Divide',
            standard: 'C3.D2.Geo.2.3-5',
            summary: 'Locate Great Plains, Rocky Mountains, Southwest, and Pacific states including Alaska and Hawaii.',
            bank: G5_SOC_BANKS.usGeography,
          },
        ],
      },
    ],
  },

  // UNIT 9: WESTWARD EXPANSION BEFORE THE CIVIL WAR (CKHG Grade 5 Unit 10)
  {
    id: 'g5-soc-u9',
    title: 'Unit 9: Westward Expansion Before the Civil War (CKHG)',
    standards: ['C3.D2.His.4.3-5', 'C3.D2.His.14.3-5'],
    lessons: [
      {
        id: 'g5-soc-u9-l1',
        unitId: 'g5-soc-u9',
        title: 'Lesson 1: Wilderness Road, Lewis & Clark, Canals & Steamboats',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 10, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, Westward Expansion Reader',
        videoUrl: U_WEST_PRE,
        videoTitle: 'CKHG Grade 5: Early Trails, Lewis & Clark & Canals',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Wilderness Road', definition: 'Frontier path blazed in 1775 by Daniel Boone through the Cumberland Gap into Kentucky.' },
          { term: 'Corps of Discovery', definition: '1804–1806 Lewis and Clark expedition mapping the Louisiana Purchase with guide Sacagawea.' },
          { term: 'Erie Canal', definition: 'Landmark 1825 New York waterway connecting Hudson River shipping cheaply with the Great Lakes.' },
        ],
        reading: `As early Americans gazed westward across towering green ridges of the Appalachian Mountains, adventurous frontiersman Daniel Boone chopped a narrow trail—the Wilderness Road—straight through the narrow Cumberland Gap in 1775, guiding thousands of pioneer families into fertile Kentucky meadows. Then in 1803, President Thomas Jefferson doubled US borders overnight with the Louisiana Purchase and dispatched Meriwether Lewis and William Clark’s Corps of Discovery up the winding Missouri River to map western passes to the Pacific Ocean—relying closely on young Shoshone translator and peacemaker Sacagawea!

Traveling west accelerated dramatically during the 1810s–1830s thanks to revolutionary transportation inventions: Robert Fulton’s paddlewheel steamboats chugged steadily upstream against strong Mississippi currents, while New York’s bold 363-mile Erie Canal joined Atlantic ports straight to Lake Erie and Midwest farms!`,
        principles: [
          {
            id: 'p-g5-soc-wp-1',
            title: 'Early Trails, Sacagawea & Transport Revolution',
            standard: 'C3.D2.His.14.3-5',
            summary: 'Explain the roles of Daniel Boone, Lewis & Clark, Sacagawea, steamboats, and the Erie Canal in westward growth.',
            bank: G5_SOC_BANKS.westwardPreCivil,
          },
        ],
      },
      {
        id: 'g5-soc-u9-l2',
        unitId: 'g5-soc-u9',
        title: 'Lesson 2: Manifest Destiny, Oregon Trail, Texas & Gold Rush',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 10, Chapters 5–8',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 5–8, Westward Expansion Reader',
        videoUrl: U_WEST_PRE,
        videoTitle: 'CKHG Grade 5: Oregon Trail, Manifest Destiny & 1849 Gold Rush',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Manifest Destiny', definition: '1840s belief that the United States was destined to span all the way to the Pacific coast.' },
          { term: 'Oregon Trail', definition: 'Grueling 2,000-mile covered-wagon route from Independence, Missouri across plains and Rockies.' },
          { term: 'Trail of Tears', definition: 'Tragic forced 1838 removal of Cherokee and southeastern Native nations to Indian Territory.' },
        ],
        reading: `During the 1840s, newspaper writers coined the slogan Manifest Destiny—arguing the United States was meant to spread from Atlantic to Pacific shores. Yet westward expansion carried starkly contrasting stories. For pioneers packing canvas-topped Conestoga prairie schooners along the rugged 2,000-mile Oregon Trail or panning sparkling gold flakes near Sutter’s Mill during California’s dizzying 1849 Gold Rush ("Forty-Niners"), western lands promised fresh starts and farmland—while Texas independence and the Mexican-American War added vast territories across the Southwest.

For Indigenous nations who had cultivated those homelands for millennia, however, expansion brought broken treaties and loss—most heart-wrenchingly under the 1830 Indian Removal Act, forcing peaceful Cherokee, Chickasaw, Choctaw, Creek, and Seminole families westward on foot in freezing winter along the tragic Trail of Tears.`,
        principles: [
          {
            id: 'p-g5-soc-wp-2',
            title: 'Manifest Destiny, Trail of Tears & Gold Rush',
            standard: 'C3.D2.His.4.3-5',
            summary: 'Evaluate Oregon Trail migration, Indian Removal/Trail of Tears, and the 1849 California Gold Rush.',
            bank: G5_SOC_BANKS.westwardPreCivil,
          },
        ],
      },
      {
        id: 'g5-soc-u9-test',
        unitId: 'g5-soc-u9',
        title: 'Unit 9 Exam: US Geography & Antebellum Expansion',
        kind: 'unit_test',
        estimatedMinutes: 16,
        readerRef: 'Units 8–9 Reader Assessment',
        videoUrl: U_WEST_PRE,
        videoTitle: 'CKHG Exam: US Geography & Westward Expansion',
        attribution: CKHG_G5_ATTR,
        questionCount: 8,
        reading: `Assessment covering US geographic regions, the Continental Divide, Wilderness Road, Sacagawea and the Corps of Discovery, Erie Canal, Manifest Destiny, Trail of Tears, and the 1849 Gold Rush.`,
        principles: [
          {
            id: 'p-g5-soc-u9-t1',
            title: 'US Regions Synthesis',
            standard: 'C3.D2.Geo.2.3-5',
            summary: 'Synthesize US physical geography and economic regions.',
            bank: G5_SOC_BANKS.usGeography,
          },
          {
            id: 'p-g5-soc-u9-t2',
            title: 'Westward Expansion Synthesis',
            standard: 'C3.D2.His.4.3-5',
            summary: 'Synthesize trails, removals, and gold migration.',
            bank: G5_SOC_BANKS.westwardPreCivil,
          },
        ],
      },
    ],
  },

  // UNIT 10: THE CIVIL WAR (CKHG Grade 5 Unit 11)
  {
    id: 'g5-soc-u10',
    title: 'Unit 10: The Civil War (CKHG)',
    standards: ['C3.D2.His.4.3-5', 'C3.D2.Civ.3.3-5'],
    lessons: [
      {
        id: 'g5-soc-u10-l1',
        unitId: 'g5-soc-u10',
        title: 'Lesson 1: Sectional Divide, Slavery, Secession & Fort Sumter',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 11, Chapters 1–4',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–4, Civil War Reader',
        videoUrl: U_CIVIL_WAR,
        videoTitle: 'CKHG Grade 5: North vs. South, Abolition & Secession',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Underground Railroad', definition: 'Secret network of abolitionist safe houses guiding enslaved families northward to freedom.' },
          { term: 'Secession', definition: 'Formal withdrawal of eleven Southern states forming the Confederacy in 1860–1861.' },
          { term: 'Union vs. Confederacy', definition: 'United States government led by Abraham Lincoln versus seceded Southern states led by Jefferson Davis.' },
        ],
        reading: `As new western territories applied for statehood, one fiery question split America cleanly down the middle: would slavery be barred from free-soil territories or expand across the continent? While Northern industrial states built factories, railroads, and free farms—and abolitionists like Frederick Douglass, Harriet Tubman, and writer Harriet Beecher Stowe campaigned passionately to abolish slavery—Southern plantation economies depended heavily on forced enslaved labor harvesting cotton.

Failed compromises from 1820 to 1854 collapsed into violence across "Bleeding Kansas." When Republican candidate Abraham Lincoln won the 1860 presidential election pledging to stop slavery’s expansion into western territories, eleven Southern states voted for secession—forming the Confederate States of America under President Jefferson Davis! In April 1861, Confederate cannon fire against federal Fort Sumter in South Carolina ignited the American Civil War.`,
        principles: [
          {
            id: 'p-g5-soc-cw-1',
            title: 'Sectionalism, Abolition & Outbreak of War',
            standard: 'C3.D2.His.4.3-5',
            summary: 'Explain regional slavery disputes, the Underground Railroad, Lincoln’s election, secession, and Fort Sumter.',
            bank: G5_SOC_BANKS.civilWar,
          },
        ],
      },
      {
        id: 'g5-soc-u10-l2',
        unitId: 'g5-soc-u10',
        title: 'Lesson 2: Emancipation, Gettysburg, Appomattox & 13th Amendment',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 11, Chapters 5–9',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 5–9, Civil War Reader',
        videoUrl: U_CIVIL_WAR,
        videoTitle: 'CKHG Grade 5: Emancipation, Turning Points & Reunion',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Emancipation Proclamation', definition: 'Lincoln’s 1863 decree freeing enslaved people in rebelling Confederate states and enlisting Black troops.' },
          { term: 'Gettysburg & Vicksburg', definition: 'Twin July 1863 Union victories turning Civil War momentum decisively toward the Union.' },
          { term: 'Thirteenth Amendment', definition: '1865 Constitutional amendment permanently abolishing slavery across all US states.' },
        ],
        reading: `After early Confederate victories by skilled generals Robert E. Lee and Stonewall Jackson shocked Northern leaders, President Abraham Lincoln seized the strategic turning point following Antietam by issuing the historic 1863 Emancipation Proclamation—declaring enslaved persons inside Confederate states "forever free" and welcoming nearly 200,000 courageous Black soldiers and sailors into Union uniform!

In July 1863 came twin decisive triumphs: Union troops halted Lee’s final northern invasion across three brutal days at Gettysburg, Pennsylvania, while General Ulysses S. Grant captured Mississippi fortress Vicksburg on the exact same weekend! Months later in his crisp Gettysburg Address, Lincoln honored fallen soldiers by calling on the nation to deliver "a new birth of freedom." In April 1865, Lee surrendered gracefully to Grant at Appomattox Court House—followed swiftly by ratification of the Thirteenth Amendment ending slavery forever nationwide.`,
        principles: [
          {
            id: 'p-g5-soc-cw-2',
            title: 'Emancipation, Turning Points & Abolition Victory',
            standard: 'C3.D2.Civ.3.3-5',
            summary: 'Explain the significance of the Emancipation Proclamation, Gettysburg/Vicksburg, Appomattox, and the 13th Amendment.',
            bank: G5_SOC_BANKS.civilWar,
          },
        ],
      },
    ],
  },

  // UNIT 11: NATIVE AMERICANS & WESTWARD EXPANSION AFTER THE CIVIL WAR (CKHG Grade 5 Units 12–13)
  {
    id: 'g5-soc-u11',
    title: 'Unit 11: Native Americans & Post-War Westward Expansion (CKHG)',
    standards: ['C3.D2.His.2.3-5', 'C3.D2.Geo.5.3-5'],
    lessons: [
      {
        id: 'g5-soc-u11-l1',
        unitId: 'g5-soc-u11',
        title: 'Lesson 1: Native Cultures of the Plains, Basin & Pacific Northwest',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Unit 13, Chapters 1–3',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 1–3, Native Americans Cultures Reader',
        videoUrl: U_NATIVE_POST,
        videoTitle: 'CKHG Grade 5: Diverse Native Homelands & Traditions',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Cultural Adaptation', definition: 'How each Native nation developed homes, foods, and crafts matched cleanly to local nature.' },
          { term: 'Potlatch & Totem Poles', definition: 'Generous Northwest Coast gift-giving feasts and carved cedar family crest poles.' },
          { term: 'Tipi', definition: 'Portable cone-shaped bison-hide Plains dwelling ideal for moving smoothly with seasonal herds.' },
        ],
        reading: `Across the broad American West lived hundreds of distinct Indigenous nations speaking dozens of unique languages, each adapting ingeniously to its local landscape. Along fertile misty cedar coasts of the Pacific Northwest, Tlingit, Haida, and Chinook artisans felled towering redwoods and cedars without steel saws to raise roomy plank houses, paddle ocean-going dugout canoes, catch shimmering salmon runs, carve monumental crest totem poles, and host joyful gift-sharing potlatch celebrations!

Meanwhile across windy grasslands of the Great Plains, Lakota, Cheyenne, and Comanche nations built thriving equestrian societies centered cleanly around vast thunderous buffalo herds. Respecting nature’s gifts deeply, Plains families utilized every piece of the bison: dried meat (pemmican), warm weatherproof buffalo robes, sinew bowstrings, bone needles, and painted hide covers spanning portable conical tipis packed neatly on travois sleds whenever seasons shifted.`,
        principles: [
          {
            id: 'p-g5-soc-nw-1',
            title: 'Indigenous Diversity & Environmental Adaptation',
            standard: 'C3.D2.Geo.5.3-5',
            summary: 'Compare daily life, dwellings, and stewardship across Plains, Great Basin, and Pacific Northwest Native nations.',
            bank: G5_SOC_BANKS.nativeWestwardPost,
          },
        ],
      },
      {
        id: 'g5-soc-u11-l2',
        unitId: 'g5-soc-u11',
        title: 'Lesson 2: Transcontinental Railroad, Homestead Act & Conflicts',
        kind: 'lesson',
        partOf: 'CKHG Grade 5 Units 12–13, Chapters 4–7',
        estimatedMinutes: 15,
        readerRef: 'Read Chapters 4–7, Westward After Civil War Reader',
        videoUrl: U_NATIVE_POST,
        videoTitle: 'CKHG Grade 5: Railroads, Homesteaders & Plains Conflicts',
        attribution: CKHG_G5_ATTR,
        keyVocabulary: [
          { term: 'Transcontinental Railroad', definition: '1869 coast-to-coast steel rail line joined at Promontory Summit, Utah, largely by Chinese and Irish workers.' },
          { term: 'Homestead Act', definition: '1862 US law granting 160 free western prairie acres to settlers farming the plot five years.' },
          { term: 'Reservation & Sovereignty', definition: 'Federal treaty tracts reserved for Native tribes, where nations protect modern tribal sovereignty today.' },
        ],
        reading: `After 1865, two transformative projects redrew the western map forever. First, under the 1862 Homestead Act, families received 160 free prairie acres if they staked claims and farmed sod-house plots for five years. Second, thousands of courageous Chinese laborers blasting granite tunnels through California’s Sierra Nevada met Irish immigrant crews laying track across Wyoming—driving the ceremonial Golden Spike joining the First Transcontinental Railroad at Promontory Summit, Utah in May 1869!

Rapid rails, cattle drives, and tragic near-extinction of millions of wild buffalo triggered heartbreaking conflicts as federal soldiers pressured nomadic Plains tribes onto restricted reservations. Leaders like Lakota Sitting Bull, Nez Perce Chief Joseph ("I will fight no more forever"), and Apache Geronimo defended homelands bravely, and today federally recognized Native nations actively protect sovereignty, revive heritage languages, and steward cultural lands cleanly into the twenty-first century.`,
        principles: [
          {
            id: 'p-g5-soc-nw-2',
            title: 'Railroads, Homesteading & Tribal Resilience',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Analyze how railroads, homesteading, bison loss, and broken treaties impacted Western Native nations.',
            bank: G5_SOC_BANKS.nativeWestwardPost,
          },
        ],
      },
      {
        id: 'g5-soc-u11-test',
        unitId: 'g5-soc-u11',
        title: 'Unit 11 Exam: Civil War & Post-War Westward Expansion',
        kind: 'unit_test',
        estimatedMinutes: 16,
        readerRef: 'Units 10–11 Reader Assessment',
        videoUrl: U_NATIVE_POST,
        videoTitle: 'CKHG Exam: Civil War & Native Westward History',
        attribution: CKHG_G5_ATTR,
        questionCount: 8,
        reading: `Final Grade 5 Social Studies assessment covering Civil War causes, Emancipation Proclamation, Gettysburg, Appomattox, 13th Amendment, Indigenous regional life, Transcontinental Railroad, Homestead Act, and Native resilience.`,
        principles: [
          {
            id: 'p-g5-soc-u11-t1',
            title: 'Civil War Mastery',
            standard: 'C3.D2.His.4.3-5',
            summary: 'Synthesize Civil War turning points and emancipation.',
            bank: G5_SOC_BANKS.civilWar,
          },
          {
            id: 'p-g5-soc-u11-t2',
            title: 'Native Nations & West Mastery',
            standard: 'C3.D2.His.2.3-5',
            summary: 'Synthesize Plains/Northwest cultures and post-1865 impacts.',
            bank: G5_SOC_BANKS.nativeWestwardPost,
          },
        ],
      },
    ],
  },

  // EXPLORE PROJECTS
  {
    id: 'g5-soc-u12',
    title: 'Unit 12: Explore World & US History Projects',
    kind: 'explore',
    standards: ['C3.D2.His.2.3-5', 'C3.D2.Geo.4.3-5'],
    lessons: [],
    exploreItems: [
      {
        id: 'g5-soc-exp-machu-picchu',
        title: 'Virtual Exploration: Inca Citadel of Machu Picchu',
        type: 'virtual_tour',
        description:
          'Explore panoramic photography of Inca agricultural terraces and precision stone masonry high in the Andes Mountains.',
        url: 'https://artsandculture.google.com/partner/machu-picchu',
        estimatedMinutes: 20,
        reflectionPrompt: 'How did Inca engineers fit granite blocks together without mortar?',
        requiresParentPin: false,
      },
      {
        id: 'g5-soc-exp-maya-math',
        title: 'Hands-On Lab: Maya Base-20 Numerals (Shell, Dot & Bar)',
        type: 'hands_on',
        description:
          'Practice writing numbers 0–19 and solving Maya arithmetic problems using shells (0), dots (1), and bars (5).',
        estimatedMinutes: 20,
        materials: ['Paper and pencil', 'Dry beans (dots) and toothpicks (bars)'],
        steps: [
          'Draw a shell for 0, dot for 1, horizontal bar for 5.',
          'Build your current age and birth month using Maya symbols.',
          'Add (2 bars + 3 dots) + (1 bar + 4 dots) and translate back to base-10.',
        ],
        reflectionPrompt: 'Why was inventing a symbol for zero so powerful for calendars and math?',
        requiresParentPin: false,
      },
    ],
  },

  // TEACHER RESOURCES
  {
    id: 'g5-soc-u13',
    title: 'Unit 13: Teacher Resources & Pacing',
    kind: 'teacher_resources',
    standards: ['C3.Framework', 'CKHG.5'],
    lessons: [],
    resources: [
      {
        id: 'g5-soc-res-pacing',
        title: 'Grade 5 CKHG Full-Year 36-Week Pacing Guide',
        kind: 'pacing_guide',
        description: 'Complete 36-week curriculum roadmap aligned to Core Knowledge History and Geography (CKHG) Grade 5.',
        body: `## Grade 5 History & Geography (CKHG) Pacing Guide (36 Weeks)

- **Weeks 1–2**: Unit 1 — World Lakes (Great Lakes, Lake Titicaca, Victoria, Caspian, Baikal)
- **Weeks 3–6**: Unit 2 — Maya, Aztec, and Inca Civilizations
- **Weeks 7–9**: Unit 3 — The Age of Exploration & Columbian Exchange
- **Weeks 10–13**: Unit 4 — The Renaissance (Florence, Humanism, Gutenberg Press)
- **Weeks 14–16**: Unit 5 — The Reformation & Counter-Reformation
- **Weeks 17–19**: Unit 6 — England in the Golden Age (Elizabeth I, Armada, English Bill of Rights)
- **Weeks 20–22**: Unit 7 — Early Russia & Feudal Japan
- **Weeks 23–25**: Unit 8 — Geography of the United States
- **Weeks 26–29**: Unit 9 — Westward Expansion Before the Civil War
- **Weeks 30–33**: Unit 10 — The Civil War (Secession, Emancipation, Gettysburg, Appomattox)
- **Weeks 34–36**: Unit 11 — Native Americans & Westward Expansion After the Civil War`,
      },
    ],
  },
]
