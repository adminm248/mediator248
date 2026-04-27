import { translations, type TranslationKey } from './translations';
import type { Lang } from './types';

export function t(key: TranslationKey, lang: Lang): string {
  return translations[key][lang];
}
