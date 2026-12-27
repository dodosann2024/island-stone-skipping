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
  skip(n) { this.tone(500 + n * 45, 1100 + n * 50, 0.09, 0.12); this.burst(1800, 0.18, 0.12, 'bandpass', 0.8); }
  sink() { this.tone(320, 120, 0.25, 0.14); this.burst(700, 0.5, 0.18, 'lowpass'); }
  step(wood) { this.burst(wood ? 420 : 900, wood ? 0.07 : 0.1, wood ? 0.08 : 0.035, wood ? 'bandpass' : 'lowpass', wood ? 3 : 1); }
  chime() { [660, 880, 1100].forEach((f, i) => this.tone(f, f, 0.5, 0.06, i * 0.09)); }

  update(dt, sea, fire) {
    if (!this.ctx) return;
    this.seaOut.gain.value += (sea - this.seaOut.gain.value) * Math.min(1, dt * 2);
    if (fire > 0.02 && Math.random() < dt * 9 * fire) this.burst(1500 + Math.random() * 2500, 0.03, 0.05 * fire, 'highpass');
  }
}
