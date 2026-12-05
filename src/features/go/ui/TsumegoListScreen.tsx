import { useMemo } from 'react';
import { Link } from 'react-router';
import { Icon } from '@/components/Icon';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { ListRow, Section } from '@/components/Section';
import { t } from '@/i18n/core';
import { nextUnsolvedProblem, solvedAmong } from '../domain/practicePlan';
import { categoryLabel, objectiveText } from '../domain/tsumegoTypes';
import { PROBLEMS_BY_DIFFICULTY, TSUMEGO_PROBLEMS } from '../domain/tsumego';
import { useGoContext, usePuzzleProgress } from './hooks';

function levelTitle(difficulty: 1 | 2 | 3 | 4 | 5): string {
  switch (difficulty) {
    case 1:
      return t('Level 1 · First steps');
    case 2:
      return t('Level 2 · Easy');
    case 3:
      return t('Level 3 · Medium');
    case 4:
      return t('Level 4 · Hard');
    case 5:
      return t('Level 5 · Expert');
  }
}

export function TsumegoListScreen() {
  const { base } = useGoContext();
  const progress = usePuzzleProgress();
  const solvedIds = useMemo(
    () =>
      new Set(
        progress ? [...progress.values()].filter((p) => p.solved === 1).map((p) => p.puzzleId) : [],
      ),
    [progress],
  );
  const solvedCount = solvedAmong(TSUMEGO_PROBLEMS, solvedIds);
  const next = nextUnsolvedProblem(solvedIds);

  return (
    <Screen title={t('Tsumego')} back={{ to: base, label: t('Go') }}>
      <p className="type-subhead text-muted">
        {t(
          'Life-and-death problems. {solved} of {total} solved. Every answer is checked by a search of the diagram, not just stored.',
          { solved: solvedCount, total: TSUMEGO_PROBLEMS.length },
        )}
      </p>
      <div className="mt-3">
        <ProgressBar value={solvedCount / TSUMEGO_PROBLEMS.length} label={t('Problems solved')} />
      </div>
      {progress && (
        <div className="mt-4">
          {next ? (
            <Link
              to={`${base}/tsumego/${next.id}`}
              className="inline-flex min-h-[50px] w-full items-center justify-center rounded-xl bg-accent px-5 text-center type-headline text-on-accent active:scale-[0.98] active:opacity-80"
            >
              {t('Next unsolved: {title}', { title: t(next.title) })}
            </Link>
          ) : (
            <p className="type-headline text-success">{t('Every problem is solved. Well done!')}</p>
          )}
        </div>
      )}
      {PROBLEMS_BY_DIFFICULTY.map(({ difficulty, problems }) => (
        <Section
          key={difficulty}
          title={t('{title} · {solved}/{total}', {
            title: levelTitle(difficulty),
            solved: solvedAmong(problems, solvedIds),
            total: problems.length,
          })}
        >
          {problems.map((problem) => {
            const solved = solvedIds.has(problem.id);
            return (
              <ListRow
                key={problem.id}
                title={t(problem.title)}
                subtitle={`${objectiveText(problem)} · ${categoryLabel(problem.category)}`}
                to={`${base}/tsumego/${problem.id}`}
                accessory={
                  <span className="flex items-center gap-1 text-muted">
                    {solved && (
                      <Icon name="check" size={20} className="text-success" label={t('Solved')} />
                    )}
                    <Icon name="chevronRight" size={18} />
                  </span>
                }
              />
            );
          })}
        </Section>
      ))}
    </Screen>
  );
}
