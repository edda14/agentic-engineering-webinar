import { Component, input, output } from '@angular/core';

import { Door } from '../../services/game-state.service';

@Component({
  selector: 'app-door',
  templateUrl: './door.html',
  styleUrl: './door.scss',
})
export class DoorComponent {
  readonly door = input.required<Door>();
  readonly open = output<number>();

  ariaLabel(): string {
    const door = this.door();
    if (door.solved) {
      return `Türchen ${door.day}, gelöst`;
    }
    return door.unlocked
      ? `Türchen ${door.day} öffnen`
      : `Türchen ${door.day}, verriegelt`;
  }

  activate(): void {
    const door = this.door();
    if (door.unlocked && !door.solved) {
      this.open.emit(door.day);
    }
  }
}
