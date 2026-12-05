import { t } from '@/i18n/core';
import {
  buildCollocationSet,
  buildOddOneOutSet,
  buildSynonymSet,
  buildWordFormSet,
} from '../domain/usage';
import { ExerciseRunner } from './ExerciseRunner';

export type UsageMode = 'synonyms' | 'word-forms' | 'collocations' | 'odd-one-out';

const QUESTIONS = 10;

/** One word-usage practice: ten multiple-choice questions, each explained in English and Vietnamese. */
export function UsageScreen({ mode }: { mode: UsageMode }) {
  switch (mode) {
    case 'synonyms':
      return (
        <ExerciseRunner
          mode={mode}
          title={t('Synonyms and opposites')}
          build={() => buildSynonymSet(QUESTIONS)}
        />
      );
    case 'word-forms':
      return (
        <ExerciseRunner
          mode={mode}
          title={t('Word forms')}
          build={() => buildWordFormSet(QUESTIONS)}
        />
      );
    case 'collocations':
      return (
        <ExerciseRunner
          mode={mode}
          title={t('Collocations')}
          build={() => buildCollocationSet(QUESTIONS)}
        />
      );
    case 'odd-one-out':
      return (
        <ExerciseRunner
          mode={mode}
          title={t('Odd one out')}
          build={() => buildOddOneOutSet(QUESTIONS)}
        />
      );
  }
}
