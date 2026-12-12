/**
 * Workshop default: off, so the calendar can be played through in one go.
 * Set to true for real Advent behaviour (doors unlock on their December day).
 */
export const DATE_LOCK_ENABLED = false;

export function isDecember(now: Date): boolean {
  return now.getMonth() === 11;
}

/** True while the calendar is actually playable (always true when the lock is off). */
export function isCalendarOpen(now: Date = new Date(), enabled = DATE_LOCK_ENABLED): boolean {
  return !enabled || isDecember(now);
}

/**
 * A door may be played at the earliest on its own December day. Missed days stay
 * catchable later, because the sequential rule in the game state still applies.
 */
export function isDayReachable(
  day: number,
  now: Date = new Date(),
  enabled = DATE_LOCK_ENABLED,
): boolean {
  if (!enabled) {
    return true;
  }
  if (!isDecember(now)) {
    return false;
  }
  return day <= now.getDate();
}
