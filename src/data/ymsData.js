export const CONTACT = {
  company: 'A1 Infra Developers',
  project: 'YMS Residency',
  address: '#28/5/37/3, 2nd Floor, Near Pawan Gas, R.T.O. Office Road, Anantapur, Andhra Pradesh',
  whatsappDigits: '' // Set e.g. '919848012345' to launch WhatsApp directly on submit
};

export const VILLAS = [
  {
    id: 'row',
    index: '01',
    label: 'Community Streetscape',
    title: 'Nine independent villas, designed as one landmark street.',
    subtitle:
      'Wooden-soffit balconies, toughened glass railings, vertical timber fins, and cascading planters facing a 30-foot wide road.',
    image: '/assets/row-villas-4k.jpg',
    caption: 'YMS Residency — Community Streetscape',
    highlights: [
      { k: 'Community', v: '9 Independent Villas' },
      { k: 'Location', v: 'Commercial Zone, Anantapur' },
      { k: 'Financing', v: 'Bank Loan Available' }
    ]
  },
  {
    id: 'east',
    index: '02',
    label: 'East-Facing Design',
    title: 'Morning sunlight & a private home theater upstairs.',
    subtitle:
      'Plots 7 & 8 East-Facing edition featuring a 14′0″ landscaped front lawn, louvred entry gate, and dedicated 11′7½″ × 21′9″ Home Theater.',
    image: '/assets/east-villa-4k.jpg',
    caption: 'YMS Residency — East-Facing Villa',
    highlights: [
      { k: 'Plot Area', v: '190 Sq.Yd (28 × 66 ft)' },
      { k: 'Built-Up', v: '2,400 SFT · G + 1' },
      { k: 'Front Open', v: '14′0″ Landscaped Lawn' }
    ]
  },
  {
    id: 'west',
    index: '03',
    label: 'West-Facing Design',
    title: 'Covered car portico & dual open-air balconies.',
    subtitle:
      'Covered 12′4½″ × 9′9″ car portico, expansive 19′6″ × 11′6″ kitchen-dining hub, and front & rear upstairs balconies.',
    image: '/assets/west-villa-4k.jpg',
    caption: 'YMS Residency — West-Facing Villa',
    highlights: [
      { k: 'Plot Area', v: '190 Sq.Yd' },
      { k: 'Built-Up', v: '2,400 SFT · G + 1' },
      { k: 'Portico', v: '12′4½″ × 9′9″ Covered' }
    ]
  }
];

export const PLOTS = [
  { id: 1, dims: '38′ × 38′6″', area: 160, built: 2300, x: 0.268, y: 0.295, road: '30′0″ West & South Road Corner', tag: 'Corner Plot' },
  { id: 2, dims: '28′ × 50′', area: 165, built: 2400, x: 0.462, y: 0.344, road: '30′0″ Wide West Road', tag: 'West Facing' },
  { id: 3, dims: '30′ × 50′', area: 177, built: 2400, x: 0.619, y: 0.344, road: '30′0″ Wide West Road', tag: 'West Facing' },
  { id: 4, dims: '41′6″ × 56′7″', area: 256.5, built: 3000, x: 0.832, y: 0.358, road: '30′0″ Wide West Road', tag: 'Signature Estate' },
  { id: 5, dims: '38′ × 38′6″', area: 155, built: 2300, x: 0.268, y: 0.490, road: '30′0″ Wide South Road', tag: 'South Facing' },
  { id: 6, dims: '41′ × 42′', area: 165, built: 2300, x: 0.270, y: 0.755, road: '30′0″ South & East Road Corner', tag: 'Corner Plot' },
  { id: 7, dims: '28′ × 66′', area: 190, built: 2400, x: 0.468, y: 0.662, road: '30′0″ Wide East Road', tag: 'Featured Plan' },
  { id: 8, dims: '30′ × 63′7″', area: 191, built: 2400, x: 0.619, y: 0.665, road: '30′0″ Wide East Road', tag: 'Featured Plan' },
  { id: 9, dims: '38′9″ × 56′7″', area: 256.5, built: 3000, x: 0.832, y: 0.705, road: '30′0″ Wide East Road', tag: 'Signature Estate' }
];

export const FLOOR_PLANS = {
  east: {
    label: 'East-Facing Villa',
    badge: 'Plot 7 & 8 · Private Home Theater',
    summary:
      '190 Sq.Yd plot with 2,400 SFT built-up. Features a generous 14′0″ front open setback, 11′7½″ × 28′3″ living hall, dedicated Pooja room, and a private 11′7½″ × 21′9″ Home Theater opening onto a 13′4½″ × 17′1½″ lounge balcony.',
    groundImage: '/assets/east-ground-4k.jpg',
    firstImage: '/assets/east-first-4k.jpg',
    groundTitle: 'Ground Floor · Living, Pooja & Master Suite',
    firstTitle: 'First Floor · Home Theater & Lounge Balcony',
    rooms: [
      { name: 'Living Hall', size: '11′7½″ × 28′3″', floor: 'Ground' },
      { name: 'Home Theater', size: '11′7½″ × 21′9″', floor: 'First' },
      { name: 'Kitchen / Dining', size: '10′6″ × 17′6″', floor: 'Ground' },
      { name: '2 Master Suites', size: '11′0″ × 15′6″', floor: 'G + 1' },
      { name: 'Children’s Bedroom', size: '11′0″ × 11′9″', floor: 'First' },
      { name: 'Lounge Balcony', size: '13′4½″ × 17′1½″', floor: 'First' },
      { name: 'Car Parking', size: '13′1½″ × 10′4½″', floor: 'Ground' },
      { name: 'Pooja Room', size: '4′0″ × 4′0″', floor: 'Ground' }
    ]
  },
  west: {
    label: 'West-Facing Villa',
    badge: 'Plot 7 & 8 · Portico & Dual Balconies',
    summary:
      '190 Sq.Yd plot with 2,400 SFT built-up. Designed with a covered 12′4½″ × 9′9″ car portico, wide 19′6″ × 11′6″ kitchen & dining zone, 12′0″ × 17′10½″ halls on both floors, and dual open-air balconies.',
    groundImage: '/assets/west-ground-4k.jpg',
    firstImage: '/assets/west-first-4k.jpg',
    groundTitle: 'Ground Floor · Covered Portico & Dining Hub',
    firstTitle: 'First Floor · Family Hall & Dual Balconies',
    rooms: [
      { name: 'Ground & 1st Hall', size: '12′0″ × 17′10½″', floor: 'G + 1' },
      { name: 'Kitchen / Dining', size: '19′6″ × 11′6″', floor: 'Ground' },
      { name: '2 Master Suites', size: '12′6″ × 15′10½″', floor: 'G + 1' },
      { name: 'Children’s Bedroom', size: '13′0″ × 11′6″', floor: 'First' },
      { name: 'Front Balcony', size: '12′4½″ × 11′9″', floor: 'First' },
      { name: 'Rear Balcony', size: '6′0″ × 11′10½″', floor: 'First' },
      { name: 'Covered Portico', size: '12′4½″ × 9′9″', floor: 'Ground' },
      { name: 'Pooja Room', size: '4′0″ × 5′6″', floor: 'Ground' }
    ]
  }
};

export const SPECIFICATIONS = [
  {
    id: 'structure',
    icon: 'Building2',
    title: 'Structure',
    image: '/assets/spec-structure.jpg',
    imageCaption: 'RCC Framed Superstructure & Cantilevered Terrace',
    summary: 'RCC framed structure engineered with pedestal footing, reputed TMT steel reinforcement, and Bharathi / UltraTech or equivalent cement.',
    tags: ['RCC Framed + Pedestal', 'Reputed TMT Steel', 'Bharathi / UltraTech']
  },
  {
    id: 'walls',
    icon: 'Layers',
    title: 'Walls & Ceiling Height',
    image: '/assets/spec-walls.jpg',
    imageCaption: '9″ External Red Clay Brick Masonry & 11′6″ Floor Height',
    summary: 'Red clay brick masonry in cement mortar — 9″ external walls and 4.5″ internal partitions, 11′6″ clear height per floor, with full-villa anti-termite treatment.',
    tags: ['Red Clay Brick', '11′6″ Floor Height', 'Anti-Termite Treated']
  },
  {
    id: 'flooring',
    icon: 'Grid2x2',
    title: 'Flooring & Stone',
    image: '/assets/spec-flooring.jpg',
    imageCaption: '600 × 1200 mm Vitrified Living Tiles & Tandur Stone Stairs',
    summary: 'Large-format 600 × 1200 mm premium vitrified tiles in living & bedrooms, 8′ bathroom dado tiles, leather-finish Tandur stone in parking, and Tandur stone staircases.',
    tags: ['600 × 1200 mm Vitrified', 'Leather-Finish Tandur', '8′ Bath Dado']
  },
  {
    id: 'doors',
    icon: 'DoorOpen',
    title: 'Doors & Hardware',
    image: '/assets/spec-doors.jpg',
    imageCaption: '8′ Teak Main Entry Portal & Louvred Compound Gate',
    summary: '8′ tall Teak wood main door frame and shutter with Godrej / Europa locks. Bedroom doors in country wood / WPC frames with laminated flush shutters; WPC frames & shutters for bathrooms.',
    tags: ['8′ Teak Main Door', 'WPC Bath Doors', 'Godrej / Europa Locks']
  },
  {
    id: 'windows',
    icon: 'Maximize2',
    title: 'Windows & Safety',
    image: '/assets/spec-windows.jpg',
    imageCaption: 'UPVC Glazed Windows, Toughened Glass & Safety Louvers',
    summary: 'Premium UPVC window systems glazed with Saint-Gobain / Modi Guard plain glass, integrated mosquito mesh, and MS safety grills on every villa window.',
    tags: ['UPVC Frames', 'Saint-Gobain / Modi Guard', 'Mosquito Mesh + MS Grills']
  },
  {
    id: 'electrical',
    icon: 'Zap',
    title: 'Electrical & A/C',
    image: '/assets/spec-electrical.jpg',
    imageCaption: 'Recessed Cove Ceiling Lighting & Inverter-Ready Wiring',
    summary: 'Concealed Finolex / V-Guard / Polycab copper wiring, Anchor Roma / Legrand modular switches, inverter wiring for lights, fans & 1 TV point, plus A/C points in all bedrooms & hall.',
    tags: ['Finolex / Polycab', 'Anchor Roma / Legrand', 'Inverter + A/C Points']
  },
  {
    id: 'kitchen',
    icon: 'UtensilsCrossed',
    title: 'Kitchen, Shelves & Toilets',
    image: '/assets/spec-kitchen.jpg',
    imageCaption: 'Granite Platform, Stainless Sink, Pooja Dado & Washrooms',
    summary: 'Granite kitchen platform with stainless steel sink, 2′ kitchen dado, 7′ pooja ceramic dado, cement shelves in kitchen & bedrooms, reputed CP/sanitary EWCs, geyser points & dining/MBR wash basins.',
    tags: ['Granite Platform', 'Reputed CP & EWC', '7′ Pooja Dado']
  },
  {
    id: 'painting',
    icon: 'Paintbrush',
    title: 'Painting & Finishes',
    image: '/assets/spec-painting.jpg',
    imageCaption: 'Two-Tone Exterior Elevation & Asian / Berger Emulsion',
    summary: 'Internal walls & ceilings finished with two coats of Birla / Asian / JK cement putty and Asian / Berger emulsion; exterior elevation sealed with weather-coat emulsion.',
    tags: ['Birla / JK Putty', 'Asian / Berger Emulsion', 'Weatherproof Exterior']
  }
];

export const LANDMARKS = [
  { name: 'SK University', zone: 'Education · Kadiri Rd' },
  { name: 'JNTU Anantapur', zone: 'Engineering Campus' },
  { name: 'RDT Hospital & Stadium', zone: 'Healthcare & Sports' },
  { name: 'Govt Super Specialty Hospital', zone: 'Medical Hub' },
  { name: 'R.T.O. Office', zone: 'A1 Infra Office Zone' },
  { name: 'Siva Koti Temple', zone: 'Heritage Landmark' },
  { name: 'Satya Sai Higher Secondary', zone: 'Schooling' },
  { name: 'HYD–Bangalore NH44', zone: 'National Highway' }
];

export const ARCHIVE_IMAGES = [
  { src: '/assets/row-villas-4k.jpg', title: 'Row Villas Streetscape', tag: 'Exterior' },
  { src: '/assets/east-villa-4k.jpg', title: 'East-Facing Villa', tag: 'Exterior' },
  { src: '/assets/west-villa-4k.jpg', title: 'West-Facing Villa', tag: 'Exterior' },
  { src: '/assets/east-ground-4k.jpg', title: 'East Ground Floor Plan', tag: 'Plot 7 & 8' },
  { src: '/assets/east-first-4k.jpg', title: 'Home Theater First Floor', tag: 'Plot 7 & 8' },
  { src: '/assets/west-ground-4k.jpg', title: 'West Ground Floor Plan', tag: 'Plot 7 & 8' },
  { src: '/assets/site-layout-4k.jpg', title: '9-Plot Site Layout', tag: '30′ Wide Roads' },
  { src: '/assets/location-map-4k.jpg', title: 'Anantapur Connectivity', tag: 'NH44 & SK Univ' }
];
