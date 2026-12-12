import { Component, input, output, signal } from '@angular/core';

import { isTextAnswerCorrect } from '../../lib/answer-normalizer';
import { TextQuestion } from '../../models/question';

@Component({
  selector: 'app-text-task',
  templateUrl: './text-task.html',
  styleUrl: './text-task.scss',
})
export class TextTaskComponent {
  readonly question = input.required<TextQuestion>();
  readonly solved = output<void>();

  readonly value = signal('');
  readonly wrong = signal(false);

  onInput(event: Event): void {
    this.value.set((event.target as HTMLInputElement).value);
    this.wrong.set(false);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    if (isTextAnswerCorrect(this.question(), this.value())) {
      this.solved.emit();
      return;
    }
    this.wrong.set(true);
  }
}
