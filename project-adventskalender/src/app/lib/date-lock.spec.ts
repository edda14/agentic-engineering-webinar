import { describe, expect, it } from 'vitest';

import { isCalendarOpen, isDayReachable } from './date-lock';

const december = (day: number) => new Date(2026, 11, day, 12, 0, 0);
const november = new Date(2026, 10, 30, 12, 0, 0);
const january = new Date(2027, 0, 2, 12, 0, 0);

describe('isDayReachable', () => {
  it('always allows every door when the lock is off', () => {
    expect(isDayReachable(24, november, false)).toBe(true);
    expect(isDayReachable(24, january, false)).toBe(true);
  });

  it('allows today and past days in December', () => {
    expect(isDayReachable(5, december(5), true)).toBe(true);
    expect(isDayReachable(2, december(5), true)).toBe(true);
  });

  it('locks future doors in December', () => {
    expect(isDayReachable(6, december(5), true)).toBe(false);
  });

  it('locks every door outside December', () => {
    expect(isDayReachable(1, november, true)).toBe(false);
    expect(isDayReachable(1, january, true)).toBe(false);
  });
});

describe('isCalendarOpen', () => {
  it('is always open when the lock is off', () => {
    expect(isCalendarOpen(november, false)).toBe(true);
  });

  it('is closed outside December when the lock is on', () => {
    expect(isCalendarOpen(november, true)).toBe(false);
    expect(isCalendarOpen(december(1), true)).toBe(true);
  });
});
