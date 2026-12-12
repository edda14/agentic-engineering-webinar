import {
  Component,
  OnDestroy,
  afterNextRender,
  input,
  output,
  signal,
} from '@angular/core';

import { SpeedclickQuestion } from '../../models/question';

@Component({
  selector: 'app-speedclick-task',
  templateUrl: './speedclick-task.html',
  styleUrl: './speedclick-task.scss',
})
export class SpeedclickTaskComponent implements OnDestroy {
  readonly question = input.required<SpeedclickQuestion>();
  readonly solved = output<void>();

  readonly displayItems = signal<string[]>([]);
  readonly clicked = signal<string[]>([]);
  readonly remaining = signal(0);
  readonly message = signal('');
  readonly expired = signal(false);

  private timer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    afterNextRender(() => this.start());
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }

  start(): void {
    this.stopTimer();
    this.displayItems.set(this.shuffle(this.question().items));
    this.clicked.set([]);
    this.remaining.set(this.question().timeLimitSec);
    this.message.set('');
    this.expired.set(false);

    this.timer = setInterval(() => {
      const next = this.remaining() - 1;
      this.remaining.set(next);
      if (next <= 0) {
        this.stopTimer();
        this.expired.set(true);
        this.message.set('Die Zeit ist um – versuch es noch einmal.');
      }
    }, 1000);
  }

  pick(label: string): void {
    if (this.expired()) {
      return;
    }

    const expected = this.question().items[this.clicked().length];
    if (label !== expected) {
      this.clicked.set([]);
      this.message.set('Fast! Die Reihenfolge beginnt wieder von vorn.');
      return;
    }

    const clicked = [...this.clicked(), label];
    this.clicked.set(clicked);
    this.message.set('');

    if (clicked.length === this.question().items.length) {
      this.stopTimer();
      this.solved.emit();
    }
  }

  isDone(label: string): boolean {
    return this.clicked().includes(label);
  }

  private stopTimer(): void {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private shuffle(items: string[]): string[] {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }
    return copy;
  }
}
