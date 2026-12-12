/**
 * The plugin suite on /plugins.
 *
 * DRAFT: no plugin has a public build yet. Each `downloads` entry is a placeholder until a release exists;
 * set `href` to the installer's address to turn its button on. Add `image` (a path under public/plugins/)
 * to replace a plugin's placeholder tile with a screenshot.
 */

/** While true the page carries a draft banner, is kept out of search and out of the sitemap. Set false to go live. */
export const pluginsDraft = false;

export type Platform = 'macOS' | 'Windows';

export interface Download {
  platform: Platform;
  /** The installer's address. Leave out while there is no build: the button shows as "Coming soon". */
  href?: string;
  /** e.g. "Universal (Apple silicon and Intel)" */
  note: string;
}

export interface Plugin {
  slug: string;
  name: string;
  kind: string;
  status: 'Pre-release' | 'In development';
  /** One line for the suite strip */
  tagline: string;
  /** Two or three sentences for the plugin's own section */
  blurb: string;
  features: string[];
  /** Factory Presets bundled with the plugin */
  presets: number;
  image?: string;
  downloads: Download[];
}

const mac = (href?: string): Download => ({ platform: 'macOS', href, note: 'Universal: Apple silicon and Intel' });
const win = (href?: string): Download => ({ platform: 'Windows', href, note: '64-bit' });

export const formats = ['VST3', 'AU', 'CLAP', 'Standalone'];

export const plugins: Plugin[] = [
  {
    slug: 'eq1',
    name: 'eq1',
    kind: 'Equalizer',
    status: 'Pre-release',
    tagline: 'A precise, fast EQ with dynamic bands.',
    blurb:
      'Up to 24 bands you shape right on the spectrum. Any band can turn dynamic, so it only cuts or boosts when the material asks for it. It is the reference for how the whole suite looks and feels.',
    features: [
      '24 bands: bell, notch, shelves, cuts up to brickwall, band pass, tilt and all pass',
      'Dynamic bands, with an external sidechain',
      'Stereo, left, right, mid or side on each band',
      'Real-time analyzer you can grab a peak from',
      'Zero latency, natural phase or linear phase processing',
    ],
    presets: 45,
    downloads: [mac(), win()],
  },
  {
    slug: 'comp1',
    name: 'comp1',
    kind: 'Compressor',
    status: 'Pre-release',
    tagline: 'Four classic characters, one simple screen.',
    blurb:
      'Pick a style and you start from a setting that suits the job. Four characters (Clean, VCA, FET and Opto) carry the sound, and every control works on every one of them. Set threshold, attack and release right on the level graph.',
    features: [
      'Clean, VCA, FET and Opto characters, plus Vocal, Instrument, Bus and Drums starting points',
      'Sidechain with its own detection EQ',
      'Mid or side compression and stereo link',
      'Lookahead, auto gain and parallel mix',
      'Gentle saturation, with up to 8x oversampling',
    ],
    presets: 41,
    downloads: [mac(), win()],
  },
  {
    slug: 'gate1',
    name: 'gate1',
    kind: 'Gate and expander',
    status: 'Pre-release',
    tagline: 'A gate that stays out of the way.',
    blurb:
      'Three controls up front: threshold, depth and character. Character moves attack, hold and release together, so a kick or a noisy guitar is one turn away. The rest is one click under Show advanced.',
    features: [
      'Gate or duck mode',
      'Key filters to gate on the part of the sound that matters, with key listen',
      'External sidechain keying',
      'Lookahead and hysteresis against chatter',
      'Set threshold and depth on the graph',
    ],
    presets: 9,
    downloads: [mac(), win()],
  },
  {
    slug: 'delay1',
    name: 'delay1',
    kind: 'Delay',
    status: 'Pre-release',
    tagline: 'Tempo-synced echoes you can watch.',
    blurb:
      'Clean, tape, analog and lo-fi echoes, synced to your session or free. A live view shows the repeats as a trail or across the stereo field, so you can see what the feedback is doing.',
    features: [
      'Single, dual and ping-pong modes',
      'Tempo sync from 1/64 to 2 bars, straight, dotted or triplet, plus tap tempo',
      'Drive, wow, low cut and tone on the repeats',
      'Duck and gate the repeats from the input or a sidechain',
      'Freeze to hold the repeats as a pad',
    ],
    presets: 12,
    downloads: [mac(), win()],
  },
  {
    slug: 'reverb1',
    name: 'reverb1',
    kind: 'Reverb',
    status: 'In development',
    tagline: 'An algorithmic stereo reverb, coming next.',
    blurb:
      'The newest plugin in the suite, in development now. Three views show the tail, the room and the stereo field, with presets that walk you through the sound.',
    features: ['Algorithmic stereo reverb', 'Tail, Room and Field views', 'Shares its stereo view with delay1'],
    presets: 0,
    downloads: [mac(), win()],
  },
];
