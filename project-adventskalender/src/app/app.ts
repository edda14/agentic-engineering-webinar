import { Component, inject, signal } from '@angular/core';

import { CalendarComponent } from './components/calendar/calendar';
import { FinaleComponent } from './components/finale/finale';
import { GameStateService } from './services/game-state.service';
import { MusicService } from './services/music.service';
import { QuestionService } from './services/question.service';

@Component({
  selector: 'app-root',
  imports: [CalendarComponent, FinaleComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class AppComponent {
  readonly game = inject(GameStateService);
  readonly music = inject(MusicService);
  private readonly questions = inject(QuestionService);

  readonly confirmReset = signal(false);
  readonly snowflakes = Array.from({ length: 24 }, (_, index) => index);

  constructor() {
    this.questions.load();
  }

  resetProgress(): void {
    this.game.reset();
    this.confirmReset.set(false);
  }
}
