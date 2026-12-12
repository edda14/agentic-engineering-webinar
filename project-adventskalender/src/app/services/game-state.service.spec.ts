// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';

import { GameStateService } from './game-state.service';

const STORAGE_KEY = 'advent-calendar-state-v1';

describe('GameStateService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('creates 24 unique doors with door 24 on the largest slot', () => {
    const service = new GameStateService();
    const doors = service.doors();

    expect(doors).toHaveLength(24);
    expect(new Set(doors.map((door) => door.day)).size).toBe(24);
    expect(doors[0].day).toBe(24);
    expect(doors[0].large).toBe(true);
  });

  it('keeps the shuffled layout stable across instances', () => {
    const first = new GameStateService();
    const layout = first.doors().map((door) => door.day);
    const second = new GameStateService();

    expect(second.doors().map((door) => door.day)).toEqual(layout);
  });

  it('unlocks only the first door on a fresh game', () => {
    const service = new GameStateService();
    const unlocked = service.doors().filter((door) => door.unlocked);

    expect(unlocked.map((door) => door.day)).toEqual([1]);
    expect(service.currentDay()).toBe(1);
  });

  it('unlocks the next door only after solving the previous one', () => {
    const service = new GameStateService();

    service.solve(1);
    expect(service.isSolved(1)).toBe(true);
    expect(service.doors().find((door) => door.day === 2)?.unlocked).toBe(true);
    expect(service.doors().find((door) => door.day === 3)?.unlocked).toBe(false);
    expect(service.currentDay()).toBe(2);
  });

  it('persists solved doors across instances', () => {
    const first = new GameStateService();
    first.solve(1);
    first.solve(2);

    const second = new GameStateService();
    expect(second.solvedCount()).toBe(2);
    expect(second.doors().find((door) => door.day === 3)?.unlocked).toBe(true);
  });

  it('resets progress but keeps the shuffled layout', () => {
    const service = new GameStateService();
    const layout = service.doors().map((door) => door.day);
    service.solve(1);
    service.solve(2);

    service.reset();

    expect(service.solvedCount()).toBe(0);
    expect(service.doors().map((door) => door.day)).toEqual(layout);
    expect(service.currentDay()).toBe(1);
  });

  it('regenerates the state when stored data is invalid', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ slotDays: [1, 2], solvedDays: [] }));

    const service = new GameStateService();

    expect(service.doors()).toHaveLength(24);
    expect(service.doors()[0].day).toBe(24);
  });
});
