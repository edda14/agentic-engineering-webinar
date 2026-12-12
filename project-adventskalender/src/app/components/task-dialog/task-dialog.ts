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

import {
  McQuestion,
  Question,
  SpeedclickQuestion,
  TextQuestion,
} from '../../models/question';
import { GameStateService } from '../../services/game-state.service';
import { CelebrationTier, SoundService } from '../../services/sound.service';
import { McTaskComponent } from '../mc-task/mc-task';
import { SpeedclickTaskComponent } from '../speedclick-task/speedclick-task';
import { TextTaskComponent } from '../text-task/text-task';

type AnswerStatus = 'idle' | 'correct';

@Component({
  selector: 'app-task-dialog',
  imports: [McTaskComponent, TextTaskComponent, SpeedclickTaskComponent],
  templateUrl: './task-dialog.html',
  styleUrl: './task-dialog.scss',
})
export class TaskDialogComponent {
  readonly question = input.required<Question>();
  readonly closed = output<void>();

  private readonly game = inject(GameStateService);
  private readonly sound = inject(SoundService);
  private readonly host = inject(ElementRef) as ElementRef<HTMLElement>;

  readonly status = signal<AnswerStatus>('idle');

  readonly mcQuestion = computed<McQuestion | null>(() => {
    const question = this.question();
    return question.type === 'mc' ? question : null;
  });

  readonly textQuestion = computed<TextQuestion | null>(() => {
    const question = this.question();
    return question.type === 'text' ? question : null;
  });

  readonly speedclickQuestion = computed<SpeedclickQuestion | null>(() => {
    const question = this.question();
    return question.type === 'speedclick' ? question : null;
  });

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
      const firstFocusable = this.host.nativeElement.querySelector<HTMLElement>(
        'button, input',
      );
      firstFocusable?.focus();
    });
  }

  onSolved(): void {
    if (this.status() === 'correct') {
      return;
    }

    this.status.set('correct');
    this.game.solve(this.question().day);
    this.sound.playSuccess(this.tier());
  }

  close(): void {
    this.closed.emit();
  }
}
