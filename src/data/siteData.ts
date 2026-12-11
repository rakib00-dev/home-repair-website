export type ServiceId =
  | 'roofing'
  | 'storm-damage'
  | 'siding'
  | 'windows-doors'
  | 'pole-barns-garages'
  | 'additions'
  | 'decks-painting'
  | 'home-repairs';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
  typicalTimeline: string;
}

export type PortfolioCategory =
  | 'All'
  | 'Roofing & Storm'
  | 'Siding & Windows'
  | 'Pole Barns & Garages'
  | 'Additions & Interior';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  serviceId: ServiceId;
  location: string;
  duration: string;
  year: string;
  image: string;
  alt: string;
  summary: string;
  challenge: string;
  solution: string;
  materials: string[];
  outcomeMetric: string;
}

export interface ClientReview {
  id: string;
  author: string;
  location: string;
  serviceCategory: Exclude<PortfolioCategory, 'All'>;
  projectPerformed: string;
  rating: number;
  date: string;
  quote: string;
  outcome: string;
}

export const BUSINESS_INFO = {
  name: 'Four Seasons Exteriors LLC',
  shortName: 'Four Seasons Exteriors',
  tagline: 'Refined Exteriors, Rooted in Experience',
  pillars: 'Protect. Enhance. Add Value.',
  experienceYears: 32,
  phoneDisplay: '904-414-0747',
  phoneHref: 'tel:9044140747',
  email: 'nicholas.fse.ky@gmail.com',
  location: 'Vanceburg, KY 41179',
  serviceArea: 'Vanceburg, Lewis County & Surrounding Kentucky and Ohio Valley Communities',
  logoPath: '/assets/aistudio/image_1df32118.png',
  heroImage: '/src/assets/images/hero_custom_exterior_1795202665324.jpg',
};

export const PROOF_METRICS = [
  {
    value: '32+ Years',
    label: 'Hands-on contracting & exterior craftsmanship',
  },
  {
    value: 'Licensed & Insured',
    label: 'Full residential, structural, and storm coverage',
  },
  {
    value: 'Free Estimates',
    label: 'No-obligation on-site inspections and written quotes',
  },
  {
    value: 'Financing Available',
    label: 'Flexible monthly payment plans for major upgrades',
  },
];

export const HOMEOWNER_BENEFITS = [
  {
    title: 'Lower energy costs',
    detail:
      'Tightly sealed insulated siding, modern thermal windows, and properly ventilated roof systems cut seasonal heating and cooling loss.',
  },
  {
    title: 'Improved indoor comfort',
    detail:
      'Eliminate drafts, moisture intrusion, and cold spots across every season with precision flashing, weatherproofing, and trim installation.',
  },
  {
    title: 'Increased property value',
    detail:
      'Architectural rooflines, fresh exteriors, custom additions, and pole barns deliver immediate curb appeal and long-term resale return.',
  },
  {
    title: 'Free, no-obligation estimates',
    detail:
      'Every project begins with a thorough on-site walkthrough, honest scope recommendations, and transparent line-by-line pricing.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'roofing',
    number: '01',
    title: 'Roof Installation, Repairs & Storm Damage',
    shortTitle: 'Roofing & Storm Damage',
    summary:
      'Complete architectural shingle and standing-seam metal roof installations, active leak tracing, ridge ventilation, and fast wind or hail storm restoration.',
    highlights: [
      'Full tear-off and architectural shingle or metal installation',
      'Emergency storm damage inspection, tarping, and insurance documentation',
      'Chimney flashing, valley reinforcement, soffits, and seamless gutters',
    ],
    featured: true,
    typicalTimeline: '1–4 days for standard replacements',
  },
  {
    id: 'siding',
    number: '02',
    title: 'Siding Installation & Exterior Trim',
    shortTitle: 'Siding Installation',
    summary:
      'Weather-tight fiber-cement, insulated vinyl, and board-and-batten siding installed over proper housewrap and moisture barriers for crisp, low-maintenance curb appeal.',
    highlights: [
      'Horizontal lap, shake accents, and vertical board-and-batten profiles',
      'Custom aluminum trim wrapping, fascia, and ventilated soffits',
      'Rotted sheathing replacement before new siding goes up',
    ],
    typicalTimeline: '4–8 days depending on home footprint',
  },
  {
    id: 'windows-doors',
    number: '03',
    title: 'Windows & Entry Doors',
    shortTitle: 'Windows & Doors',
    summary:
      'Energy-efficient double-hung, casement, and picture windows paired with solid craftsman entry doors, storm doors, and wide sliding patio doors.',
    highlights: [
      'Low-E argon-insulated replacement and new-construction windows',
      'Entry, French, and multi-panel sliding glass door installations',
      'Precision shimming, sill pan flashing, and interior/exterior casing',
    ],
    typicalTimeline: '1–3 days for full-home installations',
  },
  {
    id: 'pole-barns-garages',
    number: '04',
    title: 'Pole Barns, Garages & Building Additions',
    shortTitle: 'Pole Barns, Garages & Additions',
    summary:
      'Ground-up post-frame pole barns, detached multi-bay garages, workshops, sunrooms, and seamless home additions engineered for heavy snow and year-round use.',
    highlights: [
      'Custom post-frame pole barns, workshops, and equipment storage',
      'Attached and detached 2- to 4-bay garages with carriage doors',
      'Structural home additions, vaulted sunrooms, and expanded living wings',
    ],
    featured: true,
    typicalTimeline: '2–8 weeks from foundation to final inspection',
  },
  {
    id: 'decks-painting',
    number: '05',
    title: 'Decks, Porches & Painting',
    shortTitle: 'Decks & Painting',
    summary:
      'Custom cedar and composite decks, covered timber front porches, and thorough exterior and interior painting built to resist Kentucky humidity and winter freeze-thaw cycles.',
    highlights: [
      'Pressure-treated, cedar, and low-maintenance composite decking',
      'Covered porch framing, timber columns, railings, and stairs',
      'Surface prep, caulking, priming, and multi-coat interior/exterior painting',
    ],
    typicalTimeline: '3–10 days per project',
  },
  {
    id: 'home-repairs',
    number: '06',
    title: 'General Contracting & Interior / Exterior Home Repairs',
    shortTitle: 'General Contracting & Repairs',
    summary:
      'One dependable crew for structural framing, subfloor repairs, drywall, interior trim carpentry, water-damage restoration, and complete multi-trade home renovations.',
    highlights: [
      'All interior repairs: drywall, flooring, trim, doors, and framing',
      'All exterior repairs: fascia, rot remediation, steps, and storm fixes',
      'Single-point general contracting coordination from start to finish',
    ],
    typicalTimeline: 'Scheduled promptly based on scope',
  },
];

export const BOOKING_SERVICES: {
  id: ServiceId;
  label: string;
  description: string;
}[] = [
  {
    id: 'roofing',
    label: 'Roof Installation or Repair',
    description: 'Shingle, metal roofing, leaks, flashing, or full replacement',
  },
  {
    id: 'storm-damage',
    label: 'Storm Damage Assessment',
    description: 'Wind, hail, fallen tree damage, tarping, or insurance review',
  },
  {
    id: 'siding',
    label: 'Siding Installation',
    description: 'Fiber-cement, vinyl, board-and-batten, soffit, and fascia',
  },
  {
    id: 'windows-doors',
    label: 'Windows & Doors',
    description: 'Energy-efficient windows, front entry doors, or patio sliders',
  },
  {
    id: 'pole-barns-garages',
    label: 'Pole Barn or Garage',
    description: 'Post-frame pole barn, workshop, or detached/attached garage',
  },
  {
    id: 'additions',
    label: 'Building Addition',
    description: 'Room addition, sunroom, or expanded living space',
  },
  {
    id: 'decks-painting',
    label: 'Decks, Porches & Painting',
    description: 'Composite or wood decks, covered porches, exterior/interior paint',
  },
  {
    id: 'home-repairs',
    label: 'Interior / Exterior Repairs & General Contracting',
    description: 'Framing, trim, rot repair, drywall, or multi-trade remodel',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'vanceburg-roof-storm',
    title: 'Architectural Shingle & Standing-Seam Porch Roof Restoration',
    category: 'Roofing & Storm',
    serviceId: 'roofing',
    location: 'Vanceburg, KY',
    duration: '3 Days',
    year: '2026',
    image: '/src/assets/images/portfolio_roof_restoration_1795202665762.jpg',
    alt: 'Newly installed dark slate architectural shingle roof and charcoal standing-seam metal porch awning on a two-story home',
    summary:
      'Complete wind-damage tear-off and upgrade pairing Class 4 impact-resistant architectural shingles with a matte charcoal standing-seam metal front porch roof.',
    challenge:
      'Spring windstorms stripped ridge shingles and compromised valley flashing above the front porch, causing water staining along the living room ceiling.',
    solution:
      'Replaced 18 sheets of weathered roof decking, laid ice-and-water shield across all valleys and eaves, installed architectural shingles with continuous ridge vents, and fabricated a custom standing-seam porch awning.',
    materials: [
      'Class 4 Architectural Shingles',
      '24-Gauge Standing-Seam Porch Panels',
      'Synthetic Underlayment & Ice Shield',
      '6-Inch Seamless Aluminum Gutters',
    ],
    outcomeMetric: '30-year manufacturer system warranty & zero leaks through heavy autumn storms',
  },
  {
    id: 'lewis-county-pole-barn',
    title: 'Custom Post-Frame Pole Barn & Three-Bay Detached Garage',
    category: 'Pole Barns & Garages',
    serviceId: 'pole-barns-garages',
    location: 'Tollesboro, KY',
    duration: '5 Weeks',
    year: '2026',
    image: '/src/assets/images/portfolio_pole_barn_garage_1795202664773.jpg',
    alt: 'Custom white board-and-batten post-frame pole barn and three-bay detached garage with charcoal standing-seam metal roof and timber porch',
    summary:
      'Engineered rural homestead build combining a 40x60 timber-accented pole barn workshop with a matching three-bay insulated garage and cupola.',
    challenge:
      'The property owners needed year-round equipment storage, a heated workshop, and three-vehicle garage capacity that complemented their farmhouse rather than looking industrial.',
    solution:
      'Executed site grading, concrete slab prep, laminated post-frame framing, white board-and-batten steel siding, matte charcoal metal roofing, and custom Douglas fir porch trusses.',
    materials: [
      'Laminated Structural Posts & Engineered Trusses',
      '29-Gauge Board-and-Batten Steel Siding',
      'Insulated Carriage-Style Overhead Doors',
      'Custom Timber Cupola & Porch Framing',
    ],
    outcomeMetric: '3,600 sq ft of weather-sealed workshop and three-bay storage added',
  },
  {
    id: 'maysville-siding-windows',
    title: 'Deep Navy Lap Siding, Thermal Windows & Craftsman Entry',
    category: 'Siding & Windows',
    serviceId: 'siding',
    location: 'Maysville, KY',
    duration: '8 Days',
    year: '2025',
    image: '/src/assets/images/portfolio_siding_windows_1795202665573.jpg',
    alt: 'Home exterior remodeled with deep navy horizontal lap siding, crisp white trim, black-mullion double-hung windows, and mahogany entry door',
    summary:
      'Full exterior envelope modernization replacing aging wood clapboard and drafty single-pane windows with insulated navy siding and black-mullion double-hung units.',
    challenge:
      'Peeling paint, moisture behind window sills, and rising winter heating bills made maintenance an annual headache for the homeowners.',
    solution:
      'Stripped old cladding, repaired framing around three sills, installed breathable moisture barrier, wrapped every corner in crisp white trim, set 14 Low-E windows, and hung a stained craftsman entry door.',
    materials: [
      'Pre-Finished Deep Navy Lap Siding',
      'Low-E Argon Double-Hung Windows',
      'Solid Stained Craftsman Entry Door',
      'PVC Rot-Proof Corner Boards & Fascia',
    ],
    outcomeMetric: '28% reduction in winter heating bills reported in first season',
  },
  {
    id: 'garrison-sunroom-addition',
    title: 'Vaulted Timber-Beam Sunroom Addition & Cedar Deck',
    category: 'Additions & Interior',
    serviceId: 'additions',
    location: 'Garrison, KY',
    duration: '6 Weeks',
    year: '2025',
    image: '/src/assets/images/portfolio_addition_interior_1795202665571.jpg',
    alt: 'Vaulted timber-beam residential sunroom addition with wide black-framed glass doors opening onto a fresh cedar deck',
    summary:
      'Four-season living room addition featuring exposed Douglas fir trusses, wide folding patio glass doors, hardwood flooring, and an adjoining cedar deck.',
    challenge:
      'The homeowners wanted an open gathering space connecting their kitchen to the backyard without making the transition look tacked onto the original house.',
    solution:
      'Tied the new foundation and roofline seamlessly into the existing structure, framed a vaulted tongue-and-groove timber ceiling, installed multi-slide insulated glass doors, and completed all interior trim and exterior decking.',
    materials: [
      'Exposed Douglas Fir Beams & Tongue-and-Groove Ceiling',
      'Thermally Broken Multi-Slide Patio Doors',
      'Wide-Plank White Oak Interior Flooring',
      'Kiln-Dried Western Red Cedar Decking',
    ],
    outcomeMetric: '440 sq ft four-season living space plus 280 sq ft cedar deck',
  },
  {
    id: 'flemingsburg-full-exterior',
    title: 'Complete Four-Season Exterior Overhaul & Timber Porch',
    category: 'Siding & Windows',
    serviceId: 'siding',
    location: 'Flemingsburg, KY',
    duration: '3 Weeks',
    year: '2026',
    image: '/src/assets/images/hero_custom_exterior_1795202665324.jpg',
    alt: 'Complete craftsman home exterior renovation with charcoal shingle roof, slate-blue siding, black windows, and natural timber porch columns',
    summary:
      'Coordinated general contracting transformation combining a new charcoal roof, slate-blue lap and shake siding, black-trimmed windows, stone column bases, and cedar porch framing.',
    challenge:
      'Multiple aging exterior systems—roof, siding, windows, and rotted porch posts—needed coordinated replacement under one accountable contractor.',
    solution:
      'Sequenced the roof replacement, window framing, stone porch piers, timber gable brackets, and dual-profile siding under a single dedicated project schedule.',
    materials: [
      'Architectural Charcoal Roofing & Metal Porch Cap',
      'Slate-Blue Lap & Gable Shake Siding',
      'Black-Framed Energy-Star Windows',
      'Natural Cedar Porch Columns & Timber Brackets',
    ],
    outcomeMetric: 'Full exterior weatherproofing completed on schedule with single-crew accountability',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    author: 'David & Brenda Harmon',
    location: 'Vanceburg, KY',
    serviceCategory: 'Roofing & Storm',
    projectPerformed: 'Storm Damage Roof Replacement & Gutters',
    rating: 5,
    date: 'October 2026',
    quote:
      'After high winds tore shingles off our back slope, Nicholas came out the very next morning to inspect the deck and tarp the exposed section. Their crew stripped the old roof, replaced the damaged plywood, and finished our new architectural roof and standing-seam porch in three clean days. Not a single stray nail left in the driveway.',
    outcome: 'Completed in 3 days with full storm documentation for insurance',
  },
  {
    id: 'rev-2',
    author: 'Travis Callahan',
    location: 'Tollesboro, KY',
    serviceCategory: 'Pole Barns & Garages',
    projectPerformed: '40x60 Post-Frame Pole Barn & Detached Garage',
    rating: 5,
    date: 'August 2026',
    quote:
      'You can immediately tell when a builder has over 30 years under their belt. Every post is plumb, the metal seams are razor straight, and the timber porch overhang turned our shop into the best-looking building on the road. They stayed right on the written quote from day one.',
    outcome: 'Delivered on budget with zero change-order surprises',
  },
  {
    id: 'rev-3',
    author: 'Melissa & Greg Porter',
    location: 'Maysville, KY',
    serviceCategory: 'Siding & Windows',
    projectPerformed: 'Full Lap Siding, 14 Replacement Windows & Entry Door',
    rating: 5,
    date: 'June 2026',
    quote:
      'Our house used to whistle every January and needed scraping and painting every few summers. Four Seasons Exteriors replaced our windows, wrapped all the trim, and installed deep navy siding that looks like a custom build. Our summer electric bill already dropped noticeably and the house is whisper quiet inside.',
    outcome: 'Eliminated drafts and cut monthly utility bills',
  },
  {
    id: 'rev-4',
    author: 'Robert Kinney',
    location: 'Garrison, KY',
    serviceCategory: 'Additions & Interior',
    projectPerformed: 'Sunroom Addition, Interior Trim & Cedar Deck',
    rating: 5,
    date: 'April 2026',
    quote:
      'We hired Four Seasons Exteriors as our general contractor for a four-season sunroom addition and adjoining deck. Instead of juggling four separate crews, they handled the framing, roofline tie-in, glass doors, interior flooring, and exterior siding seamlessly. Truly old-school craftsmanship.',
    outcome: 'Single-crew execution across framing, interior finish, and deck',
  },
  {
    id: 'rev-5',
    author: 'Sandra & Keith Bentley',
    location: 'Flemingsburg, KY',
    serviceCategory: 'Additions & Interior',
    projectPerformed: 'Interior Water Repair, Exterior Painting & Porch Rebuild',
    rating: 5,
    date: 'February 2026',
    quote:
      'Finding a dependable contractor willing to tackle both interior water-damage repairs and exterior porch framing properly is rare. They fixed the root flashing leak, rebuilt our front steps, repaired the drywall, and painted everything cleanly. Honest pricing and genuine respect for our home.',
    outcome: 'Solved recurring leak and restored both interior and porch',
  },
  {
    id: 'rev-6',
    author: 'Daniel McCloud',
    location: 'Vanceburg, KY',
    serviceCategory: 'Roofing & Storm',
    projectPerformed: 'Metal Roof Installation & Fascia Repair',
    rating: 5,
    date: 'December 2025',
    quote:
      'Straightforward estimate with zero high-pressure sales tactics. Nicholas walked me through every flashing detail around our chimney and valleys, and the crew worked steadily through crisp December weather to get us dried in tight before winter snow hit.',
    outcome: 'Completed ahead of winter freeze with custom chimney flashing',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'On-Site Walkthrough',
    description:
      'We visit your property in person, inspect rooflines, framing, siding, or build sites up close, and listen closely to your goals.',
  },
  {
    number: '02',
    title: 'Clear Written Estimate',
    description:
      'You receive a transparent, no-obligation quote detailing materials, scope, timeline, and available financing or storm documentation.',
  },
  {
    number: '03',
    title: 'Seasoned Craftsmanship',
    description:
      'Backed by 32+ years of field experience, our licensed and insured crew executes every detail while keeping your yard and interior clean.',
  },
  {
    number: '04',
    title: 'Final Quality Walkthrough',
    description:
      'We inspect every seam, trim line, and cleanup pass together before sign-off so your home is ready for every season ahead.',
  },
];
