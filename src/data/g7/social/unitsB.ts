import { Unit } from '../../../types'
import { G7_SOC_BANKS } from './banks'
import { CKHG_G7_ATTR } from './unitsA'

const U_US_VOL1_PRODUCT =
  'https://www.coreknowledge.org/product/a-history-of-the-united-states-volume-1-precolonial-to-the-1800s-ckhg-student-reader/'
const U_US_VOL1_PDF =
  'https://www.coreknowledge.org/wp-content/uploads/2021/04/CKHG-G7_The-US-History-Volume-1-SR.pdf'

export const G7_SOCIAL_UNITS_B: Unit[] = [
  // UNIT 5: THE EARLY REPUBLIC, EXPANSION & WAR OF 1812
  {
    id: 'g7-soc-u5',
    title: 'Unit 5: Early Republic, Louisiana Purchase & War of 1812 (CKHG)',
    standards: ['C3.D2.His.1.6-8', 'C3.D2.Geo.7.6-8'],
    lessons: [
      {
        id: 'g7-soc-u5-l1',
        unitId: 'g7-soc-u5',
        title: 'Lesson 1: Louisiana Purchase, Lewis & Clark & War of 1812',
        kind: 'lesson',
        partOf: 'CKHG US History Vol. 1, Chapter 7',
        estimatedMinutes: 15,
        readerRef: 'Read Early Republic & Exploration Chapters, US History Vol. 1 Reader',
        videoUrl: U_US_VOL1_PRODUCT,
        videoTitle: 'CKHG Grade 7: Early Republic, Sacagawea & 1812',
        attribution: CKHG_G7_ATTR,
        keyVocabulary: [
          { term: 'Louisiana Purchase', definition: '1803 treaty buying vast territory from France, doubling United States size.' },
          { term: 'Impressment', definition: 'British naval practice of seizing sailors from American ships onto warships.' },
          { term: 'Monroe Doctrine', definition: '1823 foreign policy warning European empires against new colonies in the Americas.' },
        ],
        reading: `As the young republic tested constitutional leadership under George Washington, John Adams, and Thomas Jefferson, size and diplomacy transformed rapidly. In 1803, Jefferson seized a historic opportunity, purchasing the sprawling Louisiana Territory from France—doubling national land overnight—before dispatching Meriwether Lewis, William Clark, and invaluable Shoshone interpreter Sacagawea to chart rivers to the Pacific.

Meanwhile, British impressment of American sailors sparked the War of 1812, remembered for the Battle of New Orleans and defense of Fort McHenry before President James Monroe issued the Monroe Doctrine asserting hemispheric independence.`,
        principles: [
          {
            id: 'p-g7-soc-rep-1',
            title: 'Louisiana Purchase, 1812 & Monroe Doctrine',
            standard: 'C3.D2.His.1.6-8',
            summary: 'Analyze western territorial growth, Sacagawea’s leadership, War of 1812 causes, and early diplomacy.',
            bank: G7_SOC_BANKS.earlyRepublic,
          },
        ],
      },
      {
        id: 'g7-soc-u5-test',
        unitId: 'g7-soc-u5',
        title: 'Unit 5 Checkpoint: Early Republic',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review Early Republic Chapters',
        videoUrl: U_US_VOL1_PDF,
        videoTitle: 'CKHG Grade 7 Assessment: Early Republic',
        attribution: CKHG_G7_ATTR,
        reading: 'Unit 5 checkpoint covering Louisiana Purchase, Sacagawea, War of 1812, and Monroe Doctrine.',
        principles: [
          {
            id: 'p-g7-soc-u5-t',
            title: 'Early Republic Mastery',
            standard: 'C3.D2.Geo.7.6-8',
            summary: 'Synthesize early US expansion, conflict, and foreign policy foundations.',
            bank: G7_SOC_BANKS.earlyRepublic,
          },
        ],
      },
    ],
  },

  // UNIT 6: WESTWARD EXPANSION, INDUSTRIAL GROWTH & REFORM MOVEMENTS
  {
    id: 'g7-soc-u6',
    title: 'Unit 6: Westward Expansion, Industry & Reform Movements (CKHG)',
    standards: ['C3.D2.His.3.6-8', 'C3.D2.Civ.14.6-8'],
    lessons: [
      {
        id: 'g7-soc-u6-l1',
        unitId: 'g7-soc-u6',
        title: 'Lesson 1: Erie Canal, Western Trails & Trail of Tears',
        kind: 'lesson',
        partOf: 'CKHG US History Vol. 1, Chapter 8',
        estimatedMinutes: 15,
        readerRef: 'Read Westward Expansion Chapters, US History Vol. 1 Reader',
        videoUrl: U_US_VOL1_PRODUCT,
        videoTitle: 'CKHG Grade 7: Transportation, Migration & Displacement',
        attribution: CKHG_G7_ATTR,
        keyVocabulary: [
          { term: 'Erie Canal', definition: '1825 artificial waterway linking the Great Lakes with New York Harbor trade.' },
          { term: 'Trail of Tears', definition: 'Tragic forced winter march displacing Cherokee and Southeastern nations westward.' },
          { term: 'Seneca Falls', definition: '1848 New York convention launching the organized US women’s rights movement.' },
        ],
        reading: `Steamboats, railroads, and the 1825 Erie Canal knitted eastern ports tightly to Midwestern farms, launching booming frontier towns and overland Oregon Trail caravans. Yet national expansion brought devastating injustice: following the 1830 Indian Removal Act, federal soldiers forced thousands of Cherokee and neighboring Southeastern citizens along the brutal Trail of Tears.

At the same time, courageous reformers demanded America live up to its founding promise. Abolitionists like Frederick Douglass and Harriet Tubman battled slavery relentlessly, while Elizabeth Cady Stanton and Lucretia Mott convened the 1848 Seneca Falls Convention for women’s equal citizenship and suffrage.`,
        principles: [
          {
            id: 'p-g7-soc-exp-1',
            title: 'Expansion, Displacement & Civic Reform',
            standard: 'C3.D2.Civ.14.6-8',
            summary: 'Connect canal/rail growth, Native American displacement, abolitionism, and women’s rights organizing.',
            bank: G7_SOC_BANKS.expansionReform,
          },
        ],
      },
      {
        id: 'g7-soc-u6-test',
        unitId: 'g7-soc-u6',
        title: 'Unit 6 Checkpoint: Expansion & Reform',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review Westward Expansion & Reform Chapters',
        videoUrl: U_US_VOL1_PDF,
        videoTitle: 'CKHG Grade 7 Assessment: Expansion & Reform',
        attribution: CKHG_G7_ATTR,
        reading: 'Unit 6 checkpoint checking the Erie Canal, Trail of Tears, Frederick Douglass, and Seneca Falls.',
        principles: [
          {
            id: 'p-g7-soc-u6-t',
            title: 'Expansion & Reform Mastery',
            standard: 'C3.D2.His.3.6-8',
            summary: 'Evaluate paired growth, tragedy, and reform movements in 1800s America.',
            bank: G7_SOC_BANKS.expansionReform,
          },
        ],
      },
    ],
  },

  // UNIT 7: SECTIONALISM, CIVIL WAR & RECONSTRUCTION
  {
    id: 'g7-soc-u7',
    title: 'Unit 7: Sectionalism, Civil War & Reconstruction (CKHG)',
    standards: ['C3.D2.His.14.6-8', 'C3.D2.Civ.10.6-8'],
    lessons: [
      {
        id: 'g7-soc-u7-l1',
        unitId: 'g7-soc-u7',
        title: 'Lesson 1: Crisis of Slavery, Gettysburg & Emancipation',
        kind: 'lesson',
        partOf: 'CKHG US History Vol. 1, Chapters 9–10',
        estimatedMinutes: 15,
        readerRef: 'Read Civil War Chapters, US History Vol. 1 Reader',
        videoUrl: U_US_VOL1_PRODUCT,
        videoTitle: 'CKHG Grade 7: Sectionalism, Lincoln & Civil War Turning Points',
        attribution: CKHG_G7_ATTR,
        keyVocabulary: [
          { term: 'Emancipation Proclamation', definition: '1863 executive order declaring enslaved people in Confederate states forever free.' },
          { term: 'Gettysburg', definition: 'Three-day 1863 Pennsylvania battle halting Lee’s northern army advance.' },
          { term: 'Reconstruction', definition: 'Post-1865 effort to rebuild the South and secure equal civil rights.' },
        ],
        reading: `As disputes over slavery’s spread shattered fragile compromises, eleven Southern states seceded following Abraham Lincoln’s 1860 election. Across four devastating years of Civil War, citizens fought bravely from Antietam to Gettysburg and Vicksburg, where July 1863 twin Union triumphs reversed Confederate momentum.

With the 1863 Emancipation Proclamation and Gettysburg Address, Lincoln redefined the struggle toward a "new birth of freedom," culminating in Appomattox (1865) and the Thirteenth, Fourteenth, and Fifteenth Reconstruction Amendments abolishing slavery, establishing birthright citizenship, and outlawing race-based voting restrictions.`,
        principles: [
          {
            id: 'p-g7-soc-cw-1',
            title: 'Civil War Turning Points & Reconstruction Amendments',
            standard: 'C3.D2.His.14.6-8',
            summary: 'Trace secession causes, Emancipation Proclamation, Gettysburg/Vicksburg, and Reconstruction amendments.',
            bank: G7_SOC_BANKS.civilWarReconstruction,
          },
        ],
      },
      {
        id: 'g7-soc-u7-test',
        unitId: 'g7-soc-u7',
        title: 'Unit 7 Checkpoint: Civil War & Reconstruction',
        kind: 'unit_test',
        estimatedMinutes: 15,
        readerRef: 'Review Civil War & Reconstruction Chapters',
        videoUrl: U_US_VOL1_PDF,
        videoTitle: 'CKHG Grade 7 Assessment: Civil War & Reconstruction',
        attribution: CKHG_G7_ATTR,
        reading: 'Unit 7 checkpoint testing Civil War causes, Emancipation Proclamation, Gettysburg, Vicksburg, and Amendments 13–15.',
        principles: [
          {
            id: 'p-g7-soc-u7-t',
            title: 'Civil War & Reconstruction Mastery',
            standard: 'C3.D2.Civ.10.6-8',
            summary: 'Synthesize Civil War turning points and Reconstruction constitutional legacy.',
            bank: G7_SOC_BANKS.civilWarReconstruction,
          },
        ],
      },
    ],
  },

  // UNIT 8: EXPLORE U.S. HISTORY & PRIMARY SOURCES
  {
    id: 'g7-soc-u8',
    title: 'Unit 8: Explore — U.S. History Primary Sources & Battlefields',
    kind: 'explore',
    standards: ['OH.7.SS.Explore'],
    lessons: [],
    exploreItems: [
      {
        id: 'g7-soc-exp-1',
        title: 'National Archives: Charters of Freedom',
        type: 'reading',
        description:
          'Examine high-resolution scans and transcripts of the Declaration of Independence, U.S. Constitution, and Bill of Rights.',
        url: 'https://museum.archives.gov/',
        estimatedMinutes: 20,
        requiresParentPin: false,
        reflectionPrompt: 'Which specific right in the Bill of Rights feels most vital to your daily life today, and why?',
      },
      {
        id: 'g7-soc-exp-2',
        title: 'American Battlefield Trust: Revolutionary & Civil War Maps',
        type: 'simulation',
        description:
          'Explore animated battle maps and historic preservation stories from Saratoga, Yorktown, Gettysburg, and Vicksburg.',
        url: 'https://www.battlefields.org',
        estimatedMinutes: 20,
        requiresParentPin: false,
        reflectionPrompt: 'How did high ground or river control influence the outcome at Gettysburg or Vicksburg?',
      },
      {
        id: 'g7-soc-exp-3',
        title: 'Library of Congress: Digital Historical Collections',
        type: 'reading',
        description:
          'Inspect authentic letters, abolitionist broadsides, maps, and 1800s photographs preserved by the Library of Congress.',
        url: 'https://www.loc.gov',
        estimatedMinutes: 20,
        requiresParentPin: false,
      },
      {
        id: 'g7-soc-exp-4',
        title: 'PBS LearningMedia: The Columbian Exchange Mapping Tool',
        type: 'project',
        description:
          'Trace how crops, livestock, technology, and microbes reshaped diets and societies across hemispheres after 1492.',
        url: 'https://www.pbslearningmedia.org/resource/midlit11.soc.splcolumb/the-columbian-exchange/',
        estimatedMinutes: 20,
        requiresParentPin: false,
      },
    ],
  },

  // UNIT 9: TEACHER RESOURCES
  {
    id: 'g7-soc-u9',
    title: 'Unit 9: Teacher Resources & Standards Alignment (CKHG Grade 7)',
    kind: 'teacher_resources',
    standards: ['C3.D2.Teacher'],
    lessons: [],
    resources: [
      {
        id: 'g7-soc-res-pacing',
        title: 'CKHG Grade 7 U.S. History Vol. 1 36-Week Pacing Guide',
        kind: 'pacing_guide',
        description:
          'Full-year sequence covering Core Knowledge Grade 7 A History of the United States, Vol. 1 (Precolonial to 1800s).',
        body: `## CKHG Grade 7 Pacing Guide (36 Weeks)

- **Weeks 1–5**: Unit 1 — Indigenous Peoples of North America & European Exploration
- **Weeks 6–10**: Unit 2 — The Thirteen Colonies & Colonial Life
- **Weeks 11–16**: Unit 3 — Road to Independence & the American Revolution
- **Weeks 17–21**: Unit 4 — U.S. Constitution, Compromises & Bill of Rights
- **Weeks 22–26**: Unit 5 — Early Republic, Louisiana Purchase & War of 1812
- **Weeks 27–31**: Unit 6 — Westward Expansion, Erie Canal, Trail of Tears & Reform Movements
- **Weeks 32–36**: Unit 7 — Sectionalism, Civil War & Reconstruction (Amendments 13–15)`,
      },
      {
        id: 'g7-soc-res-dbq',
        title: 'Document-Based Question (DBQ) Primary Source Rubric',
        kind: 'assessment_rubric',
        description:
          'Scoring rubric evaluating student close reading of founding charters, speeches, and 1800s primary sources.',
        body: `## Middle School Primary Source Rubric

1. **Historical Context (25%)**: Identifies time period, author role, and historical debate around the source.
2. **Textual Evidence (25%)**: Quotes directly from primary charters, letters, or speeches to support claims.
3. **Perspective Analysis (25%)**: Weighs author perspective, audience, and regional or civic bias.
4. **Historical Synthesis (25%)**: Connects evidence cleanly to broader constitutional and national turning points.`,
      },
    ],
  },
]
