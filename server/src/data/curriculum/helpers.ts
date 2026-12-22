import { KEYWORDS_DICTIONARY } from './keywordsDictionary.js';
import { KeywordExplanation, Language } from './types.js';

export function pickKeywords(
  lang: Language,
  names: string[],
  custom: KeywordExplanation[] = []
): KeywordExplanation[] {
  const dict = KEYWORDS_DICTIONARY[lang];
  const resolved: KeywordExplanation[] = [];
  const seen = new Set<string>();

  for (const c of custom) {
    seen.add(c.keyword);
    resolved.push(c);
  }
  for (const name of names) {
    if (!seen.has(name) && dict[name]) {
      seen.add(name);
      resolved.push(dict[name]);
    }
  }
  return resolved;
}
