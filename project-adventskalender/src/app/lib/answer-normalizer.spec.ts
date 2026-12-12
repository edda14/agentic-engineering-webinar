import { describe, expect, it } from 'vitest';

import { isTextAnswerCorrect, normalizeAnswer } from './answer-normalizer';
import { TextQuestion } from '../models/question';

const question: TextQuestion = {
  day: 5,
  type: 'text',
  question: 'Was bedeutet das Wort Advent?',
  answer: 'Ankunft',
  accept: ['die Ankunft'],
  reward: 'Test',
};

describe('normalizeAnswer', () => {
  it('ignores case, punctuation and whitespace', () => {
    expect(normalizeAnswer('  Der Mistelzweig! ')).toBe('mistelzweig');
  });

  it('treats umlauts and their digraphs as equal', () => {
    expect(normalizeAnswer('Grüße')).toBe('gruesse');
    expect(normalizeAnswer('gruesse')).toBe('gruesse');
  });
});

describe('isTextAnswerCorrect', () => {
  it('accepts the stored answer in any casing', () => {
    expect(isTextAnswerCorrect(question, 'ankunft')).toBe(true);
  });

  it('accepts listed alternatives', () => {
    expect(isTextAnswerCorrect(question, 'Die Ankunft')).toBe(true);
  });

  it('rejects other answers and empty input', () => {
    expect(isTextAnswerCorrect(question, 'Abschied')).toBe(false);
    expect(isTextAnswerCorrect(question, '   ')).toBe(false);
  });
});
