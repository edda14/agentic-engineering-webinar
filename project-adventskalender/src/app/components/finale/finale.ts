import { Component, inject } from '@angular/core';

import { GameStateService } from '../../services/game-state.service';

@Component({
  selector: 'app-finale',
  templateUrl: './finale.html',
  styleUrl: './finale.scss',
})
export class FinaleComponent {
  private readonly game = inject(GameStateService);

  readonly stars = Array.from({ length: 18 }, (_, index) => ({
    left: (index * 53 + 7) % 100,
    top: (index * 31 + 5) % 55,
    delay: ((index * 17) % 24) / 10,
    size: 2 + ((index * 3) % 3),
  }));

  readonly baubles = Array.from({ length: 14 }, (_, index) => ({
    left: (index * 41 + 3) % 100,
    delay: ((index * 23) % 30) / 10,
    duration: 6 + ((index * 13) % 8),
    color: ['#d6b478', '#a4505a', '#f3dfae', '#4f7a4a'][index % 4],
    size: 10 + ((index * 5) % 10),
  }));

  close(): void {
    this.game.markFinaleSeen();
  }
}
