// Procedural Web Audio synth for stone skipping, target chimes, and celebration
export class GameAudio {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.ambient = null;
    this.fireGain = null;
    this.oceanGain = null;
    this.hearthGain = null;
    this.diag = {
      totalFootStrikes: 0,
      strikesByMaterial: {
        sand: 0,
        pier_wood: 0,
        stone_step: 0,
        cabin_wood: 0,
        cabin_rug: 0,
      },
      fabricRustles: 0,
      lastStrikePhase: null,
      lastStrikeSource: null,
      lastStrikeMaterial: null,
      lastImpactSpeed: 0,
      timerDrivenDisabled: true,
    };
    this.ambienceState = { enabled: false, insideCabin: false, fireDist: 99, walking: false, listenerX: 0, listenerZ: 15, listenerYaw: 0 };
    this.oceanFilter = null;
    this.oceanPanner = null;
    this.firePanner = null;
    this.spatialDiag = { oceanGain: 0, fireGain: 0, oceanCutoffHz: 680, oceanPan: 0, firePan: 0, shoreDistM: 0, indoorMuffled: false };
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
    this.oceanFilter = oceanFilter;
    this.oceanPanner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    if (this.oceanPanner) {
      this.oceanGain.connect(this.oceanPanner);
      this.oceanPanner.connect(this.ctx.destination);
    } else {
      this.oceanGain.connect(this.ctx.destination);
    }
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
    this.firePanner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    if (this.firePanner) {
      this.fireGain.connect(this.firePanner);
      this.firePanner.connect(this.ctx.destination);
    } else {
      this.fireGain.connect(this.ctx.destination);
    }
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

    // Gentle organic ocean wave-swell LFO (0.11 Hz) modulating lowpass cutoff so surf breathes naturally
    const waveLfo = this.ctx.createOscillator();
    const waveLfoGain = this.ctx.createGain();
    waveLfo.type = "sine";
    waveLfo.frequency.value = 0.11;
    waveLfoGain.gain.value = 95;
    waveLfo.connect(waveLfoGain);
    waveLfoGain.connect(oceanFilter.frequency);
    waveLfo.start();

    // Subtle hearth warmth modulation (0.42 Hz) so indoor fireplace feels alive without mechanical looping
    const hearthLfo = this.ctx.createOscillator();
    const hearthLfoGain = this.ctx.createGain();
    hearthLfo.type = "sine";
    hearthLfo.frequency.value = 0.42;
    hearthLfoGain.gain.value = 65;
    hearthLfo.connect(hearthLfoGain);
    hearthLfoGain.connect(hearthFilter.frequency);
    hearthLfo.start();

    this.ambient = { oceanSrc, fireSrc, hearthSrc, waveLfo, hearthLfo };
    this._applyAmbientGains();
  }

  _applyAmbientGains() {
    if (!this.oceanGain) return;
    const on = this.enabled && this.ambienceState.enabled;
    const inside = this.ambienceState.insideCabin;
    const fireDist = this.ambienceState.fireDist;
    const now = this.ctx.currentTime;
    const lx = Number(this.ambienceState.listenerX ?? 0);
    const lz = Number(this.ambienceState.listenerZ ?? 15);
    const yaw = Number(this.ambienceState.listenerYaw ?? 0);
    // Shoreline of the lagoon is roughly the pier/beach band near z = 12..16.
    // Ocean loudness falls with distance inland from that band (DEF-017).
    const shoreZ = 14.0;
    const shoreDist = Math.max(0, shoreZ - lz);
    const shoreAtten = 1 / (1 + shoreDist / 7.5);
    const oceanOutdoor = 0.045 * shoreAtten;
    const ocean = on ? (inside ? oceanOutdoor * 0.22 : oceanOutdoor) : 0.0;
    const fireProx = Math.max(0, 1 - fireDist / 9.5);
    const fire = on && !inside ? 0.055 * fireProx * fireProx : 0.0;
    const hearth = on && inside ? 0.028 : 0.0;
    const oceanCutoff = inside ? 260 : 680;
    // Stereo pan from listener yaw: positive pan = source on listener's right.
    const panTo = (sx, sz) => {
      const dx = sx - lx;
      const dz = sz - lz;
      const rightX = Math.cos(yaw);
      const rightZ = -Math.sin(yaw);
      const len = Math.hypot(dx, dz) || 1;
      return Math.max(-1, Math.min(1, (dx * rightX + dz * rightZ) / len));
    };
    const oceanPan = panTo(0, shoreZ + 6);
    const firePan = panTo(-4.2, 7.0);
    this.oceanGain.gain.setTargetAtTime(ocean, now, 0.18);
    this.fireGain.gain.setTargetAtTime(fire, now, 0.16);
    this.hearthGain.gain.setTargetAtTime(hearth, now, 0.2);
    if (this.oceanFilter) this.oceanFilter.frequency.setTargetAtTime(oceanCutoff, now, 0.2);
    if (this.oceanPanner) this.oceanPanner.pan.setTargetAtTime(oceanPan, now, 0.15);
    if (this.firePanner) this.firePanner.pan.setTargetAtTime(firePan, now, 0.15);
    this.spatialDiag = {
      oceanGain: +ocean.toFixed(4),
      fireGain: +fire.toFixed(4),
      oceanCutoffHz: oceanCutoff,
      oceanPan: +oceanPan.toFixed(3),
      firePan: +firePan.toFixed(3),
      shoreDistM: +shoreDist.toFixed(3),
      indoorMuffled: Boolean(inside),
      spatialPanner: Boolean(this.oceanPanner && this.firePanner),
    };
  }

  setAmbience(state) {
    this.ambienceState = { ...this.ambienceState, ...state };
    if (this.enabled) this._ensureContext();
    this._applyAmbientGains();
  }

  _normalizeMaterial(raw = "sand") {
    if (raw === "sand" || raw === "pier_wood" || raw === "stone_step" || raw === "cabin_wood" || raw === "cabin_rug") {
      return raw;
    }
    if (raw === "wood") return this.ambienceState.insideCabin ? "cabin_wood" : "pier_wood";
    if (raw === "stone") return "stone_step";
    if (raw === "rug") return "cabin_rug";
    return "sand";
  }

  /**
   * Primary contact-driven foot-strike handler (Stage 7/8 — Closes DEF-005).
   * Called strictly on real biomechanical heel-strike (locomotion) or tread touchdown (stairs).
   */
  onFootStrike(event = {}) {
    const mat = this._normalizeMaterial(event.surfaceMaterial || event.surface || "sand");
    const impactSpeed = Math.max(0.2, Math.min(3.0, Number(event.impactSpeed ?? 1.0)));
    this.diag.totalFootStrikes += 1;
    this.diag.strikesByMaterial[mat] = (this.diag.strikesByMaterial[mat] || 0) + 1;
    this.diag.lastStrikePhase = event.phase || "IC_heel_strike";
    this.diag.lastStrikeSource = event.source || "locomotion";
    this.diag.lastStrikeMaterial = mat;
    this.diag.lastImpactSpeed = +impactSpeed.toFixed(3);
    this._synthesizeFootstep(mat, impactSpeed);
  }

  playFootstep(surface = "sand") {
    this.onFootStrike({
      surfaceMaterial: surface,
      impactSpeed: 1.0,
      phase: "IC_heel_strike",
      source: "locomotion",
    });
  }

  _synthesizeFootstep(mat, impactSpeed = 1.0) {
    if (!this.enabled) return;
    this._ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const speedScale = (0.65 + 0.35 * Math.min(2.0, impactSpeed)) * (0.90 + Math.random() * 0.20);
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.14);
    src.playbackRate.value = 0.92 + Math.random() * 0.16;

    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    if (mat === "pier_wood") {
      // Hollow resonant wooden dock plank
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(240 + Math.random() * 55, now);
      filter.Q.value = 2.6;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.09 * speedScale, now + 0.007);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
      // Resonant plank body tone
      const body = this.ctx.createOscillator();
      const bGain = this.ctx.createGain();
      body.type = "triangle";
      body.frequency.setValueAtTime(145 + Math.random() * 18, now);
      body.frequency.exponentialRampToValueAtTime(88, now + 0.08);
      bGain.gain.setValueAtTime(0.045 * speedScale, now);
      bGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
      body.connect(bGain);
      bGain.connect(this.ctx.destination);
      body.start(now);
      body.stop(now + 0.095);
    } else if (mat === "cabin_wood") {
      // Warm interior hardwood floorboard tap
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(320 + Math.random() * 50, now);
      filter.Q.value = 2.1;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.075 * speedScale, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
    } else if (mat === "cabin_rug") {
      // Soft muffled woven rug thump
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(380 + Math.random() * 60, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.055 * speedScale, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    } else if (mat === "stone_step") {
      // Crisp stone step click + low impact
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1150 + Math.random() * 240, now);
      filter.Q.value = 2.2;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.082 * speedScale, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    } else {
      // Granular beach sand crunch
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(860 + Math.random() * 190, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.072 * speedScale, now + 0.011);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.125);
    }

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + 0.14);
  }

  playFabricRustle(intensity = 0.7) {
    this.diag.fabricRustles += 1;
    if (!this.enabled) return;
    this._ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.32);
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(620, now);
    filter.frequency.linearRampToValueAtTime(420, now + 0.28);
    filter.Q.value = 0.9;
    const gain = this.ctx.createGain();
    const peak = 0.045 * Math.max(0.2, Math.min(1.5, intensity));
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.30);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + 0.32);
  }

  getAudioDiagnostics() {
    return {
      totalFootStrikes: this.diag.totalFootStrikes,
      strikesByMaterial: { ...this.diag.strikesByMaterial },
      fabricRustles: this.diag.fabricRustles,
      lastStrikePhase: this.diag.lastStrikePhase,
      lastStrikeSource: this.diag.lastStrikeSource,
      lastStrikeMaterial: this.diag.lastStrikeMaterial,
      lastImpactSpeed: this.diag.lastImpactSpeed,
      timerDrivenDisabled: this.diag.timerDrivenDisabled,
      spatial: { ...this.spatialDiag },
    };
  }

  resetAudioDiagnostics() {
    this.diag.totalFootStrikes = 0;
    for (const k of Object.keys(this.diag.strikesByMaterial)) {
      this.diag.strikesByMaterial[k] = 0;
    }
    this.diag.fabricRustles = 0;
    this.diag.lastStrikePhase = null;
    this.diag.lastStrikeSource = null;
    this.diag.lastStrikeMaterial = null;
    this.diag.lastImpactSpeed = 0;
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
    // Subtle crisp water-droplet harmonic plink on skips (non-final)
    if (!isFinalSink) {
      const over = this.ctx.createOscillator();
      const oGain = this.ctx.createGain();
      over.type = "sine";
      over.frequency.setValueAtTime(peakFreq * (1.85 + Math.random() * 0.18), now + 0.008);
      over.frequency.exponentialRampToValueAtTime(peakFreq * 2.4, now + 0.055);
      oGain.gain.setValueAtTime(0.0001, now + 0.008);
      oGain.gain.linearRampToValueAtTime(vol * 0.28, now + 0.016);
      oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.068);
      over.connect(oGain);
      oGain.connect(this.ctx.destination);
      over.start(now + 0.008);
      over.stop(now + 0.075);
    }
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
