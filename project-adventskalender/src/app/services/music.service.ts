import { Injectable, signal } from '@angular/core';

/** Calm, generative background music – synthesised, so no licensed asset is needed. */
const CHORDS: number[][] = [
  [130.81, 164.81, 196.0], // C major
  [110.0, 130.81, 164.81], // A minor
  [87.31, 110.0, 130.81], // F major
  [98.0, 123.47, 146.83], // G major
];
const BELL_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0];

@Injectable({ providedIn: 'root' })
export class MusicService {
  readonly playing = signal(false);

  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private chordTimer: number | null = null;
  private bellTimer: number | null = null;
  private chordIndex = 0;
  private bellIndex = 0;
  private readonly activeNodes = new Set<OscillatorNode>();

  toggle(): void {
    if (this.playing()) {
      this.stop();
    } else {
      this.start();
    }
  }

  start(): void {
    if (this.playing()) {
      return;
    }

    const context = this.ensureContext();
    if (!context) {
      return;
    }

    void context.resume();
    this.master = context.createGain();
    this.master.gain.setValueAtTime(0.0001, context.currentTime);
    this.master.gain.exponentialRampToValueAtTime(0.5, context.currentTime + 1.5);
    this.master.connect(context.destination);

    this.playing.set(true);
    this.playChord();
    this.playBell();

    this.chordTimer = window.setInterval(() => this.playChord(), 8000);
    this.bellTimer = window.setInterval(() => this.playBell(), 4200);
  }

  stop(): void {
    if (this.chordTimer !== null) {
      window.clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    if (this.bellTimer !== null) {
      window.clearInterval(this.bellTimer);
      this.bellTimer = null;
    }

    const context = this.context;
    const master = this.master;
    if (context && master) {
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.setValueAtTime(master.gain.value, context.currentTime);
      master.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.8);
    }

    this.activeNodes.forEach((node) => {
      try {
        node.stop(context ? context.currentTime + 0.9 : 0);
      } catch {
        // Node already stopped.
      }
    });
    this.activeNodes.clear();
    this.master = null;
    this.playing.set(false);
  }

  private playChord(): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master) {
      return;
    }

    const chord = CHORDS[this.chordIndex % CHORDS.length];
    this.chordIndex++;

    chord.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const start = context.currentTime + index * 0.05;

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.045, start + 1.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 7.6);

      oscillator.connect(gain).connect(master);
      oscillator.start(start);
      oscillator.stop(start + 7.8);
      this.track(oscillator);
    });
  }

  private playBell(): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master) {
      return;
    }

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime + 0.2;
    const frequency = BELL_NOTES[this.bellIndex % BELL_NOTES.length];
    this.bellIndex = (this.bellIndex + 2) % BELL_NOTES.length;

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.05, start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.8);

    oscillator.connect(gain).connect(master);
    oscillator.start(start);
    oscillator.stop(start + 1.9);
    this.track(oscillator);
  }

  private track(oscillator: OscillatorNode): void {
    this.activeNodes.add(oscillator);
    oscillator.addEventListener('ended', () => this.activeNodes.delete(oscillator));
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') {
      return null;
    }

    const AudioContextClass =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) {
      return null;
    }

    this.context ??= new AudioContextClass();
    return this.context;
  }
}
