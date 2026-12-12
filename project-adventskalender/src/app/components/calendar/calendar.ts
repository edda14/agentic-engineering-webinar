import { Component, computed, inject, signal } from '@angular/core';

import { GameStateService } from '../../services/game-state.service';
import { QuestionService } from '../../services/question.service';
import { DoorComponent } from '../door/door';
import { TaskDialogComponent } from '../task-dialog/task-dialog';

@Component({
  selector: 'app-calendar',
  imports: [DoorComponent, TaskDialogComponent],
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
})
export class CalendarComponent {
  readonly game = inject(GameStateService);
  readonly questions = inject(QuestionService);

  readonly activeDay = signal<number | null>(null);
  readonly activeQuestion = computed(() => {
    const day = this.activeDay();
    return day === null ? undefined : this.questions.questionFor(day);
  });

  openDoor(day: number): void {
    this.game.dialogOpen.set(true);
    this.activeDay.set(day);
  }

  closeDialog(): void {
    this.activeDay.set(null);
    this.game.dialogOpen.set(false);
  }
}
