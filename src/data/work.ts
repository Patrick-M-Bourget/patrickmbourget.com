export interface Product {
  name: string;
  blurb: string;
  /** Screenshot under public/work/. Without one, a labelled placeholder tile is shown. */
  image?: string;
  /** Official product page */
  url?: string;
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
  /** Public source code, e.g. a GitHub repository */
  repo?: string;
  image: string;
  /** CSS object-position for crops of `image`; defaults to top left */
  imagePosition?: string;
  products: Product[];
  /** product: work for a company; solo: my own projects */
  filter: 'product' | 'solo';
}

export const companies: Company[] = [
  {
    slug: 'landr',
    name: 'LANDR Audio',
    role: 'VP of Product',
    where: 'Montreal',
    url: 'https://www.landr.com',
    image: '/work/landr.webp',
    filter: 'product',
    summary:
      'Roadmaps for the core platform and mobile, collaboration tools and growth. LANDR Studio, Mastering and Mastering Plugin Pro, the mobile app and collaboration tools, ReHance, the Vocal Plugin Bundle, Stems, Sampler, Chromatic, Blueprints and Layers, Composer, Synth X, FX Suite, and LANDR Network, a marketplace I designed and launched.',
    intro:
      'I lead product at LANDR, the market leader in AI-powered cloud mastering for musicians and audio professionals.',
    body: [
      'The work spans roadmaps for the core platform and mobile app, collaboration tools for artists and teams, and data-informed growth. I support and mentor product managers and run the team on agile practice.',
    ],
    products: [
      { name: 'Mastering', blurb: 'AI mastering for musicians: drop in a mix and get a mastered track in seconds, on the web and on mobile.', image: '/work/landr.webp', url: 'https://www.landr.com/online-audio-mastering' },
      { name: 'Mastering Plugin Pro', blurb: 'LANDR\'s AI mastering engine inside your DAW, with real-time processing and full control over styles, EQ, dynamics and stereo width. A streamlined SE edition comes with LANDR Studio.', image: '/work/landr-mastering-plugin.webp', url: 'https://www.landr.com/plugins/mastering-plugin' },
      { name: 'Mobile App', blurb: 'LANDR for iOS and Android: master, annotate and release music, and work with collaborators on the go.', image: '/work/landr-mobile.webp', url: 'https://www.landr.com/mobile-app' },
      { name: 'Collaboration', blurb: 'Share tracks, annotate them together, and message or video chat with collaborators, free on web and mobile.', image: '/work/landr-collaboration.webp', url: 'https://www.landr.com/music-collaboration' },
      { name: 'ReHance', blurb: 'AI vocal restoration in your DAW: removes background noise, reverb and bleed from recorded tracks.', image: '/work/landr-rehance.webp', url: 'https://www.landr.com/plugins/landr-rehance' },
      { name: 'Vocal Plugin Bundle', blurb: 'Four plugins built for voice: VoxTune for real-time tuning, VoxChain for EQ, compression and saturation, VoxVerb for vocal reverb and VoxDeEss for de-essing.', image: '/work/landr-vocal-bundle.webp', url: 'https://www.landr.com/plugins/landr-vocal-plugin-bundle' },
      { name: 'Stems', blurb: 'An audio separation tool that turns any audio file into cleanly separated stems for remixing, sampling and production.', image: '/work/landr-stems.webp', url: 'https://www.landr.com/plugins/landr-stems' },
      { name: 'Sampler', blurb: 'A sample manager and instrument plugin that searches your own library for the right sound, with waveform editing and a built-in keyboard.', image: '/work/landr-sampler.webp', url: 'https://www.landr.com/plugins/landr-sampler' },
      { name: 'Chromatic', blurb: 'A sampler and instrument plugin that turns playable loops into finished parts.', image: '/work/landr-chromatic.webp', url: 'https://www.landr.com/plugins/chromatic' },
      { name: 'Blueprints', blurb: 'A songwriting assistant that generates multitrack, structured song starters you steer by genre, vocal style, instrumentation, lyrics and reference audio. In closed beta.', url: 'https://www.soundonsound.com/news/blueprints-layers-landr' },
      { name: 'Layers', blurb: 'An AI co-producer that listens to your track and generates mix-ready drums, bass, instrumentals and textures that fit its key, timing and structure. In public beta.', image: '/work/landr-layers.webp', url: 'https://www.landr.com/plugins/landr-layers' },
      { name: 'Composer', blurb: 'An AI chord progression generator for writing melodies, basslines and arpeggios, synced to your DAW.', image: '/work/landr-composer.webp', url: 'https://www.landr.com/plugins/landr-composer' },
      { name: 'Synth X', blurb: 'A software synthesizer for sound design, with dual oscillators, filters and a modulation matrix.', image: '/work/landr-synth-x.webp', url: 'https://www.landr.com/plugins/landr-synthx' },
      { name: 'FX Suite', blurb: 'Multi-effect plugins tuned for vocals, electric and acoustic guitar, bass and beats.', image: '/work/landr-fx-suite.webp', url: 'https://www.landr.com/plugins/landr-fx-suite' },
      { name: 'LANDR Studio', blurb: 'The subscription that brings it together: plugins, samples, unlimited AI mastering and distribution.', image: '/work/landr-studio.webp', url: 'https://www.landr.com/pricing/studio' },
      { name: 'LANDR Network', blurb: 'A marketplace I designed and launched as Pro Services, connecting musicians with songwriters, producers, session players and mixing and mastering engineers.', image: '/work/pro-services.webp', url: 'https://www.landr.com/network' },
    ],
  },
  {
    slug: 'synchro-arts',
    name: 'Synchro Arts',
    role: 'VP of Product',
    url: 'https://www.synchroarts.com',
    image: '/work/repitch-2.webp',
    filter: 'product',
    summary: 'Part of LANDR. Vocal alignment, tuning and processing: VocAlign 7, Revoice Pro 5, RePitch 2 and VocAlign 6.',
    intro: 'Vocal alignment, pitch correction and processing tools for vocals and instruments.',
    body: ['I led product end to end: discovery, design exploration, development and go-to-market.'],
    products: [
      { name: 'VocAlign 7', blurb: 'Align a whole vocal stack in one pass: single-click multitrack processing, track-based controls, SmartPitch and RePitch 2 integration.', image: '/work/vocalign-7.webp', url: 'https://www.synchroarts.com/vocalign' },
      { name: 'Revoice Pro 5', blurb: 'A studio toolbox for vocals: alignment, pitch and timing correction, and vocal doubling.', image: '/work/revoice-pro-5.webp', url: 'https://www.synchroarts.com/products/revoice-pro-5' },
      { name: 'RePitch 2', blurb: 'Shape and tune vocals: pitch correction on a visual pitch grid, scale snap and formant shifting.', image: '/work/repitch-2.webp', url: 'https://www.synchroarts.com/repitch' },
      { name: 'VocAlign 6', blurb: 'Timing and pitch alignment for vocals, with match controls and SmartPitch.', image: '/work/vocalign-6.webp', url: 'https://www.synchroarts.com/vocalign' },
    ],
  },
  {
    slug: 'reason-studios',
    name: 'Reason Studios',
    role: 'VP of Product',
    url: 'https://www.reasonstudios.com',
    image: '/work/reason-rack.webp',
    filter: 'product',
    summary: 'Part of LANDR. Reason 14, Reason Complete, and the Reason Rack as a plugin working inside any major DAW.',
    intro: 'Reason 14, Reason Complete and the Reason Rack plugin: the Reason DAW, instruments and effects, in Reason or inside any major DAW.',
    body: ['I led product end to end: discovery, design exploration, development and go-to-market.'],
    products: [
      { name: 'Reason 14', blurb: 'The Reason DAW redesigned around your tracks: a track-centric workflow, major sequencer improvements and the new RV-9 Reverb Station.', image: '/work/reason-14.webp', url: 'https://www.reasonstudios.com/new-in-14' },
      { name: 'Reason Complete', blurb: 'The Reason DAW and the Rack plugin with every Reason Studios Rack device, in one license.', image: '/work/reason-complete.webp', url: 'https://www.reasonstudios.com/shop/product/reason-14-complete' },
      { name: 'Reason Rack', blurb: 'Wire up the legendary Rack\'s instruments and effects, in Reason or inside any DAW.', image: '/work/reason-rack.webp', url: 'https://www.reasonstudios.com/reason-rack' },
    ],
  },
  {
    slug: 'all-in',
    name: 'All In',
    role: 'Product leadership',
    url: 'https://allinmusic.ai',
    image: '/work/all-in.webp',
    imagePosition: 'center',
    filter: 'product',
    summary: 'Music distribution built for AI music creators: release to Spotify, Apple Music and 150+ stores, and keep 100% of royalties.',
    intro: 'Music distribution built for Suno, Udio and every other AI music creator.',
    body: [
      'I led product end to end: discovery, design exploration, development and go-to-market.',
      'Drop in a track and a Release Assistant fills in the metadata, sorts the AI tags each platform asks for, and generates ISRC and UPC codes. Releases reach Spotify, Apple Music and 150+ other stores in as little as 48 hours, artists keep 100% of their royalties, and music stays live even after they cancel.',
    ],
    products: [],
  },
  {
    slug: 'cachedrop',
    name: 'CacheDrop',
    role: 'Solo project',
    url: 'https://cachedrop.io',
    image: '/work/cachedrop.webp',
    filter: 'solo',
    summary:
      'A Mac storage cleaner that safely clears the caches, leftovers and old files that pile up around sessions and projects.',
    intro:
      'A native Mac storage cleaner that finds the caches, leftovers and old files filling your Mac, and clears them safely.',
    body: [
      'Designed and built solo: discovery, design exploration, development and go-to-market.',
      'Made for music producers, developers and video editors. Everything it removes goes to the Trash first, so changing your mind is one drag away.',
    ],
    products: [],
  },
  {
    slug: 'fantasy-vibe',
    name: 'Fantasy Vibe',
    role: 'Solo project',
    repo: 'https://github.com/Patrick-M-Bourget/fantasy-vibe',
    image: '/work/fantasy-vibe.webp',
    filter: 'solo',
    summary: 'A fantasy football draft assistant: tiered cheat sheet, live draft copilot and mock draft simulator on one ranking engine.',
    intro: 'A personal fantasy football draft assistant, built to reuse every season.',
    body: [
      'Three tools share one ranking engine that blends average draft position with value over a replacement player: a tiered pre-draft cheat sheet, a live draft copilot that flags the best value for what your roster still needs, and a mock draft simulator for practice runs.',
      'It pulls real NFL data from free sources (Sleeper, nflverse and Fantasy Football Calculator) and runs as a static React app with no backend.',
    ],
    products: [],
  },
];

export const soloProjects = companies.filter((c) => c.filter === 'solo');
export const productWork = companies.filter((c) => c.filter === 'product');

export const beforeSoftware = [
  { org: 'Native Instruments', role: 'Product specialist' },
  { org: 'Indica Records', role: 'Recording engineer' },
  { org: 'Recording Arts Canada', role: 'Music production instructor' },
  { org: 'FACTOR', role: 'Juror' },
];
