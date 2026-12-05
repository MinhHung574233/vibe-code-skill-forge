import { Link } from 'react-router';
import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
import { t } from '@/i18n/core';
import {
  buildClozeSet,
  buildListeningSet,
  buildMeaningSet,
  buildSpeedSet,
  buildSpellingSet,
  buildWeakSet,
  weakWords,
  type PracticeMode,
} from '../domain/practice';
import { WORDS } from '../domain/vocabulary';
import { PracticeRunner } from './PracticeRunner';
import { speechAvailable } from './speech';
import { useVocabProgress } from './useEnglish';

const SET_LENGTH = 10;
const BACK = () => ({ to: '/practice/english', label: t('English') });

function ListeningScreen() {
  if (!speechAvailable()) {
    return (
      <Screen title={t('Listening')} back={BACK()}>
        <EmptyState
          icon="info"
          title={t('Listening is not available')}
          description={t(
            'This device has no text-to-speech voice, so spoken words cannot be played. The other practice modes still work.',
          )}
        />
      </Screen>
    );
  }
  return (
    <PracticeRunner
      mode="listening"
      title={t('Listening')}
      build={() => buildListeningSet(WORDS, SET_LENGTH)}
    />
  );
}

function WeakScreen() {
  const progress = useVocabProgress();
  if (!progress) return <Screen title={t('Weak words')} back={BACK()} />;
  if (weakWords(WORDS, progress).length === 0) {
    return (
      <Screen title={t('Weak words')} back={BACK()}>
        <EmptyState
          icon="check"
          title={t('No weak words yet')}
          description={t(
            'Words you forget or find hard in your reviews will show up here. Do a review first.',
          )}
          action={
            <Link
              to="/practice/english/review"
              className="inline-flex min-h-[50px] items-center justify-center rounded-xl bg-accent px-5 type-headline text-on-accent"
            >
              {t('Start review')}
            </Link>
          }
        />
      </Screen>
    );
  }
  return (
    <PracticeRunner
      mode="weak"
      title={t('Weak words')}
      build={() => buildWeakSet(WORDS, progress)}
    />
  );
}

/** The screen for one practice mode (routes in EnglishModule). */
export function PracticeScreen({ mode }: { mode: PracticeMode }) {
  switch (mode) {
    case 'cloze':
      return (
        <PracticeRunner
          mode="cloze"
          title={t('Fill the blank')}
          build={() => buildClozeSet(WORDS, SET_LENGTH)}
        />
      );
    case 'spelling':
      return (
        <PracticeRunner
          mode="spelling"
          title={t('Spelling')}
          build={() => buildSpellingSet(WORDS, SET_LENGTH)}
        />
      );
    case 'listening':
      return <ListeningScreen />;
    case 'match':
      return (
        <PracticeRunner
          mode="match"
          title={t('Meaning match')}
          build={() => buildMeaningSet(WORDS, SET_LENGTH)}
        />
      );
    case 'speed':
      return (
        <PracticeRunner
          mode="speed"
          title={t('Speed round')}
          autoAdvance
          build={() => buildSpeedSet(WORDS, Math.random, { speech: speechAvailable() })}
        />
      );
    case 'weak':
      return <WeakScreen />;
  }
}
