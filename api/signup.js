// Email signup for the free plugin downloads on /plugins.
// Each address is saved as one small JSON file in the private Vercel Blob store
// "plugin-signups" (signups/<email>.json), so a second signup overwrites the first.
// Nothing is emailed from here.

const BLOB_API = 'https://vercel.com/api/blob/';
const BLOB_API_VERSION = '13';
const EMAIL = /^[^\s@<>"',;:\/\\?#%]+@[^\s@<>"',;:\/\\?#%]+\.[^\s@<>"',;:\/\\?#%.]{2,}$/;
const PLUGINS = new Set(['all', 'eq1', 'comp1', 'gate1', 'delay1', 'reverb1']);

function readBody(req) {
  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = Object.fromEntries(new URLSearchParams(body));
    }
  }
  return body && typeof body === 'object' ? body : {};
}

export default async function handler(req, res) {
  const fromForm = !String(req.headers['content-type'] || '').includes('application/json');
  const done = (status, result) => {
    if (fromForm) {
      res.statusCode = 303;
      res.setHeader('Location', `/plugins?signup=${result}#download`);
      return res.end();
    }
    return res.status(status).json({ ok: result === 'ok', result });
  };

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, result: 'method' });
  }

  const origin = req.headers.origin;
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.host) return done(403, 'error');
    } catch {
      return done(403, 'error');
    }
  }

  const body = readBody(req);
  // Honeypot: people never see this field, so only bots fill it in.
  if (typeof body.company === 'string' && body.company.trim() !== '') return done(200, 'ok');

  const email = String(body.email ?? '').trim().toLowerCase();
  if (email.length < 6 || email.length > 254 || !EMAIL.test(email)) return done(400, 'invalid');
  const plugin = PLUGINS.has(body.plugin) ? body.plugin : 'all';

  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return done(500, 'error');
  const storeId = token.split('_')[3] || '';

  const record = JSON.stringify({ email, plugin, signedUpAt: new Date().toISOString(), page: '/plugins' });
  const pathname = `signups/${email}.json`;

  try {
    const r = await fetch(`${BLOB_API}?${new URLSearchParams({ pathname })}`, {
      method: 'PUT',
      headers: {
        authorization: `Bearer ${token}`,
        'x-api-version': BLOB_API_VERSION,
        'x-vercel-blob-store-id': storeId,
        'x-vercel-blob-access': 'private',
        'x-content-type': 'application/json',
        'x-add-random-suffix': '0',
        'x-allow-overwrite': '1',
      },
      body: record,
    });
    if (!r.ok) {
      console.error('signup store failed', r.status, (await r.text()).slice(0, 300));
      return done(502, 'error');
    }
  } catch (err) {
    console.error('signup store error', err);
    return done(502, 'error');
  }
  return done(200, 'ok');
}
