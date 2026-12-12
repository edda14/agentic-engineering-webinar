import { Injectable } from '@angular/core';

export type CelebrationTier = 'small' | 'medium' | 'large';

const NOTES: Record<CelebrationTier, number[]> = {
  small: [880],
  medium: [880, 1174.66],
  large: [880, 1108.73, 1318.51],
};

@Injectable({ providedIn: 'root' })
export class SoundService {
  private context: AudioContext | null = null;

  /** Soft bell chime, synthesised with the Web Audio API so no audio asset is needed. */
  playSuccess(tier: CelebrationTier): void {
    if (typeof window === 'undefined') {
      return;
    }

    const AudioContextClass =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) {
      return;
    }

    this.context ??= new AudioContextClass();
    const context = this.context;
    if (context.state === 'suspended') {
      void context.resume();
    }

    const now = context.currentTime;
    NOTES[tier].forEach((frequency, index) => {
      const start = now + index * 0.13;
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.7);

      oscillator.connect(gain).connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.75);
    });
  }
}
