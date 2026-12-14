import { Unit } from '../../../types'
import { G5_SCIENCE_BANKS } from './banks'

const CK12_G5_ATTR =
  'Adapted from CK-12 Fifth Grade Science FlexBook 2.0 (CC BY-NC), CK-12 Foundation. Official digital lessons and interactives at flexbooks.ck12.org.'

const CK12_G5_ROOT = 'https://flexbooks.ck12.org/cbook/ck-12-fifth-grade-science/'
const CK12_G5_S1_1 = 'https://flexbooks.ck12.org/cbook/ck-12-fifth-grade-science/section/1.1/'
const CK12_G5_MASS_VOL =
  'https://flexbooks.ck12.org/cbook/ck-12-fifth-grade-science/section/1.3/primary/lesson/matter-mass-and-volume-scigr5/'
const CK12_G5_S1_11 = 'https://flexbooks.ck12.org/cbook/ck-12-fifth-grade-science/section/1.11/'
const CK12_G5_WATER =
  'https://flexbooks.ck12.org/cbook/ck-12-fifth-grade-science/section/2.1/primary/lesson/water-on-earth-scigr5/'
const CK12_G5_S2_4 = 'https://flexbooks.ck12.org/cbook/ck-12-fifth-grade-science/section/2.4/'
const CK12_G5_GRAVITY =
  'https://flexbooks.ck12.org/cbook/ck-12-fifth-grade-science/section/2.10/primary/lesson/gravity-%3A%3Aof%3A%3A-forces-%3A%3Aof%3A%3A-ck-12-physical-science-for-middle-school-scigr5/'
const CK12_G5_S2_11 = 'https://flexbooks.ck12.org/cbook/ck-12-fifth-grade-science/section/2.11/'
const CK12_G5_ECO =
  'https://flexbooks.ck12.org/cbook/ck-12-fifth-grade-science/section/3.2/primary/lesson/the-flow-of-energy-in-an-ecosystem-scigr5/'

export const G5_SCIENCE_UNITS: Unit[] = [
  // =========================================================================
  // UNIT 1: PHYSICAL SCIENCE — MATTER, ATOMS, MIXTURES & CHANGES (CK-12 FlexBook Unit 1)
  // =========================================================================
  {
    id: 'g5-sci-u1',
    title: 'Unit 1: Physical Science — Matter, Elements & Mixtures',
    standards: ['5-PS1-1', '5-PS1-2', '5-PS1-3', '5-PS1-4'],
    lessons: [
      {
        id: 'g5-sci-u1-l1',
        unitId: 'g5-sci-u1',
        title: 'Lesson 1: Particles, Atoms & States of Matter',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 1.1–1.2',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 1.1: Atoms & Particles',
        videoUrl: CK12_G5_S1_1,
        videoTitle: 'CK-12: Matter, Atoms & Microscopic Particles',
        attribution: CK12_G5_ATTR,
        keyVocabulary: [
          { term: 'Matter', definition: 'Anything that has mass and takes up space, built out of tiny unseen particles.' },
          { term: 'Atom', definition: 'The smallest basic building block of an element that retains its identity.' },
          { term: 'State of Matter', definition: 'The physical form matter takes—solid, liquid, or gas—based on particle motion and spacing.' },
        ],
        reading: `Look closely at a drop of ocean water, a shiny copper penny, and an inflated birthday balloon. Even though all three feel completely different in your hand, they share one foundational truth: every piece of matter in the universe is built from microscopic particles far too tiny to see with your eyes or even a standard classroom microscope.

Inside an invisible speck of air or a single grain of salt sit billions of tiny building blocks called atoms. Different substances have different types of atoms—carbon atoms in pencil lead, helium atoms inside floating party balloons, and iron atoms in sturdy bridges. Often, atoms link together cleanly into small bonded groups called molecules, such as two hydrogen atoms bonded to one oxygen atom to form water (H2O).

The way these particles move and pack together determines a sample’s state of matter. In a solid like an ice cube, particles lock closely in tidy rows and only vibrate in place, giving a solid its firm shape and fixed volume. In a liquid like poured milk, particles remain packed close together yet slide freely past each other, letting the liquid flow to fit any cup. In a gas like invisible room air or balloon helium, high-energy particles bounce quickly apart until they expand to fill the entire container completely! When you pump air into a flat basketball, rushing unseen gas particles slam outward against the rubber wall to make it bounce firmly.`,
        principles: [
          {
            id: 'p-g5-sci-particles',
            title: 'Particle Model of Matter & States',
            standard: '5-PS1-1',
            summary: 'Develop a model describing that matter is made of invisible particles moving at different speeds in solids, liquids, and gases.',
            bank: G5_SCIENCE_BANKS.matter,
          },
        ],
      },
      {
        id: 'g5-sci-u1-l2',
        unitId: 'g5-sci-u1',
        title: 'Lesson 2: Mass, Volume, Density & Characteristic Properties',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 1.3–1.6',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 1.3: Matter, Mass & Volume',
        videoUrl: CK12_G5_MASS_VOL,
        videoTitle: 'CK-12: Mass, Volume, Density & Properties',
        attribution: CK12_G5_ATTR,
        keyVocabulary: [
          { term: 'Mass', definition: 'The amount of matter packed inside an object, measured in grams or kilograms.' },
          { term: 'Volume', definition: 'How much three-dimensional space an object takes up, measured in milliliters or cubic centimeters.' },
          { term: 'Density', definition: 'How tightly mass is packed into a given volume (mass divided by volume).' },
        ],
        reading: `Suppose a classmate hands you two identical-looking shiny white cubes—one carved from lightweight styrofoam and the other carved from solid aluminum metal. Even before stepping up to a balance scale, you immediately feel the aluminum block pulling down far harder in your palm! Comparing objects carefully requires measuring their physical properties rather than guessing.

Mass measures the exact amount of matter inside an object, usually recorded in grams or kilograms on a digital scale. Unlike weight, which changes if you travel to the Moon where gravity is weaker, your mass stays identical everywhere in the solar system because the number of atoms inside you has not changed. Volume measures how much space an object occupies. We calculate box volume by multiplying length times width times height, or measure irregular stones by watching how high water rises in a graduated cylinder.

Combining mass and volume gives scientists a powerful fingerprint property called density. Even if you saw a tiny wooden block in half, its density stays identical—meaning wooden logs float in water while small iron nails sink right away! Other characteristic physical properties—such as electrical conductivity, magnetism, color, hardness, melting point, and solubility—help chemists identify mystery metals and powders reliably in the laboratory.`,
        principles: [
          {
            id: 'p-g5-sci-properties',
            title: 'Mass, Volume & Characteristic Properties',
            standard: '5-PS1-3',
            summary: 'Use measurements and characteristic observations (density, conductivity, magnetism, solubility) to identify materials.',
            bank: G5_SCIENCE_BANKS.matter,
          },
        ],
      },
      {
        id: 'g5-sci-u1-l3',
        unitId: 'g5-sci-u1',
        title: 'Lesson 3: Mixtures, Solutions & Separating Substances',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 1.7–1.10',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Unit 1: Mixtures & Dissolving',
        videoUrl: CK12_G5_MASS_VOL,
        videoTitle: 'CK-12: Physical Mixtures, Solutions & Solubility',
        attribution: CK12_G5_ATTR,
        keyVocabulary: [
          { term: 'Mixture', definition: 'Two or more substances combined physically without bonding chemically, keeping their own properties.' },
          { term: 'Solution', definition: 'A special liquid or gas mixture in which one substance dissolves evenly into another.' },
          { term: 'Solubility', definition: 'How readily a substance (like sugar or salt) dissolves in a liquid such as water.' },
        ],
        reading: `Toss pretzels, raisins, almonds, and sunflower seeds into a big wooden bowl and stir them with a spoon. Have you created a brand-new chemical molecule? No—you made a physical mixture! In any mixture, ingredients sit side-by-side while each substance keeps its own identity, taste, and physical properties, meaning you can separate them again with simple physical tools like screens, magnets, or tweezers.

Some mixtures blend so smoothly they seem to vanish completely. Stir a spoonful of white sugar into warm lemonade and watch carefully: within seconds, the solid crystals break apart into tiny invisible sugar molecules that spread evenly between water molecules, forming a crystal-clear solution! Even though you can no longer spot solid grains resting at the bottom, every sip tastes equally sweet, and if you leave the cup on a sunny sill until all water evaporates, solid sugar crystals remain sitting right at the bottom again.

Engineers separate mixtures every day using differences in physical properties. Recycling plants sweep powerful electromagnets over conveyor belts to pull steel cans away from plastic bottles and aluminum foil. Coffee makers use paper filters with tiny pores to trap coarse solid coffee grounds while letting liquid brewed coffee flow straight into the pot. Water treatment plants layer gravel, sand, and fine filters to remove mud particles cleanly from drinking water.`,
        principles: [
          {
            id: 'p-g5-sci-mixtures',
            title: 'Mixtures, Solutions & Physical Separation',
            standard: '5-PS1-2 / 5-PS1-3',
            summary: 'Explain how substances dissolve evenly in solutions without disappearing and separate mixtures using physical properties.',
            bank: G5_SCIENCE_BANKS.matter,
          },
        ],
      },
      {
        id: 'g5-sci-u1-l4',
        unitId: 'g5-sci-u1',
        title: 'Lesson 4: Physical vs. Chemical Changes & Conservation of Matter',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 1.11',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 1.11: Physical & Chemical Changes',
        videoUrl: CK12_G5_S1_11,
        videoTitle: 'CK-12: Chemical Reactions & Conservation of Mass',
        attribution: CK12_G5_ATTR,
        keyVocabulary: [
          { term: 'Physical Change', definition: 'A change in shape, size, or state of matter that creates no new kind of molecule.' },
          { term: 'Chemical Reaction', definition: 'A change where existing atoms rearrange and bond into brand-new substances with different properties.' },
          { term: 'Conservation of Matter', definition: 'The law that total weight and mass stay identical during heating, dissolving, or closed chemical reactions.' },
        ],
        reading: `Melt 100 grams of solid ice cubes inside a tightly sealed glass jar on a sunny window ledge. Will the liquid meltwater weigh more than 100 grams, less than 100 grams, or exactly 100 grams? Check the scale and you will read 100 grams every time! Melting ice, snapping a wooden ruler, folding origami paper, and dissolving table salt are all physical changes: molecules rearrange in space or state, yet not a single atom is gained or destroyed.

A chemical reaction goes much deeper—atoms break old chemical bonds and snap together into completely new substances! Mix white baking soda powder with sour liquid vinegar inside a sealed zip-top bag resting on a balance scale. Instantly, the mixture fizzes, bubbles up chilly carbon dioxide gas, and inflates the plastic bag like a pillow. Wait until the fizzing finishes and check the scale reading: if the bag stayed tightly sealed so gas could not escape into the room, total weight stays 100% unchanged! Scientists call this unbreakable rule the law of conservation of matter.

How can you tell a true chemical reaction took place rather than a simple physical change? Chemists look for four helpful clues: unexpected bubbles of new gas forming (not boiling), a permanent color shift (such as iron rusting reddish-brown), new solid precipitate clouds sinking in a clear liquid, or noticeable heat, light, or odor released as bonds rearrange.`,
        principles: [
          {
            id: 'p-g5-sci-reactions',
            title: 'Chemical Reactions & Conservation of Matter',
            standard: '5-PS1-2 / 5-PS1-4',
            summary: 'Distinguish physical changes from chemical reactions and prove total weight stays constant in closed systems.',
            bank: G5_SCIENCE_BANKS.reactions,
          },
        ],
      },
      {
        id: 'g5-sci-u1-test',
        unitId: 'g5-sci-u1',
        title: 'Unit 1 Exam: Physical Science — Matter & Reactions',
        kind: 'unit_test',
        estimatedMinutes: 18,
        readerRef: 'FlexBook Unit 1 Assessment',
        videoUrl: CK12_G5_ROOT,
        videoTitle: 'CK-12 Unit 1 Exam: Matter, Mixtures & Conservation',
        attribution: CK12_G5_ATTR,
        questionCount: 8,
        reading: `Unit 1 cumulative exam covering atomic particle models, states of matter, mass/volume/density, mixtures and solutions, physical vs. chemical changes, and conservation of matter.`,
        principles: [
          {
            id: 'p-g5-sci-u1-t1',
            title: 'Matter Structure & Properties',
            standard: '5-PS1-1 / 5-PS1-3',
            summary: 'Apply particle models and physical property tests.',
            bank: G5_SCIENCE_BANKS.matter,
          },
          {
            id: 'p-g5-sci-u1-t2',
            title: 'Conservation & Chemical Changes',
            standard: '5-PS1-2 / 5-PS1-4',
            summary: 'Evaluate chemical reaction clues and conservation of weight.',
            bank: G5_SCIENCE_BANKS.reactions,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 2: EARTH SCIENCE — EARTH'S SYSTEMS, WATER & MAGNETISM (CK-12 FlexBook Unit 2 Part A)
  // =========================================================================
  {
    id: 'g5-sci-u2',
    title: "Unit 2: Earth Science — Water, Spheres & Earth's Magnetism",
    standards: ['5-ESS2-1', '5-ESS2-2', '5-ESS3-1'],
    lessons: [
      {
        id: 'g5-sci-u2-l1',
        unitId: 'g5-sci-u2',
        title: "Lesson 1: Earth's Four Interacting Spheres",
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 2.1',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 2.1: Earth Systems & Spheres',
        videoUrl: CK12_G5_WATER,
        videoTitle: "CK-12: Geosphere, Hydrosphere, Atmosphere & Biosphere",
        attribution: CK12_G5_ATTR,
        keyVocabulary: [
          { term: 'Geosphere', definition: 'All solid rock, soil, sand, molten magma, and metal layers making up Earth’s body.' },
          { term: 'Hydrosphere', definition: 'All liquid water, snow, ice caps, underground aquifers, and clouds across Earth.' },
          { term: 'Atmosphere & Biosphere', definition: 'The blanket of breathable gases surrounding Earth (atmosphere) and all living things (biosphere).' },
        ],
        reading: `From orbit 250 miles above Earth, astronauts do not see four separate boxes labeled rocks, water, air, and living things. Instead, they see one interconnected blue-and-green marble where all four major systems constantly push, pull, feed, and reshape each other every second! Earth scientists group our planet’s ingredients into four great subsystems: the geosphere, hydrosphere, atmosphere, and biosphere.

The geosphere includes every solid mountain peak, valley floor, beach pebble, clay bank, and scorching molten mantle rock beneath our feet. The hydrosphere holds every drop of salty ocean water, frozen polar ice cap, rushing mountain river, underground well, and cloud droplet. Wrapping cleanly around the whole globe sits the atmosphere—our protective blanket of nitrogen and oxygen air that supplies breath, blocks solar radiation, and drives daily winds. Finally, the biosphere unites every microbe, redwood tree, coral reef, honeybee, and human being living across land, sea, and sky.

Nothing happens in isolation inside this planetary web. Watch a summer thunderstorm roll off Lake Erie: warm moist air (hydrosphere + atmosphere) dumps rain across bare rocky hillsides (geosphere), washing mineral soil downstream into muddy riverbanks that nourish tall green marsh grasses and frogs (biosphere). Likewise, towering volcanic eruptions blast ash high into the atmosphere and temporarily cool global skies thousands of miles away!`,
        principles: [
          {
            id: 'p-g5-sci-spheres',
            title: "Interactions Among Earth's Four Spheres",
            standard: '5-ESS2-1',
            summary: 'Model how geosphere, hydrosphere, atmosphere, and biosphere constantly interact to shape landscapes and climates.',
            bank: G5_SCIENCE_BANKS.spheres,
          },
        ],
      },
      {
        id: 'g5-sci-u2-l2',
        unitId: 'g5-sci-u2',
        title: 'Lesson 2: Water Distribution & the Sun-Powered Water Cycle',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 2.2–2.3',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 2.1: Water on Earth',
        videoUrl: CK12_G5_WATER,
        videoTitle: 'CK-12: Freshwater Reservoirs & Water Cycle',
        attribution: CK12_G5_ATTR,
        keyVocabulary: [
          { term: 'Saltwater', definition: 'Ocean water containing dissolved sea salts (~97% of all water on Earth).' },
          { term: 'Freshwater', definition: 'Low-salt water found in ice caps, glaciers, groundwater, rivers, and lakes (~3% of total water).' },
          { term: 'Evaporation & Condensation', definition: 'Liquid turning to vapor from solar heat (evaporation) and cooling back into droplets to form clouds (condensation).' },
        ],
        reading: `Earth earns its nickname "the Blue Planet" because water blankets roughly 71 percent of our planet’s surface. Yet look carefully at a water-distribution chart and you uncover a surprising fact: out of every 100 gallons of water on Earth, about 97 gallons sit in salty oceans that people, crops, and forest trees cannot safely drink without costly salt removal!

Only about 3 percent of Earth’s total water is freshwater. Better yet, divide that tiny freshwater slice again: more than two-thirds of all freshwater is locked frozen inside massive polar ice sheets and mountain glaciers in Antarctica and Greenland, and most of the remaining liquid portion flows underground in hidden porous rock layers called groundwater aquifers. All the sparkling freshwater rivers, backyard ponds, and Great Lakes combined hold less than one percent of Earth’s water!

Fortunately, solar energy keeps this precious liquid supply continuously cleaned and recycled through the water cycle. Sunlight warms ocean surfaces, lifting pure invisible water vapor upward through evaporation while leaving heavy salt behind in the sea. High in cold upper air, rising water vapor cools and gathers around dust specks by condensation into fluffy clouds. When droplets grow too heavy, gravity pulls them back down as rain or snow precipitation—refilling streams, lakes, and underground wells so communities can conserve and protect clean water wisely.`,
        principles: [
          {
            id: 'p-g5-sci-water',
            title: 'Ocean vs. Freshwater & Water Cycle',
            standard: '5-ESS2-2 / 5-ESS3-1',
            summary: 'Compare salt and freshwater reservoirs on Earth and explain how solar heating and gravity drive the water cycle.',
            bank: G5_SCIENCE_BANKS.spheres,
          },
          {
            id: 'p-g5-sci-conserv',
            title: 'Resource Conservation & Watershed Protection',
            standard: '5-ESS3-1',
            summary: 'Explain how communities protect limited soil, air, and freshwater reservoirs from runoff and pollution.',
            bank: G5_SCIENCE_BANKS.humanImpact,
          },
        ],
      },
      {
        id: 'g5-sci-u2-l3',
        unitId: 'g5-sci-u2',
        title: 'Lesson 3: Earth as a Giant Magnet & Natural Resources',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 2.4–2.6',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 2.4: Earth Magnetism & Resources',
        videoUrl: CK12_G5_S2_4,
        videoTitle: 'CK-12: Earth’s Magnetic Field & Conservation',
        attribution: CK12_G5_ATTR,
        keyVocabulary: [
          { term: 'Magnetic Field', definition: 'Invisible region of magnetic force around a magnet or planet that attracts iron and steers compass needles.' },
          { term: 'Magnetosphere', definition: 'Earth’s giant protective magnetic shield generated in the outer core that blocks harsh solar wind.' },
          { term: 'Renewable Resource', definition: 'A natural energy or material resource, like sunlight, wind, or trees, that can replenish naturally in human lifetimes.' },
        ],
        reading: `Long before GPS satellites orbited in space, ocean sailors navigated safely across thousands of miles of open sea in thick fog using a simple magnetized needle floating on a card—a magnetic compass. Why does a tiny steel needle reliably swing to point northward everywhere on Earth? Because our entire planet behaves like an immense bar magnet floating in space!

Nearly two thousand miles beneath our shoes, Earth’s outer core consists of swirling oceans of scorching liquid iron and nickel metal. As Earth rotates, convection currents churn that molten iron, producing mighty electric loops that generate a giant invisible magnetic field wrapping smoothly from the magnetic south pole around space back to the magnetic north pole. Migrating sea turtles and songbirds can even sense these invisible magnetic field lines to find nesting beaches across whole continents! Beyond steering compasses, Earth’s magnetic field forms the magnetosphere—an unseen space shield that deflects harmful charged solar wind particles away from our breathable atmosphere.

On the surface above, protecting Earth’s natural resources keeps our four spheres healthy. Communities distinguish renewable energy sources like wind turbines, solar panels, and hydroelectric dams from nonrenewable fossil fuels (coal, oil, natural gas) that take millions of years to form and release carbon emissions when burned. Recycling metals, planting buffer grasses near creeks to stop fertilizer runoff, and conserving electricity all help safeguard Earth’s shared systems.`,
        principles: [
          {
            id: 'p-g5-sci-magnet',
            title: "Earth's Core Magnetism & Magnetosphere",
            standard: '5-PS2 / 5-ESS2',
            summary: 'Explain how Earth’s liquid iron core produces a magnetic field that aligns compasses and shields from solar wind.',
            bank: G5_SCIENCE_BANKS.magnetism,
          },
          {
            id: 'p-g5-sci-resources',
            title: 'Human Impact & Renewable Resources',
            standard: '5-ESS3-1',
            summary: 'Compare renewable and nonrenewable resources and evaluate conservation steps.',
            bank: G5_SCIENCE_BANKS.humanImpact,
          },
        ],
      },
      {
        id: 'g5-sci-u2-rev',
        unitId: 'g5-sci-u2',
        title: 'Unit 2 Checkpoint Review: Earth Systems, Water & Magnetism',
        kind: 'lesson_review',
        estimatedMinutes: 12,
        readerRef: 'FlexBook Unit 2 Review (2.1–2.6)',
        videoUrl: CK12_G5_WATER,
        videoTitle: 'CK-12 Review: Earth Spheres, Water & Magnetism',
        attribution: CK12_G5_ATTR,
        reading: `Review how geosphere, hydrosphere, atmosphere, and biosphere interact, why most freshwater is locked in ice/groundwater, how Earth’s swirling iron core generates our magnetic field, and how humans protect clean watersheds.`,
        principles: [
          {
            id: 'p-g5-sci-u2-rev-sp',
            title: 'Earth Spheres & Water Cycle',
            standard: '5-ESS2-1 / 5-ESS2-2',
            summary: 'Review planetary spheres and freshwater distribution.',
            bank: G5_SCIENCE_BANKS.spheres,
          },
          {
            id: 'p-g5-sci-u2-rev-mg',
            title: 'Earth Magnetism & Protection',
            standard: '5-PS2 / 5-ESS3-1',
            summary: 'Review compass navigation, magnetosphere protection, and conservation.',
            bank: G5_SCIENCE_BANKS.magnetism,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 3: EARTH & SPACE SCIENCE — GRAVITY, STARS & CYCLES (CK-12 FlexBook Unit 2 Part B)
  // =========================================================================
  {
    id: 'g5-sci-u3',
    title: 'Unit 3: Space Science — Gravity, Stars, Rotation & Orbits',
    standards: ['5-PS2-1', '5-ESS1-1', '5-ESS1-2'],
    lessons: [
      {
        id: 'g5-sci-u3-l1',
        unitId: 'g5-sci-u3',
        title: 'Lesson 1: Gravity Pulls Downward Toward Earth’s Center',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 2.10',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 2.10: Gravity',
        videoUrl: CK12_G5_GRAVITY,
        videoTitle: 'CK-12: Gravitational Force & Orbits',
        attribution: CK12_G5_ATTR,
        keyVocabulary: [
          { term: 'Gravity', definition: 'An invisible non-contact pulling force that attracts any two objects with mass toward each other.' },
          { term: 'Downward', definition: 'The direction straight toward the center of spherical Earth from any spot on the globe.' },
          { term: 'Orbit', definition: 'The curved path one space object travels around a larger object due to forward speed balanced by gravity.' },
        ],
        reading: `Drop a basketball in Ohio, drop an orange in Brazil, and drop an apple in Australia on the opposite side of the globe. Which way do all three fall? Every single one accelerates cleanly toward the ground—even for people standing on the "bottom" half of our spherical planet! Why don’t oceans spill off the Southern Hemisphere or people float upside-down into outer space? The secret lies in understanding what gravity really does.

Gravity is an invisible pulling force acting between every piece of matter in the universe. How strong that pull feels depends on two simple things: mass and distance. Because planet Earth carries an enormous mass compared to a basketball or bicycle, Earth exerts a strong gravitational attraction on everything nearby. Crucially, Earth’s gravity pulls straight inward toward the exact geometric center of our planet—meaning "down" everywhere around the globe simply means "toward Earth’s center."

Gravity does far more than keep our sneakers pressed onto the sidewalk; it also conducts the silent ballet of space! Over 93 million miles away sits our Sun—so massive it holds over 99 percent of all matter in the entire Solar System. Solar gravity continuously tugs Earth inward so our planet curves smoothly in a yearly orbit instead of flying off in a straight line into freezing dark space. Meanwhile, Earth’s gravity keeps the Moon looping cleanly around us every month and tugs ocean waters into steady daily high and low tides.`,
        principles: [
          {
            id: 'p-g5-sci-gravity',
            title: 'Gravitational Attraction & Downward Pull',
            standard: '5-PS2-1',
            summary: 'Support an argument that gravitational force exerted by Earth on objects is directed downward toward Earth’s center.',
            bank: G5_SCIENCE_BANKS.spaceStars,
          },
        ],
      },
      {
        id: 'g5-sci-u3-l2',
        unitId: 'g5-sci-u3',
        title: 'Lesson 2: Earth’s Rotation — Day, Night & Shifting Shadows',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 2.11–2.12',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 2.11: Rotation & Shadows',
        videoUrl: CK12_G5_S2_11,
        videoTitle: 'CK-12: Day, Night & Sun Shadow Patterns',
        attribution: CK12_G5_ATTR,
        keyVocabulary: [
          { term: 'Rotation', definition: 'The spinning motion of Earth once completely around its tilted imaginary axis every 24 hours.' },
          { term: 'Axis', definition: 'An imaginary tilted straight line running through Earth from the North Pole to the South Pole.' },
          { term: 'Solar Noon', definition: 'The moment around midday when the Sun reaches its highest daily point and shadows shrink shortest.' },
        ],
        reading: `Watch the morning Sun rise cleanly above the eastern treetops, climb toward noon, and sink silently behind the western horizon at dinner. Long ago, people assumed the Sun raced across Earth’s sky like a fiery chariot. Today, astronauts and careful shadow trackers know better: the Sun sits essentially steady in the center of our solar system while our entire planet Earth spins eastward like a rotating merry-go-round!

Geographers call this spinning motion rotation. Earth completes one full spin around its invisible North-to-South axis once every 24 hours—giving us the cycle of bright daylight and starry night. Because Earth turns continuously from west to east, whichever half faces the Sun enjoys daytime while the half turned away rests in dark night. That is also why people in Ohio see sunrise earlier than friends living west in California!

You can observe Earth’s rotation right on a sunny school playground using nothing more than a flagpole and sidewalk chalk. At 8:30 AM, when the Sun sits low in the eastern sky, your shadow stretches long and pointy toward the west. By 12:00 PM solar noon, the Sun climbs high overhead and your shadow shrinks to its shortest midday length pointing slightly north. By 4:00 PM, the western Sun stretches your shadow long again toward the east—a predictable 24-hour clock powered purely by Earth’s steady spin!`,
        principles: [
          {
            id: 'p-g5-sci-rotation',
            title: '24-Hour Rotation & Shadow Clocks',
            standard: '5-ESS1-2',
            summary: 'Explain daily day/night alternation and shadow length/direction shifts using Earth’s 24-hour rotation.',
            bank: G5_SCIENCE_BANKS.spaceStars,
          },
        ],
      },
      {
        id: 'g5-sci-u3-l3',
        unitId: 'g5-sci-u3',
        title: 'Lesson 3: Stars, Apparent Brightness & Yearly Constellations',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 2.13–2.14',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 2.11: Stars & Constellations',
        videoUrl: CK12_G5_S2_11,
        videoTitle: 'CK-12: Why Our Sun Looks Brighter Than Distant Stars',
        attribution: CK12_G5_ATTR,
        keyVocabulary: [
          { term: 'Star', definition: 'A giant blazing ball of hot glowing gas in space that produces its own light and heat.' },
          { term: 'Apparent Brightness', definition: 'How bright a star looks from Earth, strongly affected by how close or far away it sits.' },
          { term: 'Revolution & Constellation', definition: 'Earth’s 365-day orbit around the Sun (revolution), shifting which star patterns (constellations) appear in night skies each season.' },
        ],
        reading: `Step outdoors on a clear summer noon and the blinding yellow Sun forces you to squint instantly. Step out twelve hours later under a dark midnight sky and thousands of stars sparkle only like faint pinpricks of silver dust. Could the Sun really be millions of times larger and hotter than every single star twinkling in the night sky? Believe it or not, astronomers know our Sun is simply an average, medium-sized yellow star! Many nighttime stars like Sirius, Vega, and giant Betelgeuse actually burn far brighter and bigger than our Sun.

The huge difference in how bright they look—their apparent brightness—comes down to cosmic distance. Shine a small pocket flashlight right next to your eyes in a dark room and it looks dazzling; walk that exact same flashlight a hundred yards down a football field and it shrinks to a dim speck! Because our Sun sits only 93 million miles away (about 8 light-minutes), its light floods Earth brilliantly. The next closest nighttime star, Proxima Centauri, sits over 260,000 times farther away, so light takes more than four whole years just to reach our eyes!

Not only does Earth spin daily, it also sweeps around the Sun once every 365 days in a huge orbital journey called revolution. As Earth glides around different sides of the Sun during winter versus summer, our nighttime eyes face different slices of outer space—explaining why winter constellation Orion gleams overhead in January while summer constellation Scorpius takes center stage in July!`,
        principles: [
          {
            id: 'p-g5-sci-stars-rev',
            title: 'Star Distance Brightness & Seasonal Constellations',
            standard: '5-ESS1-1 / 5-ESS1-2',
            summary: 'Explain why the Sun appears brighter than distant stars and why night constellations shift seasonally.',
            bank: G5_SCIENCE_BANKS.spaceStars,
          },
        ],
      },
      {
        id: 'g5-sci-u3-test',
        unitId: 'g5-sci-u3',
        title: 'Unit 3 Exam: Space Science — Gravity, Stars & Cycles',
        kind: 'unit_test',
        estimatedMinutes: 18,
        readerRef: 'FlexBook Unit 2B Assessment',
        videoUrl: CK12_G5_GRAVITY,
        videoTitle: 'CK-12 Unit 3 Exam: Space Science',
        attribution: CK12_G5_ATTR,
        questionCount: 8,
        reading: `Cumulative Grade 5 Space Science exam covering Earth’s inward gravitational pull, planetary orbits, 24-hour rotation and shadow tracking, Sun vs. distant star apparent brightness, and 365-day seasonal revolution.`,
        principles: [
          {
            id: 'p-g5-sci-u3-t1',
            title: 'Gravity, Cycles & Stellar Brightness',
            standard: '5-PS2-1 / 5-ESS1-1 / 5-ESS1-2',
            summary: 'Synthesize gravity, shadows, rotation/revolution, and stellar distances.',
            bank: G5_SCIENCE_BANKS.spaceStars,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 4: LIFE SCIENCE — ECOSYSTEMS, PHOTOSYNTHESIS & ENERGY FLOW (CK-12 FlexBook Unit 3)
  // =========================================================================
  {
    id: 'g5-sci-u4',
    title: 'Unit 4: Life Science — Ecosystems & Energy Flow',
    standards: ['5-PS3-1', '5-LS1-1', '5-LS2-1'],
    lessons: [
      {
        id: 'g5-sci-u4-l1',
        unitId: 'g5-sci-u4',
        title: 'Lesson 1: How Plants Make Food from Air, Water & Sunlight',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 3.1',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Unit 3: Photosynthesis & Plant Growth',
        videoUrl: CK12_G5_ECO,
        videoTitle: 'CK-12: How Plants Capture Solar Energy & Gain Weight',
        attribution: CK12_G5_ATTR,
        keyVocabulary: [
          { term: 'Photosynthesis', definition: 'The food-making chemical process in green plant leaves using sunlight, water, and carbon dioxide gas.' },
          { term: 'Biomass', definition: 'The solid body mass of a living plant built mostly from carbon air molecules and water.' },
          { term: 'Producer', definition: 'An organism like grass, algae, or a tree that manufactures its own food using sunlight.' },
        ],
        reading: `Plant a tiny five-gram maple seed in a heavy clay flowerpot holding 50 pounds of dry garden soil. Water it cleanly for five years until you grow a sturdy young sapling weighing 100 pounds! Now scoop out the pot soil, dry it carefully, and weigh it again—you would discover the soil lost barely two ounces! Where did nearly 100 pounds of solid woody trunk, branches, and leaves come from?

Centuries ago, people guessed trees ate solid dirt through their roots. Classic experiments proved that surprising mystery completely backwards: plants gain almost all their growing mass chiefly from air and water—NOT from solid soil! Tiny leaf pores breathe in invisible carbon dioxide gas from the air while roots sip water upward to green leaves. Powered by bright light energy trapped inside green chlorophyll, photosynthesis rearranges water and carbon dioxide molecules inside leaf cells into solid energy-rich sugars (food) and fresh oxygen gas!

Soil still plays a supporting helper role: soil anchors roots upright and supplies small trace minerals like nitrogen and phosphorus—sort of like vitamins for people—yet hydro-ponic greenhouses prove leafy lettuce and tomatoes grow vigorously using only water, trace minerals, air, and bright sunlight without touching dirt at all! Because green plants make their own food directly from Sun energy, ecologists call them Earth’s essential producers.`,
        principles: [
          {
            id: 'p-g5-sci-photosynthesis',
            title: 'Photosynthesis & Plant Matter Inputs',
            standard: '5-LS1-1 / 5-PS3-1',
            summary: 'Prove plant matter comes chiefly from air and water powered by captured solar energy.',
            bank: G5_SCIENCE_BANKS.photosynthesis,
          },
        ],
      },
      {
        id: 'g5-sci-u4-l2',
        unitId: 'g5-sci-u4',
        title: 'Lesson 2: Consumers, Decomposers & Ecosystem Food Webs',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 3.2',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 3.2: Flow of Energy in an Ecosystem',
        videoUrl: CK12_G5_ECO,
        videoTitle: 'CK-12: Flow of Energy Through Food Webs',
        attribution: CK12_G5_ATTR,
        keyVocabulary: [
          { term: 'Consumer', definition: 'An animal or organism that gets energy and matter by eating plants or other consumers.' },
          { term: 'Decomposer', definition: 'Fungi, bacteria, and worms that break down dead logs and wastes, returning nutrients to soil.' },
          { term: 'Food Web', definition: 'An overlapping map of feeding arrows showing how matter and energy move among producers, consumers, and decomposers.' },
        ],
        reading: `Because almost all food energy begins inside sunlit green plants, every animal sitting around a meadow, lake, or forest relies ultimately on that stored solar energy! Follow a crisp autumn oak leaf and watch how energy and matter travel seamlessly across an ecosystem’s living network—its food web.

First, primary consumers (herbivores such as white-tailed deer, grasshoppers, and field mice) nibble green leaves, acorns, and berries directly. Next, secondary and apex consumers (carnivores like red foxes, hawks, or owls, plus omnivores eating both plants and animals) hunt smaller animals for chemical energy. On any food chain or web diagram, arrows always point in the direction energy and matter travel—from the food organism straight toward the eater! Notice that at every step, animals use most food energy immediately to run, pump blood, and keep warm, leaving only a smaller slice to pass upward—which explains why grass vastly outnumbers rabbits, and rabbits vastly outnumber hawks!

Even when mighty oak trees topple or hawks die of old age, Earth never fills up with deep piles of dead logs and leaves thanks to nature’s vital cleanup crew: decomposers. Mushrooms (fungi), microscopic soil bacteria, and earthworms quietly digest fallen bark, leaves, and animal wastes into rich mineral nitrogen and carbon soil nutrients. Producers immediately drink those recycled minerals right back up through their roots, closing the circle of life smoothly!`,
        principles: [
          {
            id: 'p-g5-sci-food-web',
            title: 'Trophic Flow & Decomposer Recycling',
            standard: '5-LS2-1 / 5-PS3-1',
            summary: 'Trace matter cycling and one-way Sun energy flow among producers, consumers, and decomposers.',
            bank: G5_SCIENCE_BANKS.foodWebs,
          },
        ],
      },
      {
        id: 'g5-sci-u4-rev',
        unitId: 'g5-sci-u4',
        title: 'Unit 4 Checkpoint Review: Ecosystems & Energy Flow',
        kind: 'lesson_review',
        estimatedMinutes: 12,
        readerRef: 'FlexBook Unit 3 Review',
        videoUrl: CK12_G5_ECO,
        videoTitle: 'CK-12 Review: Photosynthesis & Food Webs',
        attribution: CK12_G5_ATTR,
        reading: `Review how green plants gain biomass chiefly from carbon dioxide in air plus water during sunlight-powered photosynthesis, and trace arrow directions across producers, consumers, and decomposer recyclers in food webs.`,
        principles: [
          {
            id: 'p-g5-sci-u4-rev-ph',
            title: 'Photosynthesis Review',
            standard: '5-LS1-1',
            summary: 'Confirm plant growth sources (air and water) and solar food storage.',
            bank: G5_SCIENCE_BANKS.photosynthesis,
          },
          {
            id: 'p-g5-sci-u4-rev-fw',
            title: 'Food Webs & Decomposers Review',
            standard: '5-LS2-1',
            summary: 'Trace energy arrows and soil nutrient recycling.',
            bank: G5_SCIENCE_BANKS.foodWebs,
          },
        ],
      },
      {
        id: 'g5-sci-u4-test',
        unitId: 'g5-sci-u4',
        title: 'Unit 4 Exam: Life Science — Ecosystems & Energy Flow',
        kind: 'unit_test',
        estimatedMinutes: 18,
        readerRef: 'FlexBook Unit 3 Assessment',
        videoUrl: CK12_G5_ECO,
        videoTitle: 'CK-12 Unit 4 Exam: Ecosystems',
        attribution: CK12_G5_ATTR,
        questionCount: 8,
        reading: `Cumulative Grade 5 Life Science exam covering photosynthesis inputs/outputs, hydroponics vs. soil nutrients, food web energy arrows, invasive species disruptions, and fungi/bacteria decomposers.`,
        principles: [
          {
            id: 'p-g5-sci-u4-t1',
            title: 'Plant Energy Capture',
            standard: '5-PS3-1 / 5-LS1-1',
            summary: 'Explain solar food conversion in producers.',
            bank: G5_SCIENCE_BANKS.photosynthesis,
          },
          {
            id: 'p-g5-sci-u4-t2',
            title: 'Ecosystem Matter Cycling',
            standard: '5-LS2-1',
            summary: 'Synthesize food web interdependence and decomposition.',
            bank: G5_SCIENCE_BANKS.foodWebs,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 5: EXPLORE SCIENCE LABS & SIMULATIONS (Enrichment, Unlocked)
  // =========================================================================
  {
    id: 'g5-sci-u5',
    title: 'Unit 5: Explore Science Labs & Simulations',
    kind: 'explore',
    standards: ['5-PS1-2', '5-LS1-1', '5-ESS1-2', '5-ESS2-1'],
    lessons: [],
    exploreItems: [
      {
        id: 'g5-sci-exp-phet-states',
        title: 'PhET Simulation: States of Matter Basics',
        type: 'simulation',
        estimatedMinutes: 20,
        url: 'https://phet.colorado.edu/en/simulations/states-of-matter-basics',
        description: 'Heat and cool neon, argon, oxygen, and water molecules to observe particle spacing in solid, liquid, and gas states.',
        steps: [
          'Select Water in the States tab.',
          'Observe locked crystal arrangement at Solid (-127 C).',
          'Slide heat upward past 0 C (Liquid) and 100 C (Gas) to watch molecules speed up and spread apart.',
        ],
        reflectionPrompt: 'How did the spacing and speed of water molecules change when heated from solid ice to steam gas?',
        requiresParentPin: false,
      },
      {
        id: 'g5-sci-exp-bean-sprout',
        title: 'Hands-On Investigation: Where Do Plants Get Mass? (Seedling Lab)',
        type: 'hands_on',
        estimatedMinutes: 25,
        description: 'Grow bean seedlings in plain moist sand versus soil over 10 days to prove plant biomass comes mainly from water and air.',
        materials: ['3 dry pinto bean seeds', '2 clear plastic cups', 'Potting soil and clean sand', 'Kitchen scale', 'Water'],
        steps: [
          'Weigh dry seeds and record starting mass.',
          'Plant one seed in Cup A (moist potting soil) and Cup B (moist nutrient-free sand).',
          'Set both on a sunny windowsill for 10 days, then reweigh sprouted seedlings.',
        ],
        reflectionPrompt: 'Did the bean sprout and gain mass in nutrient-free sand? What does this prove about plant food?',
        requiresParentPin: false,
      },
      {
        id: 'g5-sci-exp-phet-gravity',
        title: 'PhET Simulation: Gravity and Orbits',
        type: 'simulation',
        estimatedMinutes: 20,
        url: 'https://phet.colorado.edu/en/simulations/gravity-and-orbits',
        description: 'Observe how gravitational attraction keeps Earth orbiting the Sun and the Moon orbiting Earth.',
        steps: [
          'Turn on Gravity Force arrows and Path.',
          'Watch Earth’s circular 365-day orbit around the Sun.',
          'Toggle Gravity OFF momentarily to see what path Earth would take without inward solar gravity.',
        ],
        reflectionPrompt: 'What happens to Earth’s motion if solar gravity is turned off completely?',
        requiresParentPin: false,
      },
    ],
  },

  // =========================================================================
  // UNIT 6: TEACHER RESOURCES & PACING (Parent / Instructor Portal)
  // =========================================================================
  {
    id: 'g5-sci-u6',
    title: 'Unit 6: Teacher Resources & Pacing',
    kind: 'teacher_resources',
    standards: ['NGSS-5-PS', 'NGSS-5-LS', 'NGSS-5-ESS'],
    lessons: [],
    resources: [
      {
        id: 'g5-sci-res-pacing',
        title: 'Grade 5 CK-12 FlexBook 36-Week Pacing Guide',
        kind: 'pacing_guide',
        description: 'Recommended weekly pacing guide aligned to CK-12 Fifth Grade Science FlexBook 2.0.',
        body: `### Grade 5 Science (CK-12 FlexBook) 36-Week Pacing Guide
- **Weeks 1–10**: Unit 1 — Physical Science: Particles, Mass/Volume/Density, Mixtures/Solutions, Chemical Changes & Conservation of Matter (FlexBook 1.1–1.11)
- **Weeks 11–19**: Unit 2 — Earth Science: Four Spheres, Salt vs. Freshwater, Water Cycle & Earth as a Magnet (FlexBook 2.1–2.6)
- **Weeks 20–27**: Unit 3 — Earth & Space Science: Downward Gravity, 24-Hour Rotation/Shadows, Star Distance Brightness & 365-Day Constellations (FlexBook 2.10–2.14)
- **Weeks 28–36**: Unit 4 — Life Science: Photosynthesis Biomass, Producers/Consumers/Decomposers & Food Web Energy Flow (FlexBook 3.1–3.2) + Simulation Labs.`,
      },
      {
        id: 'g5-sci-res-standards',
        title: 'NGSS & CK-12 FlexBook Grade 5 Crosswalk',
        kind: 'standards_map',
        description: 'Crosswalk mapping CK-12 Fifth Grade Science sections to NGSS 5th Grade Performance Expectations.',
        body: `| App Unit | CK-12 FlexBook Reference | NGSS Standards |
|---|---|---|
| Unit 1 | Physical Science 1.1–1.11 | 5-PS1-1, 5-PS1-2, 5-PS1-3, 5-PS1-4 |
| Unit 2 | Earth Science 2.1–2.6 | 5-ESS2-1, 5-ESS2-2, 5-ESS3-1 |
| Unit 3 | Space Science 2.10–2.14 | 5-PS2-1, 5-ESS1-1, 5-ESS1-2 |
| Unit 4 | Life Science 3.1–3.2 | 5-PS3-1, 5-LS1-1, 5-LS2-1 |`,
      },
    ],
  },
]
