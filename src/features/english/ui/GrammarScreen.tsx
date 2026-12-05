import { Navigate, Route, Routes, useParams } from 'react-router';
import { Screen } from '@/components/Screen';
import { ListRow, Section } from '@/components/Section';
import { t } from '@/i18n/core';
import {
  buildGrammarSet,
  grammarCount,
  grammarTopic,
  GRAMMAR_TOPICS,
  isGrammarTopic,
} from '../domain/grammar';
import { ExerciseRunner } from './ExerciseRunner';

const BASE = '/practice/english/grammar';
/** Questions in one run. */
const RUN_LENGTH = 10;
const MIXED = 'mixed';

const englishHome = () => ({ to: '/practice/english', label: t('English') });
const grammarMenu = () => ({ to: BASE, label: t('Grammar') });

const countLine = (n: number) => t('{n} questions', { n });

/** The menu: one mixed run or one topic at a time. */
function GrammarMenu() {
  return (
    <Screen title={t('Grammar')} back={englishHome()}>
      <p className="px-1 type-body text-muted">
        {t(
          'Pick the correct word or sentence. Each answer is explained, and nothing here changes your review schedule.',
        )}
      </p>

      <Section>
        <ListRow
          title={t('All topics (mixed)')}
          subtitle={[
            t('Ten questions from every topic, in random order.'),
            countLine(grammarCount()),
          ].join(' · ')}
          icon="target"
          to={`${BASE}/${MIXED}`}
        />
      </Section>

      <Section title={t('Grammar topics')} footer={t('Ten questions on one topic at a time.')}>
        {GRAMMAR_TOPICS.map((topic) => (
          <ListRow
            key={topic.id}
            title={t(topic.label)}
            subtitle={[t(topic.description), countLine(grammarCount(topic.id))].join(' · ')}
            icon="note"
            to={`${BASE}/${topic.id}`}
          />
        ))}
      </Section>
    </Screen>
  );
}

/** A run of ten questions on one topic (or on all of them for `mixed`). */
function GrammarRun() {
  const { topic = '' } = useParams();
  const mixed = topic === MIXED;
  if (!mixed && !isGrammarTopic(topic)) return <Navigate to={BASE} replace />;
  const info = mixed ? undefined : grammarTopic(topic);
  const title = info ? t(info.label) : t('All topics (mixed)');
  return (
    <ExerciseRunner
      key={topic}
      mode="grammar"
      title={title}
      back={grammarMenu()}
      build={() =>
        buildGrammarSet(RUN_LENGTH, Math.random, isGrammarTopic(topic) ? topic : undefined)
      }
    />
  );
}

/** Grammar practice, mounted at `practice/english/grammar/*`. */
export function GrammarScreen() {
  return (
    <Routes>
      <Route index element={<GrammarMenu />} />
      <Route path=":topic" element={<GrammarRun />} />
    </Routes>
  );
}
