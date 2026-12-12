import {
  Component,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

import { Question } from '../../models/question';
import { GameStateService } from '../../services/game-state.service';
import { CelebrationTier, SoundService } from '../../services/sound.service';

type AnswerStatus = 'idle' | 'wrong' | 'correct';

@Component({
  selector: 'app-task-dialog',
  templateUrl: './task-dialog.html',
  styleUrl: './task-dialog.scss',
})
export class TaskDialogComponent {
  readonly question = input.required<Question>();
  readonly closed = output<void>();

  private readonly game = inject(GameStateService);
  private readonly sound = inject(SoundService);
  private readonly host = inject(ElementRef) as ElementRef<HTMLElement>;

  readonly selected = signal<number | null>(null);
  readonly status = signal<AnswerStatus>('idle');
  readonly letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  /** Rewards escalate towards Christmas: later doors celebrate harder. */
  readonly tier = computed<CelebrationTier>(() => {
    const day = this.question().day;
    return day >= 17 ? 'large' : day >= 9 ? 'medium' : 'small';
  });

  readonly particles = computed(() => {
    if (this.tier() === 'small') {
      return [];
    }

    const count = this.tier() === 'medium' ? 24 : 48;
    const colors = ['#d6b478', '#f3dfae', '#a4505a', '#4f7a4a', '#f7f1e5'];
    return Array.from({ length: count }, (_, index) => ({
      left: (index * 37 + 11) % 100,
      delay: ((index * 53) % 10) / 10,
      duration: 1.8 + ((index * 29) % 12) / 10,
      color: colors[index % colors.length],
      size: 6 + ((index * 7) % 8),
    }));
  });

  constructor() {
    afterNextRender(() => {
      const firstFocusable = this.host.nativeElement.querySelector<HTMLButtonElement>('button');
      firstFocusable?.focus();
    });
  }

  choose(index: number): void {
    if (this.status() === 'correct') {
      return;
    }

    this.selected.set(index);
    if (index === this.question().correctIndex) {
      this.status.set('correct');
      this.game.solve(this.question().day);
      this.sound.playSuccess(this.tier());
    } else {
      this.status.set('wrong');
    }
  }

  close(): void {
    this.closed.emit();
  }
}
