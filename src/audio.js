// Minimal procedural Web Audio water-plop synth (muted by default)
export class WaterAudio {
  constructor() {
    this.enabled = false;
    this.ctx = null;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this._ensureContext();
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
  }

  playSkipPlop(bounceIndex = 1, isFinalSink = false) {
    if (!this.enabled) return;
    this._ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Crisp watercolor water-plip: rising bubble pitch for light skips, deeper bloop for final sink
    const baseFreq = isFinalSink ? 260 : 380 + Math.min(bounceIndex, 7) * 55;
    const peakFreq = isFinalSink ? 420 : baseFreq * 1.55;
    const dur = isFinalSink ? 0.16 : 0.11;

    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(peakFreq, now + dur * 0.45);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.85, now + dur);

    const vol = isFinalSink ? 0.1 : Math.max(0.035, 0.12 - bounceIndex * 0.01);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }
}
