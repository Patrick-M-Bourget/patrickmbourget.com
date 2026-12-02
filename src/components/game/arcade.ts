// CacheDrop Arcade: a small fixed shooter. Blast the junk filling your Mac,
// leave the protected folders alone. Canvas only, no dependencies.

import { Sfx } from './sfx';

type Kind = 'file' | 'folder';
type Screen = 'title' | 'playing' | 'paused' | 'waveclear' | 'gameover';

interface JunkType {
  label: string;
  name: string;
  gb: number;
  hp: number;
  color: string;
  kind: Kind;
}
interface Junk {
  t: JunkType;
  x: number;
  y: number;
  hp: number;
  alive: boolean;
  flash: number;
}
interface Bullet {
  x: number;
  y: number;
}
interface Shot {
  x: number;
  y: number;
  vy: number;
  spin: number;
}
interface Bunker {
  x: number;
  y: number;
  cells: Uint8Array;
  label: string;
}
interface Debris {
  t: JunkType;
  x: number;
  y: number;
  age: number;
  dur: number;
}
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  color: string;
}
interface Floater {
  x: number;
  y: number;
  text: string;
  life: number;
  color: string;
}
interface Bonus {
  x: number;
  dir: number;
}

const SMALL: JunkType[] = [
  { label: 'LOG', name: 'Old logs', gb: 0.4, hp: 1, color: '#A1A1AA', kind: 'file' },
  { label: 'TMP', name: 'Temp files', gb: 0.6, hp: 1, color: '#D4D4D8', kind: 'file' },
  { label: 'ZIP', name: 'Forgotten archive', gb: 1.1, hp: 1, color: '#FFD60A', kind: 'file' },
];
const MEDIUM: JunkType[] = [
  { label: 'DMG', name: 'Old installer', gb: 1.8, hp: 1, color: '#FF9F0A', kind: 'file' },
  { label: 'npm', name: 'node_modules', gb: 2.4, hp: 1, color: '#30D158', kind: 'folder' },
  { label: 'WAV', name: 'Sample cache', gb: 3.1, hp: 1, color: '#FF6482', kind: 'file' },
  { label: 'PKG', name: 'Leftover package', gb: 1.5, hp: 1, color: '#FFB340', kind: 'file' },
];
const HEAVY: JunkType[] = [
  { label: 'Xcode', name: 'DerivedData', gb: 6.2, hp: 2, color: '#BF5AF2', kind: 'folder' },
  { label: 'Docker', name: 'Docker image', gb: 8.5, hp: 3, color: '#64D2FF', kind: 'folder' },
  { label: 'Render', name: 'Render cache', gb: 5.4, hp: 2, color: '#FF375F', kind: 'folder' },
];
const BONUS = { name: 'Old iOS backup', gb: 32, w: 66, h: 18 };
const BUNKER_LABELS = ['Photos', 'Music', 'Projects', 'Documents'];

const C = {
  bg: '#0B0B10',
  dot: 'rgba(255,255,255,0.05)',
  ink: '#F5F5F7',
  muted: '#8E8E93',
  accent: '#4D97FF',
  danger: '#FF453A',
  amber: '#FF9F0A',
  success: '#30D158',
  bunker: '#3A3A4C',
  bunkerEdge: '#5A5A70',
};
const BALL = ['#FF453A', '#FFD60A', '#30D158', '#0A84FF'];
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const SANS = 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif';

const CARD_W = 40;
const CARD_H = 28;
const COL_GAP = 52;
const ROW_GAP = 36;
const HUD_H = 44;
const CELL = 4;
const B_COLS = 12;
const B_ROWS = 7;
const PLAYER_H = 34;
const PLAYER_W = 26;
const LIVES = 3;

// The CacheDrop mark: a drop with a check cut out (even-odd), on a 1024 grid.
const MARK_D =
  'M533.57 282.41 C520.43 265.84 503.57 265.84 490.43 282.41 C442.64 342.71 332 492.78 332 590 C332 689 413 768 512 768 C611 768 692 689 692 590 C692 492.78 581.36 342.71 533.57 282.41 Z M451.68 564.32 L488 600.64 L576.32 512.32 A25 25 0 0 1 611.68 547.68 L505.68 653.68 A25 25 0 0 1 470.32 653.68 L416.32 599.68 A25 25 0 0 1 451.68 564.32 Z';

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);
const gb = (n: number) => `${n.toFixed(1)} GB`;

function rgba(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

function store(key: string, value?: string): string | null {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable: play on without it */
  }
  return null;
}

export function mountArcade(root: HTMLElement): void {
  const stage = root.querySelector<HTMLElement>('.arcade-stage')!;
  const canvas = root.querySelector<HTMLCanvasElement>('canvas')!;
  const ctx = canvas.getContext('2d')!;
  const overlays = root.querySelectorAll<HTMLElement>('[data-screen]');
  const soundBtn = root.querySelector<HTMLButtonElement>('[data-action="sound"]')!;
  const pauseBtn = root.querySelector<HTMLButtonElement>('[data-action="pause"]')!;
  const bestEls = root.querySelectorAll<HTMLElement>('[data-best]');
  const finalEl = root.querySelector<HTMLElement>('[data-final]')!;
  const reasonEl = root.querySelector<HTMLElement>('[data-reason]')!;
  const recordEl = root.querySelector<HTMLElement>('[data-record]')!;
  const liveEl = root.querySelector<HTMLElement>('[data-live]')!;
  const mark = new Path2D(MARK_D);
  const sfx = new Sfx();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  // World size in logical pixels, fixed for the length of a game.
  let W = 560;
  let H = 448;
  let view = { s: 1, ox: 0, oy: 0, dpr: 1 };

  let screen: Screen = 'title';
  let score = 0;
  let best = parseFloat(store('cachedrop-arcade-best') ?? '0') || 0;
  let lives = LIVES;
  let wave = 1;
  let waveTotal = 1;
  let waveFreed = 0;
  let banner = 0;

  const player = { x: 0, y: 0, inv: 0, cool: 0 };
  let junk: Junk[] = [];
  let fx = 0;
  let fy = 0;
  let fdir = 1;
  let bullets: Bullet[] = [];
  let shots: Shot[] = [];
  let bunkers: Bunker[] = [];
  let debris: Debris[] = [];
  let particles: Particle[] = [];
  let floaters: Floater[] = [];
  let bonus: Bonus | null = null;
  let bonusTimer = 0;
  let fireTimer = 0;
  let shake = 0;
  let trashPop = 0;
  let time = 0;

  const keys = { left: false, right: false, fire: false };
  let pointerId: number | null = null;
  let pointerX = 0;

  // ---------- layout ----------

  function measure(resetWorld: boolean): void {
    const r = stage.getBoundingClientRect();
    const cw = Math.max(1, r.width);
    const ch = Math.max(1, r.height);
    if (resetWorld) {
      W = clamp(Math.round(cw), 360, 560);
      H = Math.round((W * ch) / cw);
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    const s = Math.min(cw / W, ch / H);
    view = { s, ox: (cw - W * s) / 2, oy: (ch - H * s) / 2, dpr };
  }

  function toWorldX(clientX: number): number {
    const r = canvas.getBoundingClientRect();
    return (clientX - r.left - view.ox) / view.s;
  }

  function rowsForWave(w: number): JunkType[] {
    const pick = (arr: JunkType[], i: number) => arr[(i + w) % arr.length];
    if (w === 1) return [pick(MEDIUM, 0), pick(MEDIUM, 1), pick(SMALL, 0), pick(SMALL, 1)];
    if (w < 4) return [pick(HEAVY, 0), pick(MEDIUM, 0), pick(MEDIUM, 1), pick(SMALL, 0), pick(SMALL, 1)];
    return [pick(HEAVY, 0), pick(HEAVY, 1), pick(MEDIUM, 0), pick(MEDIUM, 1), pick(SMALL, 0)];
  }

  function buildBunkers(): void {
    const n = W < 440 ? 3 : 4;
    const bw = B_COLS * CELL;
    bunkers = [];
    for (let i = 0; i < n; i++) {
      const cells = new Uint8Array(B_COLS * B_ROWS);
      for (let r = 0; r < B_ROWS; r++) {
        for (let c = 0; c < B_COLS; c++) {
          // A folder: a tab on the top-left, then the body.
          cells[r * B_COLS + c] = r === 0 && c > 4 ? 0 : 1;
        }
      }
      bunkers.push({
        x: Math.round((W / n) * (i + 0.5) - bw / 2),
        y: H - 104,
        cells,
        label: BUNKER_LABELS[i],
      });
    }
  }

  function startWave(w: number): void {
    wave = w;
    const cols = W < 440 ? 6 : 8;
    const width = (cols - 1) * COL_GAP + CARD_W;
    const x0 = (W - width) / 2;
    const y0 = HUD_H + 22 + Math.min(w - 1, 4) * 8;
    junk = [];
    rowsForWave(w).forEach((t, row) => {
      for (let c = 0; c < cols; c++) {
        junk.push({ t, x: x0 + c * COL_GAP, y: y0 + row * ROW_GAP, hp: t.hp, alive: true, flash: 0 });
      }
    });
    waveTotal = junk.reduce((sum, j) => sum + j.t.gb, 0);
    waveFreed = 0;
    fx = 0;
    fy = 0;
    fdir = 1;
    bullets = [];
    shots = [];
    bonus = null;
    bonusTimer = rand(14, 22);
    fireTimer = 1.2;
    buildBunkers();
    screen = screen === 'title' ? 'title' : 'playing';
  }

  function newGame(): void {
    measure(true);
    score = 0;
    lives = LIVES;
    debris = [];
    particles = [];
    floaters = [];
    player.x = W / 2;
    player.y = H - 30;
    player.inv = 0;
    player.cool = 0;
    screen = 'playing';
    startWave(1);
  }

  // ---------- screens ----------

  function show(name: Screen, moveFocus = true): void {
    screen = name;
    overlays.forEach((el) => {
      el.hidden = el.dataset.screen !== name;
    });
    stage.classList.toggle('is-playing', name === 'playing' || name === 'waveclear');
    pauseBtn.disabled = !(name === 'playing' || name === 'waveclear' || name === 'paused');
    pauseBtn.textContent = name === 'paused' ? 'Resume' : 'Pause';
    if (!moveFocus) return;
    const focusable = root.querySelector<HTMLElement>(`[data-screen="${name}"] [data-autofocus]`);
    if (focusable) focusable.focus({ preventScroll: true });
    else if (name === 'playing') stage.focus({ preventScroll: true });
  }

  let pausedFrom: Screen = 'playing';
  function pause(): void {
    if (screen !== 'playing' && screen !== 'waveclear') return;
    pausedFrom = screen;
    keys.left = keys.right = keys.fire = false;
    pointerId = null;
    show('paused');
  }
  function resume(): void {
    if (screen !== 'paused') return;
    show(pausedFrom);
    if (pausedFrom === 'waveclear') stage.focus({ preventScroll: true });
    last = performance.now();
  }

  function start(): void {
    sfx.unlock();
    newGame();
    show('playing');
    last = performance.now();
  }

  function gameOver(reason: 'lives' | 'reached'): void {
    const record = score > best && score > 0;
    if (record) {
      best = score;
      store('cachedrop-arcade-best', best.toFixed(2));
    }
    bestEls.forEach((el) => (el.textContent = gb(best)));
    finalEl.textContent = gb(score);
    reasonEl.textContent =
      reason === 'reached'
        ? 'The junk reached your drive.'
        : 'Too many “disk full” warnings got through.';
    recordEl.textContent = record ? 'New best.' : `Your best: ${gb(best)}`;
    liveEl.textContent = `Game over. You freed ${gb(score)}.`;
    sfx.over();
    show('gameover');
  }

  // ---------- effects ----------

  function burst(x: number, y: number, color: string, n: number): void {
    if (reduced.matches) return;
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2);
      const v = rand(40, 160);
      const max = rand(0.3, 0.7);
      particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: max, max, color });
    }
  }

  function float(x: number, y: number, text: string, color: string): void {
    floaters.push({ x, y, text, life: 1.1, color });
  }

  function freed(amount: number, x: number, y: number, name: string): void {
    score += amount;
    waveFreed += amount;
    float(x, y, `+${gb(amount)} ${name}`, C.ink);
  }

  // ---------- simulation ----------

  function erode(b: Bunker, px: number, py: number, radius: number): boolean {
    const c = Math.floor((px - b.x) / CELL);
    const r = Math.floor((py - b.y) / CELL);
    if (c < 0 || r < 0 || c >= B_COLS || r >= B_ROWS || !b.cells[r * B_COLS + c]) return false;
    for (let dr = -radius; dr <= radius; dr++) {
      for (let dc = -radius; dc <= radius; dc++) {
        const rr = r + dr;
        const cc = c + dc;
        if (rr < 0 || cc < 0 || rr >= B_ROWS || cc >= B_COLS) continue;
        if (dr === 0 && dc === 0) b.cells[rr * B_COLS + cc] = 0;
        else if (Math.random() < 0.45) b.cells[rr * B_COLS + cc] = 0;
      }
    }
    return true;
  }

  function hitBunker(x: number, y: number): Bunker | null {
    for (const b of bunkers) {
      if (x >= b.x && x < b.x + B_COLS * CELL && y >= b.y && y < b.y + B_ROWS * CELL && erode(b, x, y, 1)) {
        return b;
      }
    }
    return null;
  }

  function update(dt: number): void {
    time += dt;
    updateEffects(dt);
    if (screen === 'waveclear') {
      banner -= dt;
      if (banner <= 0) {
        screen = 'playing';
        startWave(wave + 1);
      }
      return;
    }
    if (screen !== 'playing') return;

    // Player
    let dir = (keys.left ? -1 : 0) + (keys.right ? 1 : 0);
    let speed = 240;
    if (pointerId !== null) {
      const d = pointerX - player.x;
      dir = Math.abs(d) < 1.5 ? 0 : Math.sign(d) * Math.min(1, Math.abs(d) / 10);
      speed = 340;
    }
    player.x = clamp(player.x + dir * speed * dt, PLAYER_W / 2 + 4, W - PLAYER_W / 2 - 4);
    player.cool -= dt;
    player.inv = Math.max(0, player.inv - dt);
    const firing = keys.fire || pointerId !== null;
    if (firing && player.cool <= 0 && bullets.length < 2) {
      bullets.push({ x: player.x, y: player.y - PLAYER_H / 2 });
      player.cool = pointerId !== null ? 0.36 : 0.3;
      sfx.shoot();
    }

    // Formation
    const alive = junk.filter((j) => j.alive);
    const left = alive.length / junk.length;
    const fspeed = (16 + wave * 4) * (1 + 2.4 * (1 - left));
    fx += fdir * fspeed * dt;
    let minX = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const j of alive) {
      minX = Math.min(minX, j.x + fx);
      maxX = Math.max(maxX, j.x + fx + CARD_W);
      maxY = Math.max(maxY, j.y + fy + CARD_H);
      j.flash = Math.max(0, j.flash - dt);
    }
    if ((fdir > 0 && maxX > W - 8) || (fdir < 0 && minX < 8)) {
      fx -= fdir * (fdir > 0 ? maxX - (W - 8) : 8 - minX);
      fdir = -fdir;
      fy += 12;
      sfx.step();
    }
    // Junk that reaches a folder crushes it.
    for (const j of alive) {
      const top = j.y + fy;
      for (const b of bunkers) {
        if (top + CARD_H < b.y) continue;
        for (let r = 0; r < B_ROWS; r++) {
          for (let c = 0; c < B_COLS; c++) {
            const cx = b.x + c * CELL;
            const cy = b.y + r * CELL;
            if (cx + CELL > j.x + fx && cx < j.x + fx + CARD_W && cy + CELL > top && cy < top + CARD_H) {
              b.cells[r * B_COLS + c] = 0;
            }
          }
        }
      }
    }
    if (maxY >= player.y - PLAYER_H / 2) {
      gameOver('reached');
      return;
    }

    // Enemy fire from the lowest junk in a random column.
    fireTimer -= dt;
    if (fireTimer <= 0 && alive.length && shots.length < 2 + wave) {
      const shooter = alive[Math.floor(Math.random() * alive.length)];
      let low = shooter;
      for (const j of alive) if (j.x === shooter.x && j.y > low.y) low = j;
      shots.push({ x: low.x + fx + CARD_W / 2, y: low.y + fy + CARD_H, vy: 150 + wave * 14, spin: 0 });
      fireTimer = rand(0.5, 1.4) * Math.max(0.35, 1 - wave * 0.08);
    }

    // Bonus
    bonusTimer -= dt;
    if (!bonus && bonusTimer <= 0) {
      const dir = Math.random() < 0.5 ? 1 : -1;
      bonus = { x: dir > 0 ? -BONUS.w : W, dir };
      sfx.bonusAppear();
    }
    if (bonus) {
      bonus.x += bonus.dir * 85 * dt;
      if (bonus.x > W + 4 || bonus.x < -BONUS.w - 4) {
        bonus = null;
        bonusTimer = rand(18, 28);
      }
    }

    // Player bullets
    bullets = bullets.filter((b) => {
      b.y -= 470 * dt;
      if (b.y < HUD_H) return false;
      if (bonus && b.x > bonus.x && b.x < bonus.x + BONUS.w && b.y > HUD_H + 4 && b.y < HUD_H + 4 + BONUS.h) {
        freed(BONUS.gb, bonus.x + BONUS.w / 2, HUD_H + 12, BONUS.name);
        burst(bonus.x + BONUS.w / 2, HUD_H + 13, C.accent, 24);
        sfx.bonus();
        bonus = null;
        bonusTimer = rand(18, 28);
        return false;
      }
      for (const j of junk) {
        if (!j.alive) continue;
        const ax = j.x + fx;
        const ay = j.y + fy;
        if (b.x >= ax && b.x <= ax + CARD_W && b.y >= ay && b.y <= ay + CARD_H) {
          j.hp -= 1;
          j.flash = 0.08;
          if (j.hp <= 0) {
            j.alive = false;
            freed(j.t.gb, ax + CARD_W / 2, ay, j.t.name);
            debris.push({ t: j.t, x: ax, y: ay, age: 0, dur: reduced.matches ? 0.25 : 0.6 });
            burst(ax + CARD_W / 2, ay + CARD_H / 2, j.t.color, 10);
            sfx.destroy();
          } else {
            burst(b.x, b.y, j.t.color, 4);
            sfx.hit();
          }
          return false;
        }
      }
      for (const s of shots) {
        if (Math.abs(s.x - b.x) < 6 && Math.abs(s.y - b.y) < 9) {
          s.y = H + 100;
          burst(b.x, b.y, C.ink, 6);
          sfx.hit();
          return false;
        }
      }
      if (hitBunker(b.x, b.y)) {
        const cost = Math.min(score, 0.2);
        score -= cost;
        float(b.x, b.y - 6, 'Protected', C.danger);
        sfx.penalty();
        return false;
      }
      return true;
    });

    // Enemy shots
    shots = shots.filter((s) => {
      s.y += s.vy * dt;
      s.spin += dt * 9;
      if (s.y > H) return false;
      if (hitBunker(s.x, s.y + 5)) {
        burst(s.x, s.y, C.bunkerEdge, 4);
        return false;
      }
      if (
        player.inv <= 0 &&
        Math.abs(s.x - player.x) < PLAYER_W / 2 &&
        s.y + 5 > player.y - PLAYER_H / 2 + 6 &&
        s.y - 5 < player.y + PLAYER_H / 2
      ) {
        lives -= 1;
        player.inv = 1.6;
        if (!reduced.matches) shake = 0.35;
        burst(player.x, player.y, C.accent, 22);
        sfx.hurt();
        if (lives <= 0) gameOver('lives');
        return false;
      }
      return true;
    });

    if (screen === 'playing' && junk.every((j) => !j.alive)) {
      screen = 'waveclear';
      banner = 2.4;
      bullets = [];
      shots = [];
      bonus = null;
      liveEl.textContent = `Wave ${wave} cleared. ${gb(waveFreed)} freed.`;
      sfx.wave();
    }
  }

  function updateEffects(dt: number): void {
    shake = Math.max(0, shake - dt);
    trashPop = Math.max(0, trashPop - dt * 3);
    debris = debris.filter((d) => {
      d.age += dt;
      if (d.age >= d.dur) {
        trashPop = 1;
        return false;
      }
      return true;
    });
    particles = particles.filter((p) => {
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 160 * dt;
      return p.life > 0;
    });
    floaters = floaters.filter((f) => {
      f.life -= dt;
      f.y -= 26 * dt;
      return f.life > 0;
    });
  }

  // ---------- drawing ----------

  function drawCard(t: JunkType, hp: number, flash: number): void {
    const w = CARD_W;
    const h = CARD_H;
    const l = -w / 2;
    const tp = -h / 2;
    ctx.beginPath();
    if (t.kind === 'file') {
      ctx.moveTo(l, tp);
      ctx.lineTo(l + w - 9, tp);
      ctx.lineTo(l + w, tp + 9);
      ctx.lineTo(l + w, tp + h);
      ctx.lineTo(l, tp + h);
    } else {
      ctx.moveTo(l, tp + 5);
      ctx.lineTo(l, tp);
      ctx.lineTo(l + 15, tp);
      ctx.lineTo(l + 19, tp + 5);
      ctx.lineTo(l + w, tp + 5);
      ctx.lineTo(l + w, tp + h);
      ctx.lineTo(l, tp + h);
    }
    ctx.closePath();
    ctx.fillStyle = rgba(t.color, 0.16);
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = t.color;
    ctx.stroke();
    if (t.kind === 'file') {
      ctx.beginPath();
      ctx.moveTo(l + w - 9, tp);
      ctx.lineTo(l + w - 9, tp + 9);
      ctx.lineTo(l + w, tp + 9);
      ctx.stroke();
    }
    ctx.fillStyle = t.color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${t.label.length > 4 ? 8 : 9}px ${MONO}`;
    ctx.fillText(t.label, 0, t.kind === 'folder' ? 1 : -2);
    ctx.font = `500 7px ${MONO}`;
    ctx.fillStyle = rgba(t.color, 0.75);
    ctx.fillText(`${t.gb}G`, 0, t.kind === 'folder' ? 9 : 8);
    if (hp < t.hp) {
      // Cracks for each hit taken.
      ctx.strokeStyle = C.bg;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(l + 6, tp + 6);
      ctx.lineTo(l + 13, tp + 13);
      ctx.lineTo(l + 9, tp + 20);
      if (t.hp - hp > 1) {
        ctx.moveTo(l + w - 5, tp + h - 4);
        ctx.lineTo(l + w - 13, tp + h - 11);
        ctx.lineTo(l + w - 9, tp + 8);
      }
      ctx.stroke();
    }
    if (flash > 0) {
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.fillRect(l, tp, w, h);
    }
  }

  function drawMark(x: number, y: number, height: number, color: string): void {
    const s = height / 510;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.translate(-512, -516);
    ctx.fillStyle = color;
    ctx.fill(mark, 'evenodd');
    ctx.restore();
  }

  function drawTrash(x: number, y: number): void {
    const s = 1 + trashPop * 0.25;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.strokeStyle = trashPop > 0 ? C.accent : C.muted;
    ctx.lineWidth = 1.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-7, -5);
    ctx.lineTo(7, -5);
    ctx.moveTo(-2.5, -5);
    ctx.lineTo(-2.5, -7.5);
    ctx.lineTo(2.5, -7.5);
    ctx.lineTo(2.5, -5);
    ctx.moveTo(-5.5, -5);
    ctx.lineTo(-4.5, 7);
    ctx.lineTo(4.5, 7);
    ctx.lineTo(5.5, -5);
    ctx.moveTo(-1.5, -2);
    ctx.lineTo(-1.5, 4);
    ctx.moveTo(1.5, -2);
    ctx.lineTo(1.5, 4);
    ctx.stroke();
    ctx.restore();
  }

  function drawHud(): void {
    ctx.textBaseline = 'middle';
    drawTrash(18, 18);
    ctx.fillStyle = C.ink;
    ctx.textAlign = 'left';
    ctx.font = `600 13px ${SANS}`;
    ctx.fillText(`${gb(score)} freed`, 32, 18);

    for (let i = 0; i < LIVES; i++) {
      drawMark(W - 16 - i * 14, 18, 14, i < lives ? C.accent : 'rgba(255,255,255,0.15)');
    }
    ctx.textAlign = 'right';
    ctx.font = `500 11px ${SANS}`;
    ctx.fillStyle = C.muted;
    ctx.fillText(`Wave ${wave}`, W - 16 - LIVES * 14, 18);

    // Disk usage drains as the wave is cleared.
    const remaining = junk.reduce((sum, j) => sum + (j.alive ? j.t.gb : 0), 0) / waveTotal;
    const full = Math.round(62 + 37 * remaining);
    const color = remaining > 0.66 ? C.danger : remaining > 0.33 ? C.amber : C.success;
    ctx.textAlign = 'center';
    ctx.fillStyle = C.muted;
    ctx.font = `500 10px ${SANS}`;
    if (W >= 440) ctx.fillText(`Macintosh HD · ${full}% full`, W / 2, 18);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(12, 34, W - 24, 3);
    ctx.fillStyle = color;
    ctx.fillRect(12, 34, (W - 24) * (full / 100), 3);
  }

  function render(): void {
    const { s, ox, oy, dpr } = view;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);

    ctx.fillStyle = C.dot;
    for (let x = 12; x < W; x += 24) for (let y = HUD_H + 12; y < H; y += 24) ctx.fillRect(x, y, 1, 1);

    ctx.save();
    if (shake > 0) ctx.translate(rand(-3, 3) * shake * 3, rand(-3, 3) * shake * 3);

    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(0, H - 8, W, 1);

    // Protected folders
    for (const b of bunkers) {
      for (let r = 0; r < B_ROWS; r++) {
        for (let c = 0; c < B_COLS; c++) {
          if (!b.cells[r * B_COLS + c]) continue;
          ctx.fillStyle = r === 0 || (r === 1 && c > 4) ? C.bunkerEdge : C.bunker;
          ctx.fillRect(b.x + c * CELL, b.y + r * CELL, CELL, CELL);
        }
      }
      ctx.fillStyle = C.muted;
      ctx.font = `500 8px ${SANS}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(b.label, b.x + (B_COLS * CELL) / 2, b.y + B_ROWS * CELL + 4);
    }

    // Junk
    for (const j of junk) {
      if (!j.alive) continue;
      ctx.save();
      ctx.translate(j.x + fx + CARD_W / 2, j.y + fy + CARD_H / 2);
      drawCard(j.t, j.hp, j.flash);
      ctx.restore();
    }

    // Bonus: an old backup drifting across the top.
    if (bonus) {
      const bx = bonus.x;
      const by = HUD_H + 4;
      ctx.fillStyle = rgba(C.accent, 0.16);
      ctx.strokeStyle = C.accent;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bx, by, BONUS.w, BONUS.h, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = C.accent;
      ctx.font = `700 8px ${MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`iOS Backup ${BONUS.gb}G`, bx + BONUS.w / 2, by + BONUS.h / 2 + 0.5);
    }

    // Player bullets
    ctx.fillStyle = C.accent;
    for (const b of bullets) {
      ctx.beginPath();
      ctx.roundRect(b.x - 1.5, b.y - 5, 3, 10, 1.5);
      ctx.fill();
    }

    // Spinning beachballs
    for (const sh of shots) {
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.arc(sh.x, sh.y, 5, sh.spin + (i * Math.PI) / 2, sh.spin + ((i + 1) * Math.PI) / 2);
        ctx.closePath();
        ctx.fillStyle = BALL[i];
        ctx.fill();
      }
    }

    // Player
    if (screen !== 'gameover' && (player.inv <= 0 || Math.floor(time * 12) % 2 === 0)) {
      ctx.shadowColor = C.accent;
      ctx.shadowBlur = 14;
      drawMark(player.x, player.y, PLAYER_H, C.accent);
      ctx.shadowBlur = 0;
    }

    // Debris flies into the Trash.
    for (const d of debris) {
      const k = d.age / d.dur;
      ctx.save();
      if (reduced.matches) {
        ctx.globalAlpha = 1 - k;
        ctx.translate(d.x + CARD_W / 2, d.y + CARD_H / 2);
      } else {
        const e = k * k;
        const x = d.x + CARD_W / 2 + (18 - d.x - CARD_W / 2) * e;
        const y = d.y + CARD_H / 2 + (18 - d.y - CARD_H / 2) * e - Math.sin(k * Math.PI) * 30;
        ctx.translate(x, y);
        ctx.rotate(k * 6);
        ctx.scale(1 - 0.8 * k, (1 - 0.8 * k) * (1 - 0.4 * Math.sin(k * Math.PI)));
      }
      drawCard(d.t, d.t.hp, 0);
      ctx.restore();
    }

    for (const p of particles) {
      ctx.globalAlpha = p.life / p.max;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
    }
    ctx.globalAlpha = 1;

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 10px ${SANS}`;
    for (const f of floaters) {
      ctx.globalAlpha = Math.min(1, f.life * 2);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, clamp(f.x, 60, W - 60), f.y);
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    drawHud();

    if (screen === 'waveclear') {
      ctx.fillStyle = 'rgba(11,11,16,0.7)';
      ctx.fillRect(0, H / 2 - 40, W, 80);
      ctx.textAlign = 'center';
      ctx.fillStyle = C.ink;
      ctx.font = `600 22px ${SANS}`;
      ctx.fillText(`Wave ${wave} cleared`, W / 2, H / 2 - 10);
      ctx.fillStyle = C.success;
      ctx.font = `500 13px ${SANS}`;
      ctx.fillText(`${gb(waveFreed)} freed`, W / 2, H / 2 + 18);
    }
  }

  // ---------- loop ----------

  let last = performance.now();
  function frame(now: number): void {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (screen !== 'paused') update(dt);
    render();
    requestAnimationFrame(frame);
  }

  // ---------- input ----------

  const ownsFocus = () => root.contains(document.activeElement);

  window.addEventListener('keydown', (e) => {
    if (!ownsFocus()) return;
    const k = e.key;
    const active = screen === 'playing' || screen === 'waveclear';
    if ((k === 'p' || k === 'P' || k === 'Escape') && (active || screen === 'paused')) {
      if (screen === 'paused') resume();
      else pause();
      e.preventDefault();
      return;
    }
    if (!active) return;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') keys.left = true;
    else if (k === 'ArrowRight' || k === 'd' || k === 'D') keys.right = true;
    else if (k === ' ' || k === 'ArrowUp' || k === 'w' || k === 'W') keys.fire = true;
    else return;
    e.preventDefault();
  });
  window.addEventListener('keyup', (e) => {
    const k = e.key;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') keys.left = false;
    else if (k === 'ArrowRight' || k === 'd' || k === 'D') keys.right = false;
    else if (k === ' ' || k === 'ArrowUp' || k === 'w' || k === 'W') keys.fire = false;
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (screen !== 'playing' && screen !== 'waveclear') return;
    pointerId = e.pointerId;
    pointerX = toWorldX(e.clientX);
    canvas.setPointerCapture(e.pointerId);
    stage.focus({ preventScroll: true });
    e.preventDefault();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerId === pointerId) pointerX = toWorldX(e.clientX);
  });
  const release = (e: PointerEvent) => {
    if (e.pointerId === pointerId) pointerId = null;
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);

  root.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    if (action === 'start') start();
    else if (action === 'resume') resume();
    else if (action === 'pause') {
      if (screen === 'paused') resume();
      else pause();
    } else if (action === 'sound') {
      sfx.setMuted(!sfx.muted);
      store('cachedrop-arcade-sound', sfx.muted ? 'off' : 'on');
      syncSound();
    }
    // Keep the keys on the game after tapping a control mid-play.
    if (screen === 'playing' || screen === 'waveclear') stage.focus({ preventScroll: true });
  });

  // Pause whenever the game stops being the thing you're looking at.
  root.addEventListener('focusout', (e) => {
    const next = e.relatedTarget as Node | null;
    if (!next || !root.contains(next)) pause();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });
  window.addEventListener('blur', pause);
  new IntersectionObserver(
    (entries) => {
      if (entries.some((en) => !en.isIntersecting)) pause();
    },
    { threshold: 0.4 },
  ).observe(stage);
  new ResizeObserver(() => {
    measure(screen === 'title');
    if (screen === 'title') {
      player.x = W / 2;
      player.y = H - 30;
      startWave(1);
    }
  }).observe(stage);

  function syncSound(): void {
    soundBtn.setAttribute('aria-pressed', String(!sfx.muted));
    soundBtn.textContent = sfx.muted ? 'Sound off' : 'Sound on';
  }

  // ---------- boot ----------

  sfx.setMuted(store('cachedrop-arcade-sound') !== 'on');
  syncSound();
  bestEls.forEach((el) => (el.textContent = gb(best)));
  measure(true);
  player.x = W / 2;
  player.y = H - 30;
  startWave(1);
  show('title', false);
  requestAnimationFrame(frame);
}
