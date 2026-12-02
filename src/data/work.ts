export interface Product {
  name: string;
  blurb: string;
  /** Screenshot under public/work/. Without one, a labelled placeholder tile is shown. */
  image?: string;
}

export interface Company {
  slug: string;
  name: string;
  /** One line for the work index rows */
  summary: string;
  /** Opening paragraph on the case study */
  intro: string;
  body?: string[];
  role?: string;
  where?: string;
  url?: string;
  image: string;
  products: Product[];
  filter: 'product' | 'independent';
}

export const companies: Company[] = [
  {
    slug: 'landr',
    name: 'LANDR Audio',
    role: 'VP of Product',
    where: 'Montreal',
    url: 'https://www.landr.com',
    image: '/work/landr.png',
    filter: 'product',
    summary:
      'Roadmaps for the core platform and mobile, collaboration tools and growth. Mastering, Stems, Sampler, Composer, Synth X, and a pro-services marketplace I designed and launched.',
    intro:
      'I lead product at LANDR, the market leader in AI-powered cloud mastering for musicians and audio professionals.',
    body: [
      'The work spans roadmaps for the core platform and mobile app, collaboration tools for artists and teams, and data-informed growth. I support and mentor product managers and run the team on agile practice.',
    ],
    products: [
      { name: 'Mastering', blurb: 'The core platform: AI mastering for musicians, on the web and on mobile.', image: '/work/landr.png' },
      { name: 'Stems', blurb: 'Separate any track into vocals, drums, bass and more for remixing, sampling and production.', image: '/work/landr-stems.png' },
      { name: 'Sampler', blurb: 'Load, edit and play samples with waveform editing, ADSR and a built-in keyboard.', image: '/work/landr-sampler.png' },
      { name: 'Composer', blurb: 'Scene-based arrangement with chord, bass and melody tracks, DAW sync and AI-assisted ideas.', image: '/work/landr-composer.png' },
      { name: 'Synth X', blurb: 'A subtractive synth plugin with dual oscillators, filters and a modulation matrix.', image: '/work/landr-synth-x.png' },
      { name: 'Pro Services', blurb: 'A marketplace I designed and launched, connecting musicians with mixing and mastering pros.', image: '/work/pro-services.png' },
    ],
  },
  {
    slug: 'synchro-arts',
    name: 'Synchro Arts',
    url: 'https://www.synchroarts.com',
    image: '/work/repitch-2.png',
    filter: 'product',
    summary: 'Pitch correction and vocal alignment plugins: RePitch 2, VocAlign 6 and VocAlign 7.',
    intro: 'Pitch correction and vocal alignment plugins for vocals and instruments.',
    products: [
      { name: 'VocAlign 7', blurb: 'Align a whole stack of vocals in one pass from a multitrack workspace, with RePitch 2 integration and capture for DAWs without ARA.' },
      { name: 'RePitch 2', blurb: 'Pitch correction and editing with a visual pitch grid, scale snap, formant shift and macros.', image: '/work/repitch-2.png' },
      { name: 'VocAlign 6', blurb: 'Timing and pitch alignment for vocals, with match controls and SmartPitch.', image: '/work/vocalign-6.png' },
    ],
  },
  {
    slug: 'reason-studios',
    name: 'Reason Studios',
    url: 'https://www.reasonstudios.com',
    image: '/work/reason-rack.png',
    filter: 'product',
    summary: 'Reason Complete, and the Reason Rack as a plugin working inside any major DAW.',
    intro: 'Reason Complete and the Reason Rack plugin: the Reason instruments and effects, in Reason or inside any major DAW.',
    products: [
      { name: 'Reason Complete', blurb: 'The Reason DAW and the Rack plugin with every Reason Studios Rack device, in one license.' },
      { name: 'Reason Rack', blurb: 'Rack instruments and effects, inside your DAW.', image: '/work/reason-rack.png' },
    ],
  },
  {
    slug: 'cachedrop',
    name: 'CacheDrop',
    role: 'Independent',
    url: 'https://cachedrop.io',
    image: '/work/cachedrop.webp',
    filter: 'independent',
    summary:
      'A Mac storage cleaner that safely clears the caches, leftovers and old files that pile up around sessions and projects.',
    intro:
      'A native Mac storage cleaner that finds the caches, leftovers and old files filling your Mac, and clears them safely.',
    body: [
      'Made for music producers, developers and video editors. Everything it removes goes to the Trash first, so changing your mind is one drag away.',
    ],
    products: [],
  },
];

export const beforeSoftware = [
  { org: 'Native Instruments', role: 'Product specialist' },
  { org: 'Indica Records', role: 'Recording engineer' },
  { org: 'Recording Arts Canada', role: 'Music production instructor' },
  { org: 'FACTOR', role: 'Juror' },
];
