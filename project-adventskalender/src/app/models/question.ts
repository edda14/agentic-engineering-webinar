export interface BaseQuestion {
  day: number;
  question: string;
  reward: string;
}

export interface McQuestion extends BaseQuestion {
  type: 'mc';
  options: string[];
  correctIndex: number;
}

export interface TextQuestion extends BaseQuestion {
  type: 'text';
  answer: string;
  /** Additional accepted spellings, e.g. "3" for "Drei". */
  accept?: string[];
}

export interface SpeedclickQuestion extends BaseQuestion {
  type: 'speedclick';
  /** Items in the required click order; the UI shuffles their display order. */
  items: string[];
  timeLimitSec: number;
}

export type Question = McQuestion | TextQuestion | SpeedclickQuestion;
