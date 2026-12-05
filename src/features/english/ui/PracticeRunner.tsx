import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { t } from '@/i18n/core';
import { cn } from '@/utils/cn';
import { recordRun, type RecordOutcome } from '../data/practiceRecords';
import {
  checkSpelling,
  longestStreak,
  type ChoiceQuestion,
  type PracticeMode,
  type PracticeQuestion,
  type SpellingQuestion,
  type SpellingResult,
} from '../domain/practice';
import { WORDS, type Word } from '../domain/vocabulary';
import { GlossLine, definitionVi, exampleVi, optionNote, useGlossReady } from './gloss';
import { speak, speechAvailable } from './speech';
import { useVocabProgress, useVocabService } from './useEnglish';

const BY_ID = new Map(WORDS.map((w) => [w.id, w]));
const wordOf = (id: string): Word => BY_ID.get(id) as Word;

/** A correct answer in the speed round moves on by itself after this long. */
const AUTO_ADVANCE_MS = 1200;

/** Why the answer is right: the term, its definition, an example and the Vietnamese meaning. */
function Reason({ word, listen }: { word: Word; listen?: boolean }) {
  return (
    <div className="mt-3 space-y-1 rounded-xl border border-border bg-surface p-3">
      <div className="flex items-start justify-between gap-2">
        <p className="type-headline">
          {word.term} <span className="type-subhead font-normal text-muted">{t(word.pos)}</span>
        </p>
        {listen && speechAvailable() && (
          <Button
            variant="ghost"
            size="sm"
            aria-label={t('Listen to “{term}”', { term: word.term })}
            onClick={() => speak(word.term)}
          >
            {t('Listen')}
          </Button>
        )}
      </div>
      <p className="type-body">{word.definition}</p>
      <GlossLine text={definitionVi(word)} />
      <p className="type-subhead text-muted">
        <span className="font-medium text-text">{t('Example: ')}</span>
        {word.example}
      </p>
      <GlossLine text={exampleVi(word)} />
      <p className="type-subhead">
        <span className="font-medium">{t('Meaning: ')}</span>
        <span lang="vi">{word.vi}</span>
      </p>
    </div>
  );
}

function choiceHeading(kind: ChoiceQuestion['kind']): string {
  switch (kind) {
    case 'cloze':
      return t('Choose the word that fits the blank.');
    case 'listen-term':
      return t('Listen, then choose the word you heard.');
    case 'listen-meaning':
      return t('Listen, then choose its Vietnamese meaning.');
    case 'term-to-meaning':
      return t('Choose the Vietnamese meaning of this word.');
    case 'meaning-to-term':
      return t('Choose the English term for this Vietnamese meaning.');
  }
}

const isVietnameseOptions = (kind: ChoiceQuestion['kind']) =>
  kind === 'listen-meaning' || kind === 'term-to-meaning';

function ChoiceView({
  question,
  onResolve,
}: {
  question: ChoiceQuestion;
  onResolve: (correct: boolean) => void;
}) {
  const word = wordOf(question.wordId);
  const [picked, setPicked] = useState<number | null>(null);
  const listening = question.kind === 'listen-term' || question.kind === 'listen-meaning';
  const vi = isVietnameseOptions(question.kind);

  // Say the word as the question appears; the button below repeats it.
  useEffect(() => {
    if (listening) speak(word.term);
  }, [listening, word.term]);

  const choose = (option: number) => {
    if (picked !== null) return;
    setPicked(option);
    onResolve(option === question.correct);
  };

  const answered = picked !== null;
  const right = picked === question.correct;
  const answer = question.options[question.correct] ?? '';
  const changedForm =
    question.kind === 'cloze' &&
    question.surface !== undefined &&
    question.surface.toLowerCase() !== word.term.toLowerCase();

  return (
    <>
      <Card className="mt-3">
        <p className="type-subhead text-muted">{choiceHeading(question.kind)}</p>
        {listening ? (
          <div className="mt-3">
            <Button
              fullWidth
              variant="secondary"
              aria-label={t('Play the word')}
              onClick={() => speak(word.term)}
            >
              {t('Play the word')}
            </Button>
          </div>
        ) : (
          <h2
            className="mt-1 type-headline"
            lang={question.kind === 'meaning-to-term' ? 'vi' : 'en'}
          >
            {question.prompt}
          </h2>
        )}
        {changedForm && (
          <p className="mt-1 type-footnote text-muted">
            {t('The word may appear in a different form, such as a plural or past tense.')}
          </p>
        )}
        <div className="mt-3 space-y-2" role="group" aria-label={t('Answers')}>
          {question.options.map((option, i) => {
            const isRight = i === question.correct;
            const isPicked = picked === i;
            return (
              <button
                key={option}
                type="button"
                disabled={answered}
                onClick={() => choose(i)}
                className={cn(
                  'flex min-h-[44px] w-full items-center rounded-xl border px-3 py-2 text-left type-body',
                  answered && isRight
                    ? 'border-success bg-surface'
                    : isPicked
                      ? 'border-danger bg-surface'
                      : 'border-border bg-surface',
                )}
              >
                <span className="min-w-0 flex-1 break-words">
                  <span lang={vi ? 'vi' : 'en'}>{option}</span>
                  {answered && optionNote(option) && (
                    <span
                      className="block type-footnote text-muted"
                      lang={optionNote(option)?.lang}
                    >
                      {optionNote(option)?.text}
                    </span>
                  )}
                </span>
                {answered && isRight && (
                  <span className="ml-2 type-footnote font-medium text-success">
                    {t('Correct')}
                  </span>
                )}
                {isPicked && !isRight && (
                  <span className="ml-2 type-footnote font-medium text-danger">
                    {t('Not this one')}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Card>
      <div aria-live="polite" className="mt-3">
        {answered && (
          <>
            <p className={cn('type-headline', right ? 'text-success' : 'text-danger')}>
              {right ? t('Correct!') : t('Not quite. The answer is “{answer}”.', { answer })}
            </p>
            <Reason word={word} listen />
          </>
        )}
      </div>
    </>
  );
}

function spellingMessage(result: SpellingResult): string {
  switch (result.verdict) {
    case 'wrong-letter':
      return t('Letter {n} is not right. Check the marked letter and try again.', {
        n: result.firstWrong ?? 1,
      });
    case 'too-short':
      return t('Good so far, but the word is longer. It has {n} letters.', { n: result.letters });
    case 'too-long':
      return t('Too many letters. The word has {n} letters.', { n: result.letters });
    case 'empty':
      return t('Type your answer first.');
    case 'correct':
      return '';
  }
}

function SpellingView({
  question,
  onResolve,
}: {
  question: SpellingQuestion;
  onResolve: (correct: boolean) => void;
}) {
  const word = wordOf(question.wordId);
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState('');
  const [tries, setTries] = useState(0);
  const [miss, setMiss] = useState<SpellingResult | null>(null);
  const [done, setDone] = useState<'correct' | 'retry-correct' | 'shown' | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (done) return;
    const result = checkSpelling(value, question.term);
    if (result.correct) {
      setMiss(null);
      setDone(tries === 0 ? 'correct' : 'retry-correct');
      onResolve(tries === 0);
      return;
    }
    setTries((n) => n + 1);
    setMiss(result);
  };

  const reveal = () => {
    if (done) return;
    setMiss(null);
    setDone('shown');
    onResolve(false);
  };

  return (
    <>
      <Card className="mt-3">
        <p className="type-subhead text-muted">{t('Type the English term for this meaning.')}</p>
        <h2 className="mt-1 type-headline" lang="vi">
          {question.meaning}
        </h2>
        <p className="mt-1 type-body">{question.definition}</p>
        {speechAvailable() && (
          <div className="mt-2">
            <Button
              variant="ghost"
              size="sm"
              aria-label={t('Listen to the word')}
              onClick={() => speak(question.term)}
            >
              {t('Listen')}
            </Button>
          </div>
        )}
        <form onSubmit={submit} className="mt-3 space-y-3">
          <div className="space-y-1.5">
            <label htmlFor="spelling-input" className="block px-1 type-subhead font-medium">
              {t('Your spelling')}
            </label>
            <input
              id="spelling-input"
              ref={inputRef}
              value={value}
              readOnly={done !== null}
              onChange={(e) => setValue(e.target.value)}
              autoCapitalize="none"
              autoCorrect="off"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="done"
              className="min-h-12 w-full rounded-xl border border-border bg-surface px-3 text-text"
            />
          </div>
          {done === null && (
            <div className="grid grid-cols-2 gap-2">
              <Button type="submit">{t('Check')}</Button>
              <Button type="button" variant="secondary" onClick={reveal}>
                {t('Show me')}
              </Button>
            </div>
          )}
        </form>
      </Card>
      <div aria-live="polite" className="mt-3">
        {miss && done === null && (
          <div className="rounded-xl border border-danger bg-surface p-3">
            <p className="type-subhead font-medium text-danger">{spellingMessage(miss)}</p>
            <p className="mt-1 type-body" aria-label={t('What you typed')}>
              {miss.marks.map((mark, i) => (
                <span
                  key={i}
                  className={cn(
                    'whitespace-pre',
                    mark.state === 'wrong' && 'border-b-2 border-danger font-bold text-danger',
                    mark.state === 'ok' && 'text-success',
                    mark.state === 'rest' && 'text-muted',
                  )}
                >
                  {mark.char}
                </span>
              ))}
            </p>
          </div>
        )}
        {done && (
          <>
            <p
              className={cn(
                'type-headline',
                done === 'correct'
                  ? 'text-success'
                  : done === 'shown'
                    ? 'text-danger'
                    : 'text-text',
              )}
            >
              {done === 'correct'
                ? t('Correct!')
                : done === 'retry-correct'
                  ? t('Right, after a retry. This one does not score.')
                  : t('The answer is “{answer}”.', { answer: question.term })}
            </p>
            <Reason word={word} listen />
          </>
        )}
      </div>
    </>
  );
}

interface RunnerProps {
  mode: PracticeMode;
  title: string;
  /** Builds a fresh set of questions (called on open and on "Practice again"). */
  build: () => PracticeQuestion[];
  /** Correct answers move on by themselves (speed round). */
  autoAdvance?: boolean;
}

/**
 * One practice run: question, immediate feedback with the reason, next, and a short summary.
 * There is no clock and no session to start or stop; practice never changes the review schedule.
 */
export function PracticeRunner({ mode, title, build, autoAdvance = false }: RunnerProps) {
  const BACK = { to: '/practice/english', label: t('English') };
  const navigate = useNavigate();
  useGlossReady();
  const service = useVocabService();
  const progress = useVocabProgress();
  const [questions, setQuestions] = useState<PracticeQuestion[]>(build);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [resolved, setResolved] = useState<boolean | null>(null);
  const [outcome, setOutcome] = useState<RecordOutcome | null>(null);
  const [added, setAdded] = useState<ReadonlySet<string>>(new Set());
  const [error, setError] = useState<string | null>(null);

  const total = questions.length;
  const finished = index >= total;
  const question = questions[index];

  const resolve = useCallback((correct: boolean) => {
    setResolved(correct);
    setResults((r) => [...r, correct]);
  }, []);

  const next = useCallback(() => {
    if (index + 1 >= total) {
      setOutcome(
        recordRun(mode, {
          correct: results.filter(Boolean).length,
          total,
          streak: longestStreak(results),
        }),
      );
    }
    setResolved(null);
    setIndex((i) => i + 1);
  }, [index, mode, results, total]);

  useEffect(() => {
    if (!autoAdvance || resolved !== true) return;
    const id = window.setTimeout(next, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [autoAdvance, resolved, next]);

  const again = () => {
    setQuestions(build());
    setIndex(0);
    setResults([]);
    setResolved(null);
    setOutcome(null);
    setAdded(new Set());
    setError(null);
  };

  const addToReview = async (wordId: string) => {
    setError(null);
    try {
      await service.addToReview(wordId);
      setAdded((s) => new Set(s).add(wordId));
    } catch {
      setError(t('Could not add the word. Try again.'));
    }
  };

  if (finished) {
    const correct = results.filter(Boolean).length;
    const missedIds = [
      ...new Set(questions.filter((_, i) => results[i] === false).map((q) => q.wordId)),
    ];
    return (
      <Screen title={title} back={BACK}>
        <Card>
          <h2 className="type-title-2" role="status">
            {t('{score} of {total} correct', { score: correct, total })}
          </h2>
          {outcome && (
            <p className="mt-1 type-body text-muted">
              {outcome.newBest ? `${t('New best!')} ` : ''}
              {t('Best: {correct} of {total}', {
                correct: outcome.record.bestCorrect,
                total: outcome.record.bestTotal,
              })}
              {' · '}
              {t('Best streak: {n}', { n: outcome.record.bestStreak })}
            </p>
          )}
          <p className="mt-1 type-footnote text-muted">
            {t('Practice only: this does not change your review schedule.')}
          </p>
        </Card>

        <section aria-labelledby="missed-title" className="mt-4">
          <h2 id="missed-title" className="px-1 type-headline">
            {t('Words to look at again')}
          </h2>
          {missedIds.length === 0 ? (
            <p className="mt-2 px-1 type-body text-muted">
              {t('No misses. Every answer was right.')}
            </p>
          ) : (
            <ul className="mt-2 space-y-2">
              {missedIds.map((id) => {
                const word = wordOf(id);
                const inReview = added.has(id) || progress?.has(id);
                return (
                  <li key={id}>
                    <Card>
                      <p className="type-headline">{word.term}</p>
                      <p className="type-body" lang="vi">
                        {word.vi}
                      </p>
                      <p className="mt-1 type-subhead text-muted">{word.definition}</p>
                      <div className="mt-2">
                        {inReview ? (
                          <p className="type-footnote text-muted">
                            {added.has(id)
                              ? t('Added to your review queue.')
                              : t('Already in your review queue.')}
                          </p>
                        ) : (
                          <Button
                            variant="secondary"
                            size="sm"
                            aria-label={t('Add “{term}” to review', { term: word.term })}
                            onClick={() => void addToReview(id)}
                          >
                            {t('Add to review')}
                          </Button>
                        )}
                      </div>
                    </Card>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {error && (
          <p role="alert" className="mt-3 type-subhead text-danger">
            {error}
          </p>
        )}
        <div className="mt-4 flex flex-col gap-2">
          <Button onClick={again}>{t('Practise again')}</Button>
          <Button variant="secondary" onClick={() => void navigate('/practice/english')}>
            {t('Back to English')}
          </Button>
        </div>
      </Screen>
    );
  }

  if (!question) return <Screen title={title} back={BACK} />;

  return (
    <Screen title={title} back={BACK}>
      <ProgressBar value={index / total} label={t('Practice progress')} />
      <p className="mt-2 px-1 type-footnote text-muted">
        {t('Question {n} of {total}', { n: index + 1, total })}
      </p>
      {question.type === 'choice' ? (
        <ChoiceView key={index} question={question} onResolve={resolve} />
      ) : (
        <SpellingView key={index} question={question} onResolve={resolve} />
      )}
      {resolved !== null && (
        <div className="mt-4">
          <Button fullWidth onClick={next}>
            {index + 1 === total ? t('See result') : t('Next question')}
          </Button>
        </div>
      )}
    </Screen>
  );
}
