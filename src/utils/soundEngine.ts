// Lightweight Web Audio API sound effects + gentle music-box loop.
// Zero external audio files, zero autoplay. Safe if AudioContext is unavailable.

import type { AttackId } from '../config/gameConfig';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private sfxEnabled = true;
  private musicEnabled = false;
  private musicTimer: number | null = null;
  private noteIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (enabled) {
      this.startMusic();
    } else {
      this.stopMusic();
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delay = 0,
    slideTo?: number
  ) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playPop() {
    this.playTone(520, 0.11, 'sine', 0.07, 0, 760);
  }

  public playSparkle() {
    [784, 988, 1175].forEach((f, i) => {
      this.playTone(f, 0.14, 'triangle', 0.045, i * 0.045);
    });
  }

  public playAttack(id: AttackId) {
    if (!this.sfxEnabled) return;
    switch (id) {
      case 'flower-bomb':
        [523, 659, 784, 1046].forEach((f, i) =>
          this.playTone(f, 0.18, 'sine', 0.055, i * 0.05)
        );
        break;
      case 'chocolate-missile':
        this.playTone(460, 0.16, 'triangle', 0.07, 0, 180);
        this.playTone(220, 0.14, 'square', 0.03, 0.14, 120);
        break;
      case 'love-explosion':
        this.playTone(587, 0.18, 'sine', 0.07, 0, 880);
        this.playTone(784, 0.22, 'sine', 0.06, 0.08, 1175);
        this.playTone(1046, 0.28, 'triangle', 0.05, 0.16);
        break;
      case 'mega-hug':
        this.playTone(300, 0.18, 'sine', 0.075, 0, 440);
        this.playTone(440, 0.22, 'sine', 0.07, 0.12, 340);
        break;
      case 'happiness-spell':
        [523, 659, 784, 988, 1175, 1568].forEach((f, i) =>
          this.playTone(f, 0.2, 'triangle', 0.05, i * 0.045)
        );
        break;
    }
  }

  public playMonsterDefeat() {
    this.playTone(480, 0.35, 'sawtooth', 0.03, 0, 140);
    [523, 659, 784, 1046].forEach((f, i) =>
      this.playTone(f, 0.32, 'triangle', 0.065, 0.22 + i * 0.09)
    );
    this.playTone(1318, 0.55, 'sine', 0.06, 0.6);
  }

  public playEnvelopeOpen() {
    this.playTone(392, 0.18, 'triangle', 0.05, 0, 587);
    this.playTone(587, 0.26, 'sine', 0.055, 0.09, 784);
  }

  public playTypeTick() {
    const jitter = 620 + Math.random() * 180;
    this.playTone(jitter, 0.032, 'sine', 0.018);
  }

  public playGiftOpen() {
    [523, 659, 784, 988, 1046, 1318].forEach((f, i) =>
      this.playTone(f, 0.34, 'sine', 0.055, i * 0.075)
    );
  }

  public startMusic() {
    if (this.musicTimer !== null) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Gentle lullaby / music-box chord melody (F major pentatonic feel)
    const melody = [
      523.25, 659.25, 783.99, 659.25,
      587.33, 698.46, 880.0, 698.46,
      523.25, 659.25, 783.99, 1046.5,
      880.0, 783.99, 659.25, 0,
    ];

    const step = () => {
      if (!this.musicEnabled) return;
      const activeCtx = this.ensureContext();
      if (!activeCtx) return;

      const freq = melody[this.noteIndex % melody.length];
      this.noteIndex += 1;
      if (freq > 0) {
        const now = activeCtx.currentTime;
        const osc = activeCtx.createOscillator();
        const gain = activeCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.024, now + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.58);
        osc.connect(gain);
        gain.connect(activeCtx.destination);
        osc.start(now);
        osc.stop(now + 0.62);
      }

      this.musicTimer = window.setTimeout(step, 520);
    };

    step();
  }

  public stopMusic() {
    if (this.musicTimer !== null) {
      window.clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const soundEngine = new SoundEngine();
