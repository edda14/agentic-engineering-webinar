import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';

import { Question } from '../models/question';

@Injectable({ providedIn: 'root' })
export class QuestionService {
  private readonly http = inject(HttpClient);

  readonly questions = signal<Question[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  load(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<Question[]>('/api/questions').subscribe({
      next: (questions) => {
        this.questions.set(questions);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(
          'Die Aufgaben konnten nicht geladen werden. Läuft der json-server (npm run backend)?',
        );
        this.loading.set(false);
      },
    });
  }

  questionFor(day: number): Question | undefined {
    return this.questions().find((question) => question.day === day);
  }
}
