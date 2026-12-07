import { describe, expect, it } from 'vitest';
import { createSearchMatcher, normalizeSearchQuery, prepareSearchWords } from './searchMatcher.ts';

const matches = (query: string, words: readonly unknown[]) => createSearchMatcher(query)(prepareSearchWords(words));

describe('createSearchMatcher', () => {
  describe('number queries', () => {
    it.each([
      '974760673',
      '974 760 673',
      '974760 673',
      '97 4760 673',
      '974   760   673',
      '  974 760 673  ',
      '9 7 4 7 6 0 6 7 3',
      '974 760 673',
      '974 760 673',
      '4760 6',
    ])('matches an org number for the query "%s"', (query) => {
      expect(matches(query, ['Leverandør AS', '974760673'])).toBe(true);
    });

    it('matches a spaced search word with an unspaced query', () => {
      expect(matches('974760673', ['974 760 673'])).toBe(true);
    });

    it('does not match other digits', () => {
      expect(matches('974 760 674', ['974760673'])).toBe(false);
    });

    it('does not match digit groups in another order', () => {
      expect(matches('760 974', ['974760673'])).toBe(false);
    });

    it('does not match digits split across two search words', () => {
      expect(matches('974760673', ['974 760', '673'])).toBe(false);
    });

    it('matches digits inside a text word', () => {
      expect(matches('2024', ['Bygg 2024 AS'])).toBe(true);
    });
  });

  describe('text queries', () => {
    it('keeps spaces between words', () => {
      expect(matches('ola s', ['Nikolas'])).toBe(false);
    });

    it('collapses runs of whitespace', () => {
      expect(matches('ola  nord', ['Ola Nordmann'])).toBe(true);
    });

    it('ignores case', () => {
      expect(matches('OLA', ['ola nordmann'])).toBe(true);
    });

    it('does not match missing words as the text "undefined"', () => {
      expect(matches('undefined', [undefined, null])).toBe(false);
    });
  });

  describe('blank queries', () => {
    it.each(['', '   '])('matches nothing for the query "%s"', (query) => {
      expect(matches(query, ['Leverandør AS', '974760673', ''])).toBe(false);
    });
  });
});

describe('prepareSearchWords', () => {
  it('lowercases each word and keeps a copy without whitespace', () => {
    expect(prepareSearchWords(['Leverandør AS', '974 760 673', undefined])).toEqual({
      text: ['leverandør as', '974 760 673', ''],
      compact: ['leverandøras', '974760673', ''],
    });
  });
});

describe('normalizeSearchQuery', () => {
  it('trims and collapses all kinds of whitespace to one space', () => {
    expect(normalizeSearchQuery(' 974 760  673 ')).toBe('974 760 673');
  });
});
