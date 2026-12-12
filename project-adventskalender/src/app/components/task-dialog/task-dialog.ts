import { Component, ElementRef, afterNextRender, inject, input, output, signal } from '@angular/core';

import { Question } from '../../models/question';
import { GameStateService } from '../../services/game-state.service';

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
  private readonly host = inject(ElementRef) as ElementRef<HTMLElement>;

  readonly selected = signal<number | null>(null);
  readonly status = signal<AnswerStatus>('idle');
  readonly letters = ['A', 'B', 'C', 'D', 'E', 'F'];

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
    } else {
      this.status.set('wrong');
    }
  }

  close(): void {
    this.closed.emit();
  }
}
