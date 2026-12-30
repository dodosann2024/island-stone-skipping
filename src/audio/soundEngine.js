// 程序化 Web Audio 音景
export class SoundEngine {
  constructor() { this.ctx = null; this.muted = false; this.seaLevel = 1; this.fireLevel = 0; }

  init() {
    if (this.ctx) { this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const c = this.ctx = new AC();
    this.master = c.createGain();
    this.master.gain.value = this.muted ? 0 : 0.8;
    this.master.connect(c.destination);
    const len = c.sampleRate * 2;
    this.noise = c.createBuffer(1, len, c.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    // 海浪
    const src = c.createBufferSource(); src.buffer = this.noise; src.loop = true;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520;
    this.sea = c.createGain(); this.sea.gain.value = 0.12;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.11;
    const lfoG = c.createGain(); lfoG.gain.value = 0.07;
    lfo.connect(lfoG).connect(this.sea.gain);
    this.seaOut = c.createGain();
    src.connect(lp).connect(this.sea).connect(this.seaOut).connect(this.master);
    src.start(); lfo.start();
  }

  setMuted(m) { this.muted = m; if (this.master) this.master.gain.value = m ? 0 : 0.8; }

  burst(freq, dur, vol, type = 'bandpass', q = 1) {
    const c = this.ctx; if (!c || this.muted) return;
    const s = c.createBufferSource(); s.buffer = this.noise;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = c.createGain(), t = c.currentTime;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(this.master);
    s.start(t, Math.random()); s.stop(t + dur + 0.02);
  }
  tone(f0, f1, dur, vol, delay = 0) {
    const c = this.ctx; if (!c || this.muted) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + delay;
    o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + dur + 0.02);
  }
  skip(n) { n = Math.min(n, 24) * 0.6; this.tone(500 + n * 45, 1100 + n * 50, 0.09, 0.12); this.burst(1800, 0.18, 0.12, 'bandpass', 0.8); }
  sink() { this.tone(320, 120, 0.25, 0.14); this.burst(700, 0.5, 0.18, 'lowpass'); }
  step(wood) { this.burst(wood ? 420 : 900, wood ? 0.07 : 0.1, wood ? 0.08 : 0.035, wood ? 'bandpass' : 'lowpass', wood ? 3 : 1); }
  chime() { [660, 880, 1100].forEach((f, i) => this.tone(f, f, 0.5, 0.06, i * 0.09)); }
  pickup() { [784, 988, 1175, 1568].forEach((f, i) => this.tone(f, f, 0.7, 0.05, i * 0.07)); }
  paper() { this.burst(2600, 0.25, 0.06, 'bandpass', 0.7); this.tone(523, 523, 0.8, 0.04, 0.1); this.tone(784, 784, 0.9, 0.035, 0.22); }
  bell(f = 880, vol = 0.07) {
    for (const [m, v, d] of [[1, 1, 2.2], [2.0, 0.5, 1.6], [2.76, 0.35, 1.1], [5.4, 0.15, 0.6]]) this.tone(f * m, f * m * 0.998, d, vol * v);
  }
  buoy() { this.bell(1046, 0.06); setTimeout(() => this.bell(1318, 0.05), 160); }
  towerBell() { this.bell(392, 0.1); setTimeout(() => this.bell(392, 0.07), 700); }
  conch() {
    const c = this.ctx; if (!c || this.muted) return;
    const t = c.currentTime, g = c.createGain(), lp = c.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 900;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + 0.35);
    g.gain.setValueAtTime(0.09, t + 1.1); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.9);
    lp.connect(g).connect(this.master);
    for (const [f, type, v] of [[220, 'sawtooth', 0.5], [330, 'triangle', 0.6], [440, 'sine', 0.3]]) {
      const o = c.createOscillator(), og = c.createGain();
      o.type = type; o.frequency.setValueAtTime(f * 0.94, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.4);
      og.gain.value = v; o.connect(og).connect(lp); o.start(t); o.stop(t + 2);
    }
    this.burst(600, 1.2, 0.03, 'bandpass', 2);
  }
  crackle() {
    this.burst(500, 0.6, 0.12, 'lowpass');
    for (let i = 0; i < 14; i++) setTimeout(() => this.burst(1500 + Math.random() * 3000, 0.03, 0.09, 'highpass'), i * 60 + Math.random() * 50);
  }

  update(dt, sea, fire) {
    if (!this.ctx) return;
    this.seaOut.gain.value += (sea - this.seaOut.gain.value) * Math.min(1, dt * 2);
    if (fire > 0.02 && Math.random() < dt * 9 * fire) this.burst(1500 + Math.random() * 2500, 0.03, 0.05 * fire, 'highpass');
  }

  splash(depth = 0.35) {
    if (this.muted || !this.ctx || !this.noise) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(650 + Math.min(1, depth) * 450, t);
    f.frequency.exponentialRampToValueAtTime(320, t + 0.18);
    f.Q.value = 1.2;
    const g = this.ctx.createGain();
    const vol = 0.06 + Math.min(1, depth) * 0.09;
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.025);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(t); src.stop(t + 0.24);
  }
}
