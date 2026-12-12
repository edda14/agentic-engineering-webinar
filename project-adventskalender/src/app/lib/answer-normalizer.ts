import { TextQuestion } from '../models/question';

const UMLAUTS: Record<string, string> = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' };
const LEADING_ARTICLE = /^(der|die|das)\s+/;

/**
 * Case-, punctuation-, hyphenation- and umlaut-insensitive form of an answer.
 * "Der Mistelzweig!" and "mistelzweig" both become "mistelzweig".
 */
export function normalizeAnswer(value: string): string {
  return value
    .toLowerCase()
    .replace(/[äöüß]/g, (character) => UMLAUTS[character] ?? character)
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(LEADING_ARTICLE, '')
    .trim();
}

export function isTextAnswerCorrect(question: TextQuestion, input: string): boolean {
  const normalizedInput = normalizeAnswer(input);
  if (!normalizedInput) {
    return false;
  }

  const accepted = [question.answer, ...(question.accept ?? [])].map(normalizeAnswer);
  return accepted.includes(normalizedInput);
}
