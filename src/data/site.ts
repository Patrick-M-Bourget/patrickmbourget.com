export const links = {
  linkedin: 'https://www.linkedin.com/in/patrick-m-bourget',
  cachedrop: 'https://cachedrop.io',
};

export const nav = [
  { key: 'work', href: '/work', label: 'Work' },
  { key: 'digest', href: '/digest', label: 'The Morning Bounce' },
  { key: 'bench', href: '/local-models', label: 'Local models' },
  { key: 'plugins', href: '/plugins', label: 'Plugins' },
  { key: 'audio', href: '/audio', label: 'Liner notes' },
  { key: 'about', href: '/about', label: 'About' },
] as const;

/** Spotify playlists. Edit the playlists in Spotify; the embeds update on their own. */
export const playlists = {
  selectedWorks: { id: '1Py1xbSqZzY450tUlBfNfT', title: 'Selected works' },
  lately: { id: '2tI7epAKcGt3af0cJ3Kez2', title: "What I'm listening to" },
};

export const spotifyUrl = (id: string) => `https://open.spotify.com/playlist/${id}`;
