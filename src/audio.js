// Procedural Web Audio synth for stone skipping, target chimes, and celebration
export class GameAudio {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.ambient = null;
    this.fireGain = null;
    this.oceanGain = null;
    this.hearthGain = null;
    this.ambienceState = { enabled: false, insideCabin: false, fireDist: 99, walking: false };
  }

  unlock() {
    if (!this.enabled) return;
    this._ensureContext();
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this._ensureContext();
      this._ensureAmbient();
      this._applyAmbientGains();
    } else {
      this._applyAmbientGains();
    }
    return this.enabled;
  }

  _ensureContext() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    this._ensureAmbient();
  }

  _noiseBuffer(seconds = 2.0) {
    const rate = this.ctx.sampleRate;
    const buf = this.ctx.createBuffer(1, Math.floor(rate * seconds), rate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = last * 0.96 + white * 0.04;
      data[i] = last;
    }
    return buf;
  }

  _ensureAmbient() {
    if (!this.ctx || this.ambient) return;
    const oceanSrc = this.ctx.createBufferSource();
    oceanSrc.buffer = this._noiseBuffer(3.0);
    oceanSrc.loop = true;
    const oceanFilter = this.ctx.createBiquadFilter();
    oceanFilter.type = "lowpass";
    oceanFilter.frequency.value = 680;
    this.oceanGain = this.ctx.createGain();
    this.oceanGain.gain.value = 0.0;
    oceanSrc.connect(oceanFilter);
    oceanFilter.connect(this.oceanGain);
    this.oceanGain.connect(this.ctx.destination);
    oceanSrc.start();

    const fireSrc = this.ctx.createBufferSource();
    fireSrc.buffer = this._noiseBuffer(2.0);
    fireSrc.loop = true;
    const fireFilter = this.ctx.createBiquadFilter();
    fireFilter.type = "bandpass";
    fireFilter.frequency.value = 1400;
    fireFilter.Q.value = 0.7;
    this.fireGain = this.ctx.createGain();
    this.fireGain.gain.value = 0.0;
    fireSrc.connect(fireFilter);
    fireFilter.connect(this.fireGain);
    this.fireGain.connect(this.ctx.destination);
    fireSrc.start();

    const hearthSrc = this.ctx.createBufferSource();
    hearthSrc.buffer = this._noiseBuffer(2.4);
    hearthSrc.loop = true;
    const hearthFilter = this.ctx.createBiquadFilter();
    hearthFilter.type = "lowpass";
    hearthFilter.frequency.value = 420;
    this.hearthGain = this.ctx.createGain();
    this.hearthGain.gain.value = 0.0;
    hearthSrc.connect(hearthFilter);
    hearthFilter.connect(this.hearthGain);
    this.hearthGain.connect(this.ctx.destination);
    hearthSrc.start();

    this.ambient = { oceanSrc, fireSrc, hearthSrc };
    this._applyAmbientGains();
  }

  _applyAmbientGains() {
    if (!this.oceanGain) return;
    const on = this.enabled && this.ambienceState.enabled;
    const inside = this.ambienceState.insideCabin;
    const fireDist = this.ambienceState.fireDist;
    const now = this.ctx.currentTime;
    const ocean = on ? (inside ? 0.012 : 0.045) : 0.0;
    const fireProx = Math.max(0, 1 - fireDist / 9.5);
    const fire = on && !inside ? 0.055 * fireProx * fireProx : 0.0;
    const hearth = on && inside ? 0.028 : 0.0;
    this.oceanGain.gain.setTargetAtTime(ocean, now, 0.18);
    this.fireGain.gain.setTargetAtTime(fire, now, 0.16);
    this.hearthGain.gain.setTargetAtTime(hearth, now, 0.2);
  }

  setAmbience(state) {
    this.ambienceState = { ...this.ambienceState, ...state };
    if (this.enabled) this._ensureContext();
    this._applyAmbientGains();
  }

  playFootstep(surface = "sand") {
    if (!this.enabled) return;
    this._ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    if (surface === "wood") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.08);
      filter.frequency.value = 900;
    } else if (surface === "stone") {
      osc.type = "square";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.07);
      filter.frequency.value = 1200;
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(70, now + 0.09);
      filter.frequency.value = 500;
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(surface === "sand" ? 0.035 : 0.045, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  playWading() {
    if (!this.enabled) return;
    this._ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.18);
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.04, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + 0.18);
  }

  playUiChime() {
    if (!this.enabled) return;
    this._ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [659.25, 987.77];
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const t = now + i * 0.06;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.045, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  playThrowWhoosh(isSweet = false) {
    if (!this.enabled) return;
    this._ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(isSweet ? 260 : 190, now);
    osc.frequency.exponentialRampToValueAtTime(isSweet ? 520 : 340, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.18);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(isSweet ? 0.09 : 0.06, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playSkipPlop(bounceIndex = 1, isFinalSink = false) {
    if (!this.enabled) return;
    this._ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const baseFreq = isFinalSink ? 230 : 360 + Math.min(bounceIndex, 10) * 52;
    const peakFreq = isFinalSink ? 370 : baseFreq * 1.58;
    const dur = isFinalSink ? 0.19 : 0.11;

    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(peakFreq, now + dur * 0.42);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.82, now + dur);

    const vol = isFinalSink ? 0.11 : Math.max(0.04, 0.13 - bounceIndex * 0.008);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  playRingHit() {
    if (!this.enabled) return;
    this._ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [587.33, 880.0, 1174.66]; // D5, A5, D6 wind-chime
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const t = now + i * 0.055;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.085, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  }

  playCelebrate() {
    if (!this.enabled) return;
    this._ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const t = now + i * 0.075;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.065, t + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  }
}
