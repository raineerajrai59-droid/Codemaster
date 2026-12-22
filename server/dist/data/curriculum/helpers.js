import { KEYWORDS_DICTIONARY } from './keywordsDictionary.js';
export function pickKeywords(lang, names, custom = []) {
    const dict = KEYWORDS_DICTIONARY[lang];
    const resolved = [];
    const seen = new Set();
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
