const whitespace = /\s+/g;
const numberQuery = /^[\d ]+$/;

export interface PreparedWords {
  text: readonly string[];
  compact: readonly string[];
}

export const normalizeSearchQuery = (query: string) => query.trim().replace(whitespace, ' ');

export const prepareSearchWords = (words: readonly unknown[]): PreparedWords => {
  const text = words.map((word) => String(word ?? '').toLowerCase());
  return { text, compact: text.map((word) => word.replace(whitespace, '')) };
};

export const createSearchMatcher = (query: string): ((words: PreparedWords) => boolean) => {
  const text = normalizeSearchQuery(query).toLowerCase();

  if (!text) {
    return () => false;
  }

  if (numberQuery.test(text)) {
    const digits = text.replace(whitespace, '');
    return ({ compact }) => compact.some((word) => word.includes(digits));
  }

  return (words) => words.text.some((word) => word.includes(text));
};
