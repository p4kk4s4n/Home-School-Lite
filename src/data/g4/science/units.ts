import { Unit } from '../../../types'
import { G4_SCIENCE_BANKS } from './banks'

const CK12_G4_ATTR =
  'Adapted from CK-12 Fourth Grade Science FlexBook 2.0 (CC BY-NC), CK-12 Foundation. Official digital lessons and interactives at flexbooks.ck12.org.'

const CK12_G4_ROOT = 'https://flexbooks.ck12.org/cbook/ck-12-fourth-grade-science/'
const CK12_G4_ENERGY =
  'https://flexbooks.ck12.org/cbook/ck-12-fourth-grade-science/section/1.3/primary/lesson/forms-and-changes-of-energy-%3A%3Aof%3A%3A-introduction-to-energy-%3A%3Aof%3A%3A-ck-12-physical-science-for-middle-school-scigr4/'
const CK12_G4_LIGHT =
  'https://flexbooks.ck12.org/cbook/ck-12-fourth-grade-science/section/1.7/primary/lesson/reflection-of-light-scigr4/'
const CK12_G4_CURRENT =
  'https://flexbooks.ck12.org/cbook/ck-12-fourth-grade-science/section/1.10/primary/lesson/electric-current-%3A%3Aof%3A%3A-electricity-%3A%3Aof%3A%3A-ck-12-physical-science-for-middle-school-scigr4/'
const CK12_G4_CIRCUITS =
  'https://flexbooks.ck12.org/cbook/ck-12-fourth-grade-science/section/1.11/primary/lesson/electric-circuits-%3A%3Aof%3A%3A-electricity-%3A%3Aof%3A%3A-ck-12-physical-science-for-middle-school-scigr4/'
const CK12_G4_SURFACE =
  'https://flexbooks.ck12.org/cbook/ck-12-fourth-grade-science/section/2.1/primary/lesson/introduction-to-earths-surface-%3A%3Aof%3A%3A-ms-studying-earth%E2%80%99s-surface-%3A%3Aof%3A%3A-ck-12-earth-science-for-middle-school-scigr4/'
const CK12_G4_FOSSILS =
  'https://flexbooks.ck12.org/cbook/ck-12-fourth-grade-science/section/2.4/primary/lesson/fossils-%3A%3Aof%3A%3A-ms-evidence-about-earth%E2%80%99s-past-%3A%3Aof%3A%3A-ck-12-earth-science-for-middle-school-scigr4/'
const CK12_G4_WEATHERING =
  'https://flexbooks.ck12.org/cbook/ck-12-fourth-grade-science/section/2.5/primary/lesson/weathering-%3A%3Aof%3A%3A-ms-weathering-and-formation-of-soil-%3A%3Aof%3A%3A-ck-12-earth-science-for-middle-school-scigr4/'
const CK12_G4_EROSION =
  'https://flexbooks.ck12.org/cbook/ck-12-fourth-grade-science/section/2.8/primary/lesson/erosion-and-deposition-by-gravity-%3A%3Aof%3A%3A-ms-erosion-and-deposition-%3A%3Aof%3A%3A-ck-12-earth-science-for-middle-school-scigr4/'
const CK12_G4_LIFE = 'https://www.ck12.org/book/ck-12-fourth-grade-science/section/3.0/'
const CK12_G4_NERVOUS =
  'https://flexbooks.ck12.org/cbook/ck-12-fourth-grade-science/section/3.2/primary/lesson/nervous-system-scigr4/'
const CK12_G4_SKELETAL =
  'https://flexbooks.ck12.org/cbook/ck-12-fourth-grade-science/section/3.7/primary/lesson/the-skeletal-system-%3A%3Aof%3A%3A-ms-skin-bones-and-muscles-%3A%3Aof%3A%3A-ck-12-life-science-for-middle-school-scigr4/'

export const G4_SCIENCE_UNITS: Unit[] = [
  // =========================================================================
  // UNIT 1: PHYSICAL SCIENCE — ENERGY, COLLISIONS & WAVES (CK-12 FlexBook Unit 1 Part A)
  // =========================================================================
  {
    id: 'g4-sci-u1',
    title: 'Unit 1: Physical Science — Energy, Motion & Light',
    standards: ['4-PS3-1', '4-PS3-2', '4-PS3-3', '4-PS4-1', '4-PS4-2'],
    lessons: [
      {
        id: 'g4-sci-u1-l1',
        unitId: 'g4-sci-u1',
        title: 'Lesson 1: Forms of Energy, Speed & Kinetic Motion',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 1.1–1.2',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Unit 1: Energy & Motion',
        videoUrl: CK12_G4_ENERGY,
        videoTitle: 'CK-12: Forms of Energy & Kinetic Speed',
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Energy', definition: 'The ability to cause motion, make heat or light, or create change.' },
          { term: 'Kinetic Energy', definition: 'Energy that an object has because it is moving.' },
          { term: 'Potential Energy', definition: 'Stored energy held because of an object’s height or stretched shape.' },
        ],
        reading: `Every action in the universe relies on energy. When a soccer player kicks a ball across the grass, when sunlight warms a sidewalk, or when thunder rumbles across the sky, energy is hard at work. Scientists define energy as the ability to cause change or do work. Even though you cannot hold pure energy in your hand like a rock, you can observe its effects everywhere around you.

Two of the most important types of mechanical energy are kinetic energy and potential energy. Kinetic energy is the energy of motion. Anything that moves—a sprinting cheetah, a rushing river, or tiny air molecules bouncing in a warm room—has kinetic energy. Potential energy, on the other hand, is stored energy waiting to be released. A boulder resting at the edge of a high cliff holds gravitational potential energy because Earth’s gravity can pull it downward at any moment. Similarly, pulling back a rubber band stores elastic potential energy.

Speed plays a starring role in how much kinetic energy a moving object carries. Imagine rolling two identical bowling balls down a wooden alley. The first ball creeps slowly at three miles per hour and gently taps the pins. The second ball rockets down the lane at fifteen miles per hour and scatters all ten pins across the floor. When mass stays the same, a faster object always carries dramatically more kinetic energy than a slower one. Engineers use this relationship to design bicycle helmets, crumple zones on cars, and padded gym mats that safely absorb high-speed motion.`,
        principles: [
          {
            id: 'p-g4-sci-energy-speed',
            title: 'Speed, Kinetic & Potential Energy',
            standard: '4-PS3-1',
            summary: 'Relate an object’s speed to its kinetic energy and distinguish motion energy from stored potential energy.',
            bank: G4_SCIENCE_BANKS.energy,
          },
        ],
      },
      {
        id: 'g4-sci-u1-l2',
        unitId: 'g4-sci-u1',
        title: 'Lesson 2: Energy Conversion & Collisions',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 1.3–1.4',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 1.3: Forms and Changes of Energy',
        videoUrl: CK12_G4_ENERGY,
        videoTitle: 'CK-12: Forms & Changes of Energy',
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Energy Conversion', definition: 'Changing energy from one form, such as chemical energy, into another, such as motion or heat.' },
          { term: 'Collision', definition: 'A crash or impact where moving objects push on each other and transfer energy.' },
          { term: 'Thermal Energy', definition: 'Heat energy produced by the motion and vibration of tiny particles.' },
        ],
        reading: `One of the fundamental rules of physical science is that energy cannot be created out of thin air, nor can it be destroyed into nothing. Instead, energy constantly changes form or transfers from one object to another. When you eat a crisp apple for breakfast, your body transforms the chemical energy stored inside that food into kinetic energy for running and thermal energy that keeps your body warm at 98.6 degrees Fahrenheit.

Look around your kitchen and you can spot energy conversions in seconds. A toaster draws electrical energy from the wall outlet and turns it into glowing red light energy and hot thermal energy that browns your bread. A wind-up toy converts stored elastic energy inside its coiled metal spring into spinning gear motion and sound. Even plants act as solar energy converters, capturing bright light energy from the Sun and storing it as chemical energy inside sugars and leaves.

Collisions provide an exciting way to watch energy transfer right in front of your eyes. Picture a rolling marble crashing head-on into a stationary marble sitting on a track. During that split-second collision, the moving marble slows down or stops as it transfers most of its kinetic energy into the second marble, launching it forward. At the exact same moment, you hear a sharp click and a tiny fraction of motion turns into heat inside the glass. Adding up all the motion, sound, and heat after the crash always equals the exact total energy before the collision.`,
        principles: [
          {
            id: 'p-g4-sci-energy-transfer',
            title: 'Energy Transformations & Collisions',
            standard: '4-PS3-2 / 4-PS3-3',
            summary: 'Explain how energy changes forms in devices and transfers during collisions without disappearing.',
            bank: G4_SCIENCE_BANKS.energy,
          },
        ],
      },
      {
        id: 'g4-sci-u1-l3',
        unitId: 'g4-sci-u1',
        title: 'Lesson 3: Waves, Amplitude & Sound Energy',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 1.5–1.6',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Unit 1: Waves & Sound',
        videoUrl: CK12_G4_ROOT,
        videoTitle: 'CK-12: Mechanical Waves, Amplitude & Wavelength',
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Wave', definition: 'A repeating disturbance that carries energy through matter or space without permanently moving the matter forward.' },
          { term: 'Amplitude', definition: 'The height of a wave measured from its calm resting midpoint to its highest crest.' },
          { term: 'Wavelength', definition: 'The horizontal distance between one wave crest and the very next crest.' },
        ],
        reading: `Drop a smooth pebble into a quiet pond and watch what happens. Rings of ripples race outward across the water toward the bank. If a bright yellow leaf happens to be floating nearby, you will notice something surprising: the wave passes right underneath the leaf, lifting it up and letting it drop back down, yet the leaf stays in nearly the same spot on the water. Waves are moving patterns that carry energy across distances without carrying matter along for the ride.

Scientists measure waves using two key features: amplitude and wavelength. Amplitude is the height of the wave from its middle resting level to the top of a crest or bottom of a trough. Gentle ripples have tiny amplitude, while towering ocean swells crashing on a beach have huge amplitude and carry far more energy. Wavelength measures how far apart consecutive crests sit from one another. Tightly packed ripples have short wavelengths, while broad gentle swells have long wavelengths.

Sound travels as invisible waves created whenever an object vibrates back and forth rapidly. Pluck a stretched guitar string and it shakes the surrounding air particles, sending waves of compressed air outward to your eardrum. Plucking harder increases the wave’s amplitude and produces a louder sound. Tightening the string makes it vibrate faster—increasing pitch from a low hum to a bright high note. People can also encode patterns of light or sound pulses (such as binary codes or Morse beeps) to transmit information swiftly across miles.`,
        principles: [
          {
            id: 'p-g4-sci-waves',
            title: 'Wave Amplitude, Wavelength & Sound',
            standard: '4-PS4-1 / 4-PS4-3',
            summary: 'Describe wave patterns, relate wave amplitude to energy/loudness, and explain how patterns transmit information.',
            bank: G4_SCIENCE_BANKS.waves,
          },
        ],
      },
      {
        id: 'g4-sci-u1-l4',
        unitId: 'g4-sci-u1',
        title: 'Lesson 4: Light Waves, Reflection & Sight',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 1.7',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 1.7: Reflection of Light',
        videoUrl: CK12_G4_LIGHT,
        videoTitle: 'CK-12: Reflection of Light & How We See',
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Reflection', definition: 'The bouncing of light rays off a surface like a mirror or book page.' },
          { term: 'Refraction', definition: 'The bending of light rays as they pass from one transparent material into another, like air to water.' },
          { term: 'Opaque', definition: 'A material that blocks light from passing through and casts a dark shadow.' },
        ],
        reading: `Try walking into a windowless closet and closing the door tightly behind you. Can you see the color of your shoes? Not at all—even if your eyes stay wide open for ten minutes! That simple test reveals a vital law of light: our eyes can only see an object when light travels from that object and enters the pupil at the front of our eyes.

Only luminous objects such as the Sun, a campfire, or a glowing flashlight bulb make their own light. Almost everything else we see—trees, bicycles, friends, and even the Moon—does not shine on its own. Instead, light rays from a bright source strike those objects and bounce off their surfaces into our eyes through a process called reflection. Smooth, shiny surfaces like calm lake water or silvered glass mirrors reflect light rays evenly in one neat direction, creating crisp mirror-image reflections. Rough surfaces like wool sweaters scatter light in many directions so we see their texture and color instead.

Materials also differ in how they let light pass. Transparent objects like clear window glass let nearly all light pass straight through so you can see clearly outside. Translucent materials like frosted shower glass let some light through while scattering it into a blurry glow. Opaque objects like wood, stone, or metal block light altogether and leave behind sharp shadows. When light crosses from air into clear water or a curved eyeglass lens, it slows down slightly and bends—a trick called refraction that makes straight drinking straws look bent in a glass of water!`,
        principles: [
          {
            id: 'p-g4-sci-light-sight',
            title: 'Reflection, Refraction & Vision',
            standard: '4-PS4-2',
            summary: 'Explain that vision happens when light reflects from objects and enters the eye, and compare reflection and refraction.',
            bank: G4_SCIENCE_BANKS.waves,
          },
        ],
      },
      {
        id: 'g4-sci-u1-rev',
        unitId: 'g4-sci-u1',
        title: 'Unit 1 Checkpoint Review: Energy & Waves',
        kind: 'lesson_review',
        estimatedMinutes: 12,
        readerRef: 'FlexBook Unit 1 Review (1.1–1.7)',
        videoUrl: CK12_G4_ROOT,
        videoTitle: 'CK-12 Unit 1 Review: Energy, Motion & Light',
        attribution: CK12_G4_ATTR,
        reading: `Review your notes on kinetic versus potential energy, speed and collisions, energy transformations in everyday tools, wave amplitude and wavelength, sound vibrations, and how light reflects into your eyes so you can see.`,
        principles: [
          {
            id: 'p-g4-sci-u1-rev-en',
            title: 'Energy & Speed Synthesis',
            standard: '4-PS3-1',
            summary: 'Connect motion speed to kinetic energy and track energy conversion during collisions.',
            bank: G4_SCIENCE_BANKS.energy,
          },
          {
            id: 'p-g4-sci-u1-rev-wv',
            title: 'Waves & Light Synthesis',
            standard: '4-PS4-1',
            summary: 'Contrast wave height (amplitude), wavelength, and light reflection.',
            bank: G4_SCIENCE_BANKS.waves,
          },
        ],
      },
      {
        id: 'g4-sci-u1-test',
        unitId: 'g4-sci-u1',
        title: 'Unit 1 Exam: Physical Science — Energy, Motion & Light',
        kind: 'unit_test',
        estimatedMinutes: 18,
        readerRef: 'FlexBook Unit 1 Assessment',
        videoUrl: CK12_G4_ROOT,
        videoTitle: 'CK-12 Unit 1 Exam: Energy & Waves',
        attribution: CK12_G4_ATTR,
        questionCount: 8,
        reading: `Cumulative Unit 1 assessment covering kinetic and potential energy, collisions, energy transformations, sound and ocean wave properties, and light reflection and refraction.`,
        principles: [
          {
            id: 'p-g4-sci-u1-t1',
            title: 'Energy, Speed & Collisions',
            standard: '4-PS3-1 / 4-PS3-3',
            summary: 'Demonstrate mastery of mechanical energy and collisions.',
            bank: G4_SCIENCE_BANKS.energy,
          },
          {
            id: 'p-g4-sci-u1-t2',
            title: 'Wave Properties & Optics',
            standard: '4-PS4-1 / 4-PS4-2',
            summary: 'Demonstrate mastery of wave patterns and light reflection.',
            bank: G4_SCIENCE_BANKS.waves,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 2: PHYSICAL SCIENCE — ELECTRICITY & CIRCUITS (CK-12 FlexBook 1.8–1.12)
  // =========================================================================
  {
    id: 'g4-sci-u2',
    title: 'Unit 2: Physical Science — Electricity & Circuits',
    standards: ['4-PS3-2', '4-PS3-4'],
    lessons: [
      {
        id: 'g4-sci-u2-l1',
        unitId: 'g4-sci-u2',
        title: 'Lesson 1: Electric Charge & Electric Current',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 1.8–1.10',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 1.10: Electric Current',
        videoUrl: CK12_G4_CURRENT,
        videoTitle: 'CK-12: Electric Current & Moving Charges',
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Electric Charge', definition: 'A basic property of tiny particles (protons positive, electrons negative) that causes electrical attraction and repulsion.' },
          { term: 'Electric Current', definition: 'The steady continuous flow of tiny electric charges through a wire or conductor.' },
          { term: 'Static Electricity', definition: 'A buildup of stationary electric charges on an object, such as after rubbing a balloon on wool.' },
        ],
        reading: `Have you ever shuffled across a carpeted hallway in fuzzy socks and felt a sudden tiny zap when reaching for a metal doorknob? That mini lightning spark happens because of electric charge. All matter around you is packed with unimaginably small building blocks called atoms, which contain positively charged protons and negatively charged electrons. Normally, objects carry equal positive and negative charges and remain electrically neutral. When two surfaces rub tightly together, electrons can jump from one material to the other, leaving a temporary buildup known as static electricity.

Static electricity discharges in a single brief spark, so it cannot power a kitchen refrigerator or keep classroom lights glowing all afternoon. For useful machines, engineers rely on electric current—a steady, continuous flow of electric charges moving along a path, much like water flowing smoothly inside a garden hose. A power source such as a battery or wall generator pushes those charges forward so electrical energy travels rapidly to bulbs, motors, and speakers.

How well electric charges travel depends heavily on what material sits in their path. Copper, silver, gold, and aluminum contain loosely held electrons that glide smoothly from atom to atom; scientists call these metals conductors. Rubber, dry plastic, glass, and dry wood hold their electrons tightly so charges cannot easily slip through; these blocking materials are insulators. That is why extension cords surround shiny copper wires inside thick flexible plastic insulation—conductors carry electricity safely to the lamp while insulators protect your fingers from shock.`,
        principles: [
          {
            id: 'p-g4-sci-current',
            title: 'Electric Current, Conductors & Insulators',
            standard: '4-PS3-2',
            summary: 'Explain steady electric current flow and distinguish electrical conductors from protective insulators.',
            bank: G4_SCIENCE_BANKS.circuits,
          },
        ],
      },
      {
        id: 'g4-sci-u2-l2',
        unitId: 'g4-sci-u2',
        title: 'Lesson 2: Closed Loops, Switches & Series Circuits',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 1.11',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 1.11: Electric Circuits',
        videoUrl: CK12_G4_CIRCUITS,
        videoTitle: 'CK-12: Electric Circuits & Closed Loops',
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Electric Circuit', definition: 'A complete closed loop of conductors through which electric current can flow.' },
          { term: 'Open Circuit', definition: 'A circuit with a gap or break so electric current stops immediately.' },
          { term: 'Switch', definition: 'A convenient device that safely opens or closes the gap in an electric circuit.' },
        ],
        reading: `Imagine trying to drive a race car on a circular track where workers removed an entire bridge section across a river. The cars would slam on their brakes right at the gap and could never complete a lap. Electric current obeys the exact same rule: charges will only flow continuously if they have an unbroken, round-trip closed loop starting at one side of the power source, passing through the device, and returning to the other side of the power source.

Scientists call this complete unbroken loop a closed circuit. A basic flashlight circuit uses just three essential parts: a battery (energy source), metal strips or copper wires (conducting pathway), and a tiny light bulb (load that changes electrical energy into light and heat). Break the pathway anywhere—even a millimeter-wide air gap—and you create an open circuit. Immediately, every electron along the entire loop halts and the bulb goes dark.

Switches give us instant control over circuits without pulling wires loose every time we leave a room. Flipping a wall light switch down pivots a tiny metal bridge away inside the box, creating a safe open circuit so electricity stops flowing. Flipping the switch up reconnects the metal bridge into a closed circuit so the ceiling light shines instantly. In a series circuit, multiple bulbs sit along one single track, so unscrewing just one bulb breaks the whole loop and turns every bulb off!`,
        principles: [
          {
            id: 'p-g4-sci-circuits-loop',
            title: 'Open vs. Closed Circuits & Switches',
            standard: '4-PS3-2 / 4-PS3-4',
            summary: 'Identify why an unbroken closed loop is required for current flow and predict switch behavior.',
            bank: G4_SCIENCE_BANKS.circuits,
          },
        ],
      },
      {
        id: 'g4-sci-u2-l3',
        unitId: 'g4-sci-u2',
        title: 'Lesson 3: Parallel Circuits, Batteries & Engineering Design',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 1.12',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 1.11–1.12: Circuit Engineering',
        videoUrl: CK12_G4_CIRCUITS,
        videoTitle: 'CK-12: Designing Safe Circuits & Chemical Batteries',
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Parallel Circuit', definition: 'A circuit with multiple separate branches so each device stays lit even if another branch opens.' },
          { term: 'Battery', definition: 'A sealed device containing chemicals that convert stored chemical energy into electrical energy.' },
          { term: 'Short Circuit', definition: 'An unintended low-resistance path that bypasses the load and can overheat wires dangerously.' },
        ],
        reading: `Picture your home kitchen if every appliance shared one single-file series circuit. Whenever you switched off the bedroom lamp, the refrigerator, ceiling fan, and microwave would shut down at the same time! Fortunately, engineers wire homes and schools using parallel circuits. Instead of forcing current through every light in one single line, a parallel circuit splits into separate side-by-side branches. Each lamp or outlet gets its own loop back to the power panel, so turning off one bulb leaves every other light glowing brightly.

Inside flashlights, remotes, and phones, chemical batteries power our portable circuits. A dry-cell battery stores chemical energy in a paste inside a metal cylinder. When you connect both the positive terminal and the negative terminal into a closed loop, chemical reactions inside push electrons out of the negative end, through the circuit wire, and back to the positive end until the chemicals finish reacting.

Safe electrical engineering also prevents short circuits. If bare wires touch each other directly before reaching the light bulb, current rushes along the shortcut so rapidly that wires can grow dangerously hot and spark. Circuit breakers, fuses, and rubber wire coatings stand guard inside modern buildings to cut power automatically if a short circuit ever occurs.`,
        principles: [
          {
            id: 'p-g4-sci-circuits-design',
            title: 'Parallel Circuits & Electrical Safety',
            standard: '4-PS3-4',
            summary: 'Compare parallel and series loops and apply circuit engineering rules safely.',
            bank: G4_SCIENCE_BANKS.circuits,
          },
        ],
      },
      {
        id: 'g4-sci-u2-test',
        unitId: 'g4-sci-u2',
        title: 'Unit 2 Exam: Electricity & Circuits',
        kind: 'unit_test',
        estimatedMinutes: 18,
        readerRef: 'FlexBook Unit 2 Assessment',
        videoUrl: CK12_G4_CIRCUITS,
        videoTitle: 'CK-12 Unit 2 Exam: Electricity & Circuits',
        attribution: CK12_G4_ATTR,
        questionCount: 8,
        reading: `Unit 2 assessment covering electric charge, current, conductors vs. insulators, open and closed circuits, series vs. parallel pathways, and chemical energy in batteries.`,
        principles: [
          {
            id: 'p-g4-sci-u2-test-c',
            title: 'Electricity & Circuit Mastery',
            standard: '4-PS3-2 / 4-PS3-4',
            summary: 'Demonstrate full understanding of electric circuits and conductors.',
            bank: G4_SCIENCE_BANKS.circuits,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 3: EARTH SCIENCE — EARTH'S SURFACE, WEATHERING & FOSSILS (CK-12 FlexBook Unit 2)
  // =========================================================================
  {
    id: 'g4-sci-u3',
    title: "Unit 3: Earth Science — Earth's Surface, Erosion & Fossils",
    standards: ['4-ESS1-1', '4-ESS2-1', '4-ESS2-2', '4-ESS3-2'],
    lessons: [
      {
        id: 'g4-sci-u3-l1',
        unitId: 'g4-sci-u3',
        title: "Lesson 1: Earth's Surface Landforms & Topographic Maps",
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 2.1',
        estimatedMinutes: 15,
        readerRef: "FlexBook Section 2.1: Studying Earth's Surface",
        videoUrl: CK12_G4_SURFACE,
        videoTitle: "CK-12: Introduction to Earth's Surface",
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Landform', definition: 'A natural physical feature of Earth’s surface, such as a mountain, plateau, canyon, or plain.' },
          { term: 'Elevation', definition: 'How high a landform rises above mean sea level.' },
          { term: 'Topographic Map', definition: 'A special map that uses curved contour lines to show elevation, hills, and valleys.' },
        ],
        reading: `Seen from an airplane window high above North America, Earth’s solid crust looks like an enormous patchwork quilt of jagged snow-capped mountain ranges, flat grassy plains, winding river valleys, and deep ocean trenches along the coasts. Geologists study these landforms to discover how Earth’s outer surface is shaped by heat deep inside the planet and by weather on top.

Every landform can be described by its elevation—its vertical height above sea level—and its relief, which compares the highest hilltops to the lowest valleys nearby. Flat interior plains like the American Midwest have low relief, while tall rocky peaks rising steeply above deep canyons have high relief. Across the seafloor beneath the oceans, Earth hides even more dramatic landforms, including underwater mountain chains called mid-ocean ridges and deep ocean trenches deeper than Mount Everest is tall.

Mapmakers record all these heights using topographic maps. Unlike ordinary road maps that look flat, a topographic map draws looping contour lines. Every point along a single contour line sits at the exact same elevation. When contour lines crowd closely together, hikers know they face a steep cliff or climb; when contour lines spread far apart, the land slopes gently across a wide valley.`,
        principles: [
          {
            id: 'p-g4-sci-surface',
            title: 'Landform Patterns & Maps',
            standard: '4-ESS2-2',
            summary: 'Interpret mountain, trench, and valley patterns on Earth’s continents and ocean floors.',
            bank: G4_SCIENCE_BANKS.weathering,
          },
        ],
      },
      {
        id: 'g4-sci-u3-l2',
        unitId: 'g4-sci-u3',
        title: 'Lesson 2: Weathering — Breaking Rock Into Soil',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 2.5',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 2.5: Weathering & Soil Formation',
        videoUrl: CK12_G4_WEATHERING,
        videoTitle: 'CK-12: Weathering & Soil Formation',
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Weathering', definition: 'The slow breaking apart or dissolving of solid rock on Earth’s surface into smaller fragments.' },
          { term: 'Ice Wedging', definition: 'Mechanical weathering where water freezes and expands inside rock cracks, splitting stone apart.' },
          { term: 'Sediment', definition: 'Tiny pieces of broken rock, sand, gravel, and silt created by weathering.' },
        ],
        reading: `Solid granite boulders look permanent and unbreakable, yet over centuries even towering mountains slowly crumble into sand, pebbles, and fertile soil. Geologists call the slow breakdown of rock right where it sits weathering. Weathering works patiently around the clock using both physical force (mechanical weathering) and chemical reactions (chemical weathering).

Mechanical weathering cracks rock into smaller pieces without changing what the minerals are made of. One powerful example is ice wedging. During autumn days, rainwater trickles deep into thin cracks inside mountain ledges. At night when temperatures plunge below freezing, that water turns to ice and expands outward like a tiny hydraulic jack, prying the crack wider. After hundreds of freeze-thaw cycles, huge chunks of stone split cleanly away! Growing tree roots exert similar outward pressure as their woody roots thicken inside rock crevices.

Chemical weathering actually changes the minerals inside the rock itself. Rainwater absorbs small amounts of carbon dioxide from the air, turning into a weak natural acid. Over thousands of years, mildly acidic rainwater dissolves underground limestone into dramatic caverns and softens hard feldspar grains into slippery clay. Over time, weathered mineral sediment mixes with decaying fallen leaves and organic humus to build rich topsoil that feeds forests and farms.`,
        principles: [
          {
            id: 'p-g4-sci-weathering',
            title: 'Mechanical & Chemical Weathering',
            standard: '4-ESS2-1',
            summary: 'Explain how ice wedging, tree roots, water, and wind break rock down into sediment.',
            bank: G4_SCIENCE_BANKS.weathering,
          },
        ],
      },
      {
        id: 'g4-sci-u3-l3',
        unitId: 'g4-sci-u3',
        title: 'Lesson 3: Erosion & Deposition by Water, Ice & Gravity',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 2.6–2.8',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 2.8: Erosion & Deposition',
        videoUrl: CK12_G4_EROSION,
        videoTitle: 'CK-12: Erosion & Deposition by Gravity, Water & Ice',
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Erosion', definition: 'The pickup and transport of weathered rock, soil, and sand from one place to another.' },
          { term: 'Deposition', definition: 'The dropping or settling of carried sediment in a new location when wind, water, or ice slows down.' },
          { term: 'Delta', definition: 'A fan-shaped landform of rich mud and sand deposited where a river slows down entering an ocean or lake.' },
        ],
        reading: `Once weathering cracks solid boulders into loose pebbles and grains of sand, nature’s movers get to work. Erosion is the movement of weathered sediment from one location to another by running water, blowing wind, creeping glaciers, or the downhill pull of gravity. Scientists use a quick memory phrase to keep them straight: weathering breaks it, erosion takes it, and deposition drops it!

Moving water is Earth’s champion sculptor. Fast-flowing mountain rivers tumble smooth pebbles downstream and carve steep V-shaped canyons over millions of years—just as the Colorado River carved the Grand Canyon. Along sandy coastlines, crashing ocean waves carry beach sand along the shore, while dry desert winds blow light dust and pile sand into shifting dunes. During cold Ice Ages, massive sheets of glacier ice slid slowly across continents, gouging out wide U-shaped valleys and scooping great lake basins like frozen bulldozers.

Eventually every moving agent slows down and drops its heavy load in a process called deposition. Where a muddy river widens and meets calm ocean water, its current loses speed and drops fertile silt at the river mouth, gradually building a broad triangle-shaped delta. Understanding weathering, erosion, and deposition helps communities plant beach grasses, build sturdy levees, and keep hillside topsoil from washing away during heavy rainstorms.`,
        principles: [
          {
            id: 'p-g4-sci-erosion',
            title: 'Erosion Agents & Landform Deposition',
            standard: '4-ESS2-1 / 4-ESS3-2',
            summary: 'Distinguish weathering, erosion, and deposition, and describe engineering steps to reduce storm erosion.',
            bank: G4_SCIENCE_BANKS.weathering,
          },
          {
            id: 'p-g4-sci-hazards',
            title: 'Natural Hazards & Engineering',
            standard: '4-ESS3-2',
            summary: 'Evaluate solutions like levees, sea walls, and anchored buildings that reduce natural hazard damage.',
            bank: G4_SCIENCE_BANKS.naturalHazards,
          },
        ],
      },
      {
        id: 'g4-sci-u3-l4',
        unitId: 'g4-sci-u3',
        title: 'Lesson 4: Rock Layers, Fossils & Past Environments',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 2.3–2.4',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 2.4: Fossils & Rock Evidence',
        videoUrl: CK12_G4_FOSSILS,
        videoTitle: 'CK-12: Fossils & Reading Rock Strata',
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Sedimentary Rock', definition: 'Layered rock formed over time as deposited mud, sand, and shells get squeezed and cemented together.' },
          { term: 'Fossil', definition: 'The preserved trace, imprint, or mineralized remains of an ancient plant or animal in rock.' },
          { term: 'Rock Strata', definition: 'Distinct horizontal layers of rock stacked like pages in a natural history book.' },
        ],
        reading: `High in the dry limestone cliffs of Colorado or Ohio, hikers sometimes crack open a gray stone and spot a perfectly preserved ancient seashell or fern leaf. How could sea creatures end up hundreds of miles away from the nearest ocean, locked inside solid rock? Fossils and layered sedimentary rocks act like Earth’s giant history book, letting scientists read how landscapes and living communities changed across deep time.

Sedimentary rocks form as water and wind deposit layer after layer of mud, silt, sand, or tiny marine shells in lakes and shallow seas. Over thousands and millions of years, weight from newer layers above squeezes the buried grains tightly together until natural minerals cement them into stone. Because each new layer settles on top of older mud beneath it, undisturbed rock strata always place the oldest layers at the bottom and the youngest layers near the top.

When a clam, fish, or leaf sinks quickly into soft mud before decaying, minerals slowly replace its hard parts or leave a crisp stone impression called a fossil. Paleontologists study fossils in each rock layer to reconstruct lost worlds. Finding fossilized shark teeth and coral reefs inside desert rock proves an ancient warm ocean once flooded that continent. Discovering ancient tree bark above a layer of seashell fossils shows the sea eventually retreated and dry forests grew in its place!`,
        principles: [
          {
            id: 'p-g4-sci-fossils',
            title: 'Fossils, Rock Strata & Past Environments',
            standard: '4-ESS1-1',
            summary: 'Use patterns in rock formations and fossils to infer changes in Earth landscapes over time.',
            bank: G4_SCIENCE_BANKS.fossils,
          },
        ],
      },
      {
        id: 'g4-sci-u3-rev',
        unitId: 'g4-sci-u3',
        title: 'Unit 3 Checkpoint Review: Earth Science',
        kind: 'lesson_review',
        estimatedMinutes: 12,
        readerRef: 'FlexBook Unit 2 Review',
        videoUrl: CK12_G4_SURFACE,
        videoTitle: "CK-12 Earth Science Unit Review",
        attribution: CK12_G4_ATTR,
        reading: `Review topographic contour lines, ice wedging, erosion by water/wind/glaciers, sediment deposition in deltas, undisturbed sedimentary rock layers, and what marine or leaf fossils reveal about past environments.`,
        principles: [
          {
            id: 'p-g4-sci-u3-rev-we',
            title: 'Weathering & Erosion Review',
            standard: '4-ESS2-1',
            summary: 'Contrast rock weathering, transport by erosion, and deposition.',
            bank: G4_SCIENCE_BANKS.weathering,
          },
          {
            id: 'p-g4-sci-u3-rev-fo',
            title: 'Strata & Fossils Review',
            standard: '4-ESS1-1',
            summary: 'Determine relative layer ages and ancient environments from fossils.',
            bank: G4_SCIENCE_BANKS.fossils,
          },
        ],
      },
      {
        id: 'g4-sci-u3-test',
        unitId: 'g4-sci-u3',
        title: "Unit 3 Exam: Earth's Surface, Erosion & Fossils",
        kind: 'unit_test',
        estimatedMinutes: 18,
        readerRef: 'FlexBook Unit 2 Assessment',
        videoUrl: CK12_G4_SURFACE,
        videoTitle: 'CK-12 Unit 3 Exam: Earth Science',
        attribution: CK12_G4_ATTR,
        questionCount: 8,
        reading: `Comprehensive Grade 4 Earth Science assessment covering landforms, topographic maps, mechanical and chemical weathering, erosion, deltas, rock strata age ordering, fossils, and natural hazard engineering.`,
        principles: [
          {
            id: 'p-g4-sci-u3-t1',
            title: 'Landforms & Erosion Mastery',
            standard: '4-ESS2-1 / 4-ESS2-2',
            summary: 'Demonstrate mastery of surface changes and maps.',
            bank: G4_SCIENCE_BANKS.weathering,
          },
          {
            id: 'p-g4-sci-u3-t2',
            title: 'Fossils & Earth History Mastery',
            standard: '4-ESS1-1',
            summary: 'Demonstrate mastery of strata and fossil evidence.',
            bank: G4_SCIENCE_BANKS.fossils,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 4: LIFE SCIENCE — PLANT STRUCTURES, ANIMAL SENSES & BODY SYSTEMS (CK-12 FlexBook Unit 3)
  // =========================================================================
  {
    id: 'g4-sci-u4',
    title: 'Unit 4: Life Science — Plants, Senses & Body Systems',
    standards: ['4-LS1-1', '4-LS1-2'],
    lessons: [
      {
        id: 'g4-sci-u4-l1',
        unitId: 'g4-sci-u4',
        title: 'Lesson 1: Plant Structures, Roots, Stems & Leaves',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 3.1',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 3.0–3.1: Plant Structures',
        videoUrl: CK12_G4_LIFE,
        videoTitle: 'CK-12: Plant Structures & Survival Functions',
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Xylem', definition: 'Tiny plant tubes inside stems that carry water and minerals upward from roots to leaves.' },
          { term: 'Stomata', definition: 'Microscopic pores on leaves that open to take in carbon dioxide gas and release oxygen.' },
          { term: 'Pollination', definition: 'The transfer of pollen from the male part of a flower to the female part so seeds can grow.' },
        ],
        reading: `Plants cannot walk to a grocery store when they are hungry or step inside when a summer thunderstorm arrives. Instead, every green plant relies on a specialized toolkit of external and internal structures working together to keep it anchored, fed, hydrated, and able to reproduce. Each organ in a flowering plant performs a specific life-supporting job.

Beneath the soil, a branching network of roots anchors the plant firmly against fierce winds while drinking up water and dissolved minerals from moist dirt. That water travels upward through a sturdy stem packed with tiny hollow drinking tubes called xylem, reaching sunlit green leaves at the crown. Flat broad leaves act like solar-powered kitchens: inside green cells, chlorophyll traps sunlight and combines water with carbon dioxide gas drawn through microscopic leaf pores called stomata to cook sugary food and release fresh oxygen gas.

Flowering plants also grow bright blossoms and tough protective fruits to pass life to the next generation. Sweet nectar and colorful petals attract bees, hummingbirds, and butterflies that accidentally dust pollen grains from one flower onto another. Once fertilized, the flower transforms into a seed-holding fruit or pod. Whether a spiky cactus storing water inside thick waxy stems in the desert or an oak tree dropping acorns for squirrels to bury, every plant structure is built to help the organism survive and grow in its habitat.`,
        principles: [
          {
            id: 'p-g4-sci-plants',
            title: 'Plant Organs & Survival Functions',
            standard: '4-LS1-1',
            summary: 'Explain how roots, stems, xylem, leaves, flowers, and bark support plant survival, growth, and reproduction.',
            bank: G4_SCIENCE_BANKS.plants,
          },
        ],
      },
      {
        id: 'g4-sci-u4-l2',
        unitId: 'g4-sci-u4',
        title: 'Lesson 2: Animal Senses & the Nervous System',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 3.2',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 3.2: Nervous System',
        videoUrl: CK12_G4_NERVOUS,
        videoTitle: 'CK-12: Nervous System & Sensory Processing',
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Sensory Receptor', definition: 'A specialized nerve ending in eyes, ears, skin, nose, or tongue that detects a change in the surroundings.' },
          { term: 'Nervous System', definition: 'The brain, spinal cord, and network of nerves that receive sensory clues and guide fast body responses.' },
          { term: 'Stimulus', definition: 'A sound, sight, smell, touch, or temperature change that triggers an animal to respond.' },
        ],
        reading: `Imagine a bright orange monarch butterfly resting on a warm milkweed leaf when a hungry bird’s shadow sweeps suddenly overhead. In a fraction of a second, the butterfly snaps its wings open and flutters out of reach. How did its body coordinate that lightning-fast escape? Animals survive dangerous moments thanks to specialized sensory receptors linked directly to their nervous system.

Animals gather constant updates about their surroundings using external sensory organs: eyes detect reflected light, ears catch sound vibrations, noses sniff chemical odors in the breeze, tongues sample flavors, and skin receptors feel pressure, sharpness, or heat. Some animals boast remarkable extra adaptations, such as bats navigating pitch-black caves with sound echoes (echolocation) or owls rotating their heads nearly full circle to pinpoint tiny mice rustling under winter snow.

Whenever a stimulus—like a loud clap or a hot stove lid—triggers a sensory receptor, electrical signals zip along thin nerve fibers straight to the spinal cord and brain. Inside the brain, memories and instincts evaluate what that clue means and immediately fire return instructions down motor nerves to muscles. In sudden danger, your spinal cord can even trigger an automatic reflex—pulling your hand away from a sharp cactus thorn in a split second before you even finish thinking about what poked you!`,
        principles: [
          {
            id: 'p-g4-sci-senses',
            title: 'Sensory Receptors, Brain & Behavior',
            standard: '4-LS1-2',
            summary: 'Trace how animals sense a stimulus, process it in the nervous system, and respond with survival behaviors.',
            bank: G4_SCIENCE_BANKS.animalSenses,
          },
        ],
      },
      {
        id: 'g4-sci-u4-l3',
        unitId: 'g4-sci-u4',
        title: 'Lesson 3: Skeletal, Muscular & Digestive Systems',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 3.5–3.7',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Section 3.7: The Skeletal System & Body Support',
        videoUrl: CK12_G4_SKELETAL,
        videoTitle: 'CK-12: Skeletal, Muscular & Digestive Systems',
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Skeletal System', definition: 'The strong inner framework of living bones and joints that supports the body and shields delicate organs.' },
          { term: 'Joint', definition: 'A flexible meeting place where two or more bones connect to allow bending or turning.' },
          { term: 'Digestion', definition: 'The physical and chemical breakdown of food into tiny nutrients the bloodstream can absorb.' },
        ],
        reading: `Just as a tall skyscraper relies on sturdy steel beams underneath its concrete and glass walls, complex animals depend on internal organ systems that support weight, power movement, and extract fuel from meals. Inside human beings and other vertebrates (animals with backbones), the skeletal system, muscular system, and digestive system team up seamlessly every second.

Your skeleton contains 206 living bones connected by movable joints such as hinges at your knees and ball-and-socket joints at your shoulders. Bones give your body upright shape and protect fragile soft organs: your hard curved skull guards your brain, while your arched ribcage forms a protective cage around your heart and lungs. Attached tightly to bones by tough tendons are over 600 skeletal muscles. Because muscle fibers can only pull when they contract—never push—pairs of muscles work on opposite sides of a joint to bend and straighten your arms and legs.

Running all those muscles requires steady chemical fuel provided by the digestive system. Digestion starts the moment your teeth chew crackers and saliva softens starches in your mouth. Swallowed food slides down the esophagus into the muscular stomach, where digestive acids and enzymes churn lunch into a soupy liquid. Next, inside the long coiled small intestine, tiny dissolved nutrients pass through thin walls straight into the bloodstream to nourish cells from head to toe.`,
        principles: [
          {
            id: 'p-g4-sci-body-skel',
            title: 'Skeleton, Muscles & Digestive Fuel',
            standard: '4-LS1-1',
            summary: 'Describe how bones, muscles, and digestive organs cooperate for support, motion, and nutrient intake.',
            bank: G4_SCIENCE_BANKS.bodySystems,
          },
        ],
      },
      {
        id: 'g4-sci-u4-l4',
        unitId: 'g4-sci-u4',
        title: 'Lesson 4: Breathing, Circulation & Skin Protection',
        kind: 'lesson',
        partOf: 'CK-12 FlexBook 3.3–3.6',
        estimatedMinutes: 15,
        readerRef: 'FlexBook Unit 3: Respiratory, Cardiovascular & Integumentary',
        videoUrl: CK12_G4_LIFE,
        videoTitle: 'CK-12: Lungs, Heart, Blood & Protective Skin',
        attribution: CK12_G4_ATTR,
        keyVocabulary: [
          { term: 'Respiratory System', definition: 'The airways and lungs that bring oxygen into the body and remove waste carbon dioxide gas.' },
          { term: 'Cardiovascular System', definition: 'The heart and branching blood vessels that pump oxygen and nutrients throughout the body.' },
          { term: 'Integumentary System', definition: 'The outer protective covering of skin, hair, and nails that guards against germs and injury.' },
        ],
        reading: `Sprint fast across a playground for thirty seconds and notice two immediate changes inside your chest: your breathing speeds up and your heart begins thumping rapidly against your ribs. Those two changes highlight how closely your respiratory system and cardiovascular system work together whenever working muscles need extra oxygen!

Every breath you inhale draws oxygen gas down your windpipe (trachea) into two spongy pink lungs tucked safely inside your chest. Inside the lungs, millions of microscopic air sacs pass oxygen across paper-thin walls straight into flowing blood while picking up waste carbon dioxide gas so you can breathe it right back out. Right next to the lungs sits your tirelessly beating heart—a muscular four-chambered pump roughly the size of your fist. Through strong highways of arteries, capillaries, and veins, your heart circulates oxygen-rich blood and digested nutrients to every fingertip and brain cell, beating around 100,000 times a day!

Shielding all these internal organs from scratches, harmful bacteria, and water loss is your integumentary system—your outer skin, hair, and fingernails. Skin is actually the largest organ on the entire human body. Tough outer skin cells seal germs out like waterproof armor, while tiny sweat glands release cooling moisture whenever you get overheated during warm summer play.`,
        principles: [
          {
            id: 'p-g4-sci-body-resp',
            title: 'Lungs, Heart & Protective Skin Systems',
            standard: '4-LS1-1',
            summary: 'Explain how the respiratory, cardiovascular, and skin systems supply oxygen and protect the organism.',
            bank: G4_SCIENCE_BANKS.bodySystems,
          },
        ],
      },
      {
        id: 'g4-sci-u4-test',
        unitId: 'g4-sci-u4',
        title: 'Unit 4 Exam: Life Science — Plants, Senses & Body Systems',
        kind: 'unit_test',
        estimatedMinutes: 18,
        readerRef: 'FlexBook Unit 3 Assessment',
        videoUrl: CK12_G4_LIFE,
        videoTitle: 'CK-12 Unit 4 Exam: Life Science',
        attribution: CK12_G4_ATTR,
        questionCount: 8,
        reading: `Comprehensive Grade 4 Life Science exam covering plant roots, xylem, stomata, flower pollination, animal sensory receptors, nervous reflexes, bones/muscles, digestion, heart and lungs, and skin.`,
        principles: [
          {
            id: 'p-g4-sci-u4-t1',
            title: 'Plant & Sensory Systems',
            standard: '4-LS1-1 / 4-LS1-2',
            summary: 'Synthesize plant survival anatomy and animal nervous responses.',
            bank: G4_SCIENCE_BANKS.plants,
          },
          {
            id: 'p-g4-sci-u4-t2',
            title: 'Human & Animal Body Systems',
            standard: '4-LS1-1',
            summary: 'Synthesize skeletal, digestive, respiratory, circulatory, and skin systems.',
            bank: G4_SCIENCE_BANKS.bodySystems,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 5: OPTIONAL OHIO EXTENSION — OHIO GEOLOGY & LANDFORMS
  // =========================================================================
  {
    id: 'g4-sci-u5',
    title: 'Unit 5: Ohio State Extension — Ohio Geology & Landforms',
    isOhioExtension: true,
    standards: ['OH.4.ESS.1', 'OH.4.ESS.2'],
    lessons: [
      {
        id: 'g4-sci-u5-l1',
        unitId: 'g4-sci-u5',
        title: 'Ohio Ancient Seas and Isotelus Trilobite',
        isOhioExtension: true,
        estimatedMinutes: 10,
        readerRef: 'ODNR Ohio Geological Survey',
        videoUrl: 'https://ohiodnr.gov/discover-and-learn/safety-conservation/about-odnr/geologic-survey/educational-resources/isotelus-fossil',
        videoTitle: 'Ohio State Fossil: Isotelus Trilobite',
        attribution: 'Adapted from Ohio Department of Natural Resources (ODNR) Geological Survey.',
        keyVocabulary: [
          { term: 'Isotelus', definition: 'A giant fossilized sea arthropod (trilobite) named Ohio’s official state invertebrate fossil.' },
          { term: 'Limestone', definition: 'Sedimentary rock made largely from ancient calcium-rich sea shells and corals.' },
        ],
        reading: `Long before forests, farms, and highways covered the Midwest, the land we call Ohio rested near Earth’s equator at the bottom of a warm, shallow tropical sea! Hundreds of millions of years ago during the Ordovician Period, ancient marine creatures swam above thick layers of seafloor mud and crushed seashells that slowly pressed into Ohio’s famous gray limestone bedrock.

One of the largest ocean arthropods crawling across that ancient Ohio seafloor was Isotelus, a giant trilobite growing up to two feet long. Trilobites were armored invertebrates with segmented bodies divided into three long lobes, somewhat like modern horseshoe crabs. Because Ohio bedrock holds exceptionally complete specimens near Dayton and Cincinnati, Ohio lawmakers designated Isotelus the official state invertebrate fossil!

Geologists and students studying southwestern Ohio road cuts and creek beds can still uncover brachiopod shells, horn corals, and trilobite tails preserved inside limestone slabs—clear evidence showing how drastically climate, sea level, and ecosystems changed in Ohio across deep geological time.`,
        principles: [
          {
            id: 'p-g4-sci-ohio-fossil',
            title: 'Ohio Marine Fossil Heritage',
            standard: 'OH.4.ESS.1',
            summary: 'Explain how ancient seas created Ohio rich limestone and trilobite fossil record.',
            bank: G4_SCIENCE_BANKS.ohioGeology,
          },
        ],
      },
      {
        id: 'g4-sci-u5-l2',
        unitId: 'g4-sci-u5',
        title: 'Glacial Till Plains & Kelleys Island Glacial Grooves',
        isOhioExtension: true,
        estimatedMinutes: 10,
        readerRef: 'ODNR Glacial Geology of Ohio',
        videoUrl: 'https://ohiodnr.gov/discover-and-learn/safety-conservation/about-ODNR/geologic-survey/glacial-geology/evidence-of-glaciers',
        videoTitle: 'ODNR: Glaciers & Lake Erie Bedrock Grooves',
        attribution: 'Adapted from Ohio Department of Natural Resources (ODNR) Glacial Geology.',
        keyVocabulary: [
          { term: 'Glacial Till', definition: 'Unsorted mixture of clay, sand, gravel, and boulders dropped by melting glaciers.' },
          { term: 'Glacial Grooves', definition: 'Deep parallel troughs carved into solid bedrock by rocks embedded in moving glacier ice.' },
          { term: 'Unglaciated Plateau', definition: 'Steep hilly southeastern Ohio region where Ice Age glaciers stopped short.' },
        ],
        reading: `Roughly 20,000 years ago during the last Ice Age, towering walls of continental glacier ice over a mile thick pushed southward out of Canada across two-thirds of Ohio. As the heavy ice slowly advanced and later melted, it reshaped Ohio into two dramatically different landscapes.

Across western and northern Ohio, grinding ice bulldozed old hilltops flat, scooped out the deep bedrock basin that filled with meltwater to become Lake Erie, and left behind a blanket of nutrient-rich soil mixture called glacial till—creating today’s flat fertile farmlands. On Kelleys Island in Lake Erie, moving ice dragged hard northern granite stones embedded in its base across soft Columbus limestone, gouging out giant 400-foot-long glacial grooves you can walk beside today!

Meanwhile, southeastern Ohio was spared by the ice sheet. Because glaciers stopped along a diagonal line near Chillicothe and Zanesville, the unglaciated Allegheny Plateau kept its steep sandstone ridges, deep winding valleys, and towering Hocking Hills waterfalls.`,
        principles: [
          {
            id: 'p-g4-sci-ohio-till',
            title: 'Glaciated vs. Unglaciated Ohio Landforms',
            standard: 'OH.4.ESS.1 / OH.4.ESS.2',
            summary: 'Contrast Ohio’s flat glacial till plains and Lake Erie grooves with the unglaciated southeastern hills.',
            bank: G4_SCIENCE_BANKS.ohioGeology,
          },
        ],
      },
      {
        id: 'g4-sci-u5-test',
        unitId: 'g4-sci-u5',
        title: 'Unit 5 Exam: Ohio Geology & Landforms',
        kind: 'unit_test',
        isOhioExtension: true,
        estimatedMinutes: 12,
        readerRef: 'ODNR Ohio Geology Assessment',
        videoUrl: 'https://ohiodnr.gov/glacialgeology',
        videoTitle: 'Ohio Geology Exam Review',
        attribution: 'Adapted from Ohio Department of Natural Resources (ODNR).',
        reading: `Review Ohio’s ancient warm tropical sea fossils (Isotelus trilobites and corals), glacial till plains, Kelleys Island glacial grooves, Lake Erie basin formation, and the unglaciated Allegheny Plateau.`,
        principles: [
          {
            id: 'p-g4-sci-ohio-test',
            title: 'Ohio Geological History',
            standard: 'OH.4.ESS.1',
            summary: 'Synthesize marine fossils and Ice Age glacial changes across Ohio regions.',
            bank: G4_SCIENCE_BANKS.ohioGeology,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 6: EXPLORE SCIENCE THROUGH SIMULATIONS & LABS (Enrichment, Unlocked)
  // =========================================================================
  {
    id: 'g4-sci-u6',
    title: 'Unit 6: Explore Science Through Simulations & Labs',
    kind: 'explore',
    standards: ['4-PS3-2', '4-PS4-1', '4-ESS2-1', '4-ESS1-1'],
    exploreItems: [
      {
        id: 'g4-sci-exp-phet-circuit',
        title: 'PhET Simulation: Circuit Construction Kit DC',
        type: 'simulation',
        estimatedMinutes: 20,
        url: 'https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc',
        description: 'Drag batteries, light bulbs, switches, and wires to build functional series and parallel circuits interactively.',
        steps: [
          'Build a simple circuit with 1 battery, 2 wires, and 1 light bulb.',
          'Add a switch and observe the flow of blue electrons starting and stopping.',
          'Test mystery grab-bag items (paperclip, eraser, dollar bill, penny) to identify conductors and insulators.',
        ],
        reflectionPrompt: 'Why does a paperclip allow electrons to flow through while a rubber eraser stops them completely?',
      },
      {
        id: 'g4-sci-exp-phet-wave',
        title: 'PhET Simulation: Wave on a String',
        type: 'simulation',
        estimatedMinutes: 15,
        url: 'https://phet.colorado.edu/en/simulations/wave-on-a-string',
        description: 'Wiggle a wrench or oscillate automatically to observe how wave amplitude and frequency change wave energy.',
        steps: [
          'Select Oscillate mode with No End.',
          'Increase the Amplitude slider from 0.5 cm to 1.25 cm and notice the crest height.',
          'Change the Damping slider to observe how waves gradually lose energy through matter.',
        ],
        reflectionPrompt: 'What happens to the height of the string waves when you increase the amplitude setting?',
      },
      {
        id: 'g4-sci-exp-kitchen-stream',
        title: 'Kitchen Science Lab: Baking Pan Stream Table',
        type: 'hands_on',
        estimatedMinutes: 25,
        description: 'Model river erosion, sediment transport, and delta deposition using sand, gravel, water, and an angled baking sheet.',
        materials: ['Rimmed baking sheet', 'Sand and soil mix', 'Small cup with hole in bottom', 'Water', 'Book to prop sheet'],
        steps: [
          'Spread a 2-inch layer of moist sand and soil at the top half of the propped baking sheet.',
          'Slowly pour water from the top cup to simulate a gentle rainstorm.',
          'Observe small channels forming as running water erodes sand particles.',
          'Watch where sediments settle at the bottom of the tray to form a tiny fan delta.',
        ],
        reflectionPrompt: 'Where did the largest grains of gravel settle compared to the fine particles of sand and mud?',
      },
      {
        id: 'g4-sci-exp-fossil-mold',
        title: 'Hands-On Investigation: Clay Fossil Cast & Mold',
        type: 'hands_on',
        estimatedMinutes: 25,
        description: 'Recreate the fossilization process by pressing shells or leaves into modeling clay and filling the mold with plaster.',
        materials: ['Modeling clay or playdough', 'Seashells, plastic toy dinosaur, or firm leaves', 'Plaster of Paris or school glue', 'Water and paper cup'],
        steps: [
          'Flatten a ball of clay into a smooth 1-inch thick patty.',
          'Press a seashell firmly into the clay to create an imprint mold, then carefully remove it.',
          'Mix plaster with water and spoon it into the mold indentation.',
          'Let dry for 2 hours, then peel away the clay to reveal your cast fossil.',
        ],
        reflectionPrompt: 'What is the difference between the indented mold left in the clay and the 3D cast made from plaster?',
      },
    ],
    lessons: [],
  },

  // =========================================================================
  // UNIT 7: TEACHER RESOURCES & PACING (Parent / Instructor Portal)
  // =========================================================================
  {
    id: 'g4-sci-u7',
    title: 'Unit 7: Teacher Resources & Pacing',
    kind: 'teacher_resources',
    standards: ['NGSS-4-PS3', 'NGSS-4-PS4', 'NGSS-4-ESS1', 'NGSS-4-ESS2', 'NGSS-4-LS1', 'OH-4-ESS'],
    lessons: [],
    resources: [
      {
        id: 'g4-sci-res-pacing',
        title: 'Grade 4 CK-12 FlexBook 36-Week Pacing Guide',
        kind: 'pacing_guide',
        description: 'Recommended weekly lesson schedule aligned to CK-12 Fourth Grade Science FlexBook 2.0.',
        body: `### Grade 4 Science (CK-12 FlexBook) 36-Week Pacing Guide
- **Weeks 1–9**: Unit 1 — Physical Science: Energy, Speed, Collisions, Sound & Light Waves (FlexBook 1.1–1.7)
- **Weeks 10–15**: Unit 2 — Physical Science: Electric Charge, Conductors & Parallel Circuits (FlexBook 1.8–1.12)
- **Weeks 16–24**: Unit 3 — Earth Science: Topographic Maps, Weathering, Erosion, Strata & Fossils (FlexBook 2.1–2.8)
- **Weeks 25–32**: Unit 4 — Life Science: Plant Anatomy, Animal Senses, Nervous, Skeletal, Digestive, Respiratory & Skin Systems (FlexBook 3.0–3.7)
- **Weeks 33–36**: Unit 5 (Optional Ohio Geology & Landforms Extension) + PhET Simulation Labs.`,
      },
      {
        id: 'g4-sci-res-standards',
        title: 'NGSS & CK-12 FlexBook Alignment Crosswalk',
        kind: 'standards_map',
        description: 'Alignment between CK-12 Fourth Grade Science sections, NGSS 4th Grade Performance Expectations, and optional Ohio Geology.',
        body: `| App Unit | CK-12 FlexBook Reference | Standards |
|---|---|---|
| Unit 1 | Physical Science 1.1–1.7 | 4-PS3-1, 4-PS3-2, 4-PS3-3, 4-PS4-1, 4-PS4-2 |
| Unit 2 | Physical Science 1.8–1.12 | 4-PS3-2, 4-PS3-4 |
| Unit 3 | Earth Science 2.1–2.8 | 4-ESS1-1, 4-ESS2-1, 4-ESS2-2, 4-ESS3-2 |
| Unit 4 | Life Science 3.0–3.7 | 4-LS1-1, 4-LS1-2 |
| Unit 5 | ODNR Geologic Survey (Optional) | OH.4.ESS.1, OH.4.ESS.2 |`,
      },
    ],
  },
]
