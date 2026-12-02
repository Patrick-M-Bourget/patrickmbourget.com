// Tiny synthesized sound effects. No audio files; muted until the player opts in.

type Ctor = typeof AudioContext;

export class Sfx {
  muted = true;
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (!muted) this.unlock();
  }

  /** Create or resume the audio context. Call from a user gesture. */
  unlock(): void {
    if (this.muted) return;
    if (!this.ctx) {
      const AC: Ctor | undefined =
        window.AudioContext ?? (window as unknown as { webkitAudioContext?: Ctor }).webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.22;
      this.master.connect(this.ctx.destination);
      const len = Math.floor(this.ctx.sampleRate * 0.5);
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
  }

  private ready(): AudioContext | null {
    if (this.muted || !this.ctx || !this.master || this.ctx.state !== 'running') return null;
    return this.ctx;
  }

  private tone(from: number, to: number, dur: number, type: OscillatorType, vol: number, delay = 0): void {
    const ctx = this.ready();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g).connect(this.master!);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private noise(dur: number, vol: number, freq: number): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuf) return;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq, t);
    filter.frequency.exponentialRampToValueAtTime(100, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(filter).connect(g).connect(this.master!);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  shoot(): void {
    this.tone(760, 1400, 0.07, 'square', 0.08);
  }
  hit(): void {
    this.noise(0.06, 0.25, 4000);
  }
  destroy(): void {
    this.noise(0.16, 0.35, 2400);
    this.tone(320, 70, 0.16, 'triangle', 0.25);
  }
  penalty(): void {
    this.tone(200, 160, 0.14, 'square', 0.1);
  }
  hurt(): void {
    this.noise(0.4, 0.4, 1200);
    this.tone(420, 60, 0.4, 'sawtooth', 0.15);
  }
  step(): void {
    this.tone(110, 90, 0.06, 'triangle', 0.12);
  }
  bonusAppear(): void {
    this.tone(500, 700, 0.12, 'sine', 0.12);
  }
  bonus(): void {
    [660, 880, 1320].forEach((f, i) => this.tone(f, f, 0.1, 'square', 0.08, i * 0.07));
  }
  wave(): void {
    [523, 659, 784, 1047].forEach((f, i) => this.tone(f, f, 0.14, 'triangle', 0.2, i * 0.09));
  }
  over(): void {
    [392, 330, 262, 196].forEach((f, i) => this.tone(f, f * 0.98, 0.2, 'triangle', 0.2, i * 0.14));
  }
}
