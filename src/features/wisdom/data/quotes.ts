import { QUOTES_A } from './quotesA';
import { QUOTES_B } from './quotesB';
import type { Quote } from './types';

export type { Quote, QuoteTag } from './types';
export { QUOTE_TAG_LABELS } from './types';

export const QUOTES: readonly Quote[] = [...QUOTES_A, ...QUOTES_B];
