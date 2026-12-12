import { Injectable, computed, signal } from '@angular/core';

import { DATE_LOCK_ENABLED, isCalendarOpen, isDayReachable } from '../lib/date-lock';

const STORAGE_KEY = 'advent-calendar-state-v1';
const TOTAL_DAYS = 24;

/** Slot indices (0-23) that receive a double-width tile. Slot 0 always holds door 24. */
const WIDE_SLOTS = new Set([4, 8, 13, 17, 21]);

export interface Door {
  day: number;
  slotIndex: number;
  solved: boolean;
  unlocked: boolean;
  current: boolean;
  wide: boolean;
  large: boolean;
}

interface SavedState {
  slotDays: number[];
  solvedDays: number[];
  finaleSeen?: boolean;
}

@Injectable({ providedIn: 'root' })
export class GameStateService {
  private readonly slotDays = signal<number[]>([]);
  private readonly solvedDays = signal<ReadonlySet<number>>(new Set());
  private readonly finaleSeen = signal(false);

  constructor() {
    const state = this.restoreOrCreate();
    this.slotDays.set(state.slotDays);
    this.solvedDays.set(new Set(state.solvedDays));
    this.finaleSeen.set(state.finaleSeen ?? false);
  }

  readonly doors = computed<Door[]>(() => {
    const solved = this.solvedDays();
    const current = this.currentDay();
    return this.slotDays().map((day, slotIndex) => ({
      day,
      slotIndex,
      solved: solved.has(day),
      unlocked: this.isDayUnlocked(day, solved),
      current: day === current,
      wide: WIDE_SLOTS.has(slotIndex),
      large: slotIndex === 0,
    }));
  });

  readonly solvedCount = computed(() => this.solvedDays().size);
  readonly allSolved = computed(() => this.solvedDays().size === TOTAL_DAYS);
  readonly currentDay = computed(() => {
    const solved = this.solvedDays();
    for (let day = 1; day <= TOTAL_DAYS; day++) {
      if (!solved.has(day) && this.isDayUnlocked(day, solved)) {
        return day;
      }
    }
    return null;
  });

  /** With the date lock on, December has not started yet (or is over). */
  readonly calendarClosed = computed(
    () => DATE_LOCK_ENABLED && !isCalendarOpen(new Date()),
  );

  /** Whether a task dialog is open, so the finale waits until it is closed. */
  readonly dialogOpen = signal(false);

  /** Whether the finale overlay still needs to be shown. */
  readonly showFinale = computed(() => this.allSolved() && !this.finaleSeen());

  isSolved(day: number): boolean {
    return this.solvedDays().has(day);
  }

  solve(day: number): void {
    const solved = new Set(this.solvedDays());
    solved.add(day);
    this.solvedDays.set(solved);
    this.persist();
  }

  markFinaleSeen(): void {
    this.finaleSeen.set(true);
    this.persist();
  }

  /** Clears progress but keeps the shuffled layout chosen at the first start. */
  reset(): void {
    this.solvedDays.set(new Set());
    this.finaleSeen.set(false);
    this.persist();
  }

  private isDayUnlocked(day: number, solved: ReadonlySet<number>): boolean {
    const sequential = day === 1 || solved.has(day - 1);
    return sequential && isDayReachable(day);
  }

  private restoreOrCreate(): SavedState {
    const stored = this.read();
    if (stored && this.isValid(stored)) {
      return stored;
    }

    const slotDays = this.shuffle(
      Array.from({ length: TOTAL_DAYS - 1 }, (_, index) => index + 1),
    );
    // Door 24 always sits on the largest tile (slot 0).
    slotDays.unshift(TOTAL_DAYS);
    const fresh: SavedState = { slotDays, solvedDays: [] };
    this.write(fresh);
    return fresh;
  }

  private read(): SavedState | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedState) : null;
    } catch {
      return null;
    }
  }

  private isValid(state: SavedState): boolean {
    if (!Array.isArray(state.slotDays) || state.slotDays.length !== TOTAL_DAYS) {
      return false;
    }
    const uniqueDays = new Set(state.slotDays);
    return uniqueDays.size === TOTAL_DAYS && state.slotDays[0] === TOTAL_DAYS;
  }

  private persist(): void {
    this.write({
      slotDays: this.slotDays(),
      solvedDays: [...this.solvedDays()],
      finaleSeen: this.finaleSeen(),
    });
  }

  private write(state: SavedState): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage can be unavailable (private mode, quota). The game keeps working in memory.
    }
  }

  private shuffle<T>(items: T[]): T[] {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }
    return copy;
  }
}
