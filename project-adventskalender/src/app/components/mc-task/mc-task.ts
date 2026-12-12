import { Component, input, output, signal } from '@angular/core';

import { McQuestion } from '../../models/question';

@Component({
  selector: 'app-mc-task',
  templateUrl: './mc-task.html',
  styleUrl: './mc-task.scss',
})
export class McTaskComponent {
  readonly question = input.required<McQuestion>();
  readonly solved = output<void>();

  readonly selected = signal<number | null>(null);
  readonly wrong = signal(false);
  readonly letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  choose(index: number): void {
    if (index === this.question().correctIndex) {
      this.solved.emit();
      return;
    }

    this.selected.set(index);
    this.wrong.set(true);
  }
}
