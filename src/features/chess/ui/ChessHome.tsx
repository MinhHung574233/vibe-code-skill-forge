import { Link } from 'react-router';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { ListRow, Section } from '@/components/Section';
import { Skeleton } from '@/components/Skeleton';
import { StatTile } from '@/components/StatTile';
import { t } from '@/i18n/core';
import { OPENINGS, openingById } from '../domain/openings';
import { suggestPractice, type Suggestion } from '../domain/practice';
import { POSITIONS, positionById } from '../domain/positions';
import { PUZZLES, THEME_LABELS } from '../domain/puzzles';
import { BeatHardTips } from './BeatHardTips';
import { sideName } from './labels';
import { goalText } from './positionText';
import { CHESS_BASE, LEVEL_LABEL, useChessSummary } from './useChess';

const START_LINK =
  'mt-3 inline-flex min-h-[50px] w-full items-center justify-center rounded-xl bg-accent px-5 type-headline text-on-accent active:scale-[0.98] active:opacity-80';

/** The one thing to do next, from the learner's own progress. */
function TodayCard({ suggestion }: { suggestion: Suggestion }) {
  let title: string;
  let detail: string;
  let reason: string;
  let to: string;
  let state: { coach: true } | undefined;

  if (suggestion.kind === 'position') {
    const position = positionById(suggestion.positionId);
    title = position ? t(position.title) : t('Practice positions');
    detail = position ? goalText(position.goal, position.maxMoves) : '';
    reason = suggestion.first
      ? t('A good place to start: it teaches one skill and takes a few minutes.')
      : t('The next position you have not completed yet.');
    to = `${CHESS_BASE}/positions/${suggestion.positionId}`;
  } else if (suggestion.kind === 'opening') {
    const opening = openingById(suggestion.openingId);
    title = opening ? t(opening.name) : t('Openings');
    detail = opening
      ? t('{eco} · you play {color} · {n} moves', {
          eco: opening.eco,
          color: sideName(opening.side),
          n: opening.moves.length,
        })
      : '';
    reason = t('A line you have not finished yet.');
    to = `${CHESS_BASE}/openings/${suggestion.openingId}`;
  } else if (suggestion.kind === 'theme') {
    title = t('{theme} puzzles', { theme: t(THEME_LABELS[suggestion.theme]) });
    detail = t('{solved} of {total} solved so far.', {
      solved: suggestion.solved,
      total: suggestion.total,
    });
    reason = t('Your weakest theme right now.');
    to = `${CHESS_BASE}/puzzles?theme=${suggestion.theme}`;
  } else {
    title = t('Play a game with the coach');
    detail = t('The coach checks each move and shows a better one when you slip.');
    reason = t('Games put everything you practised to use.');
    to = `${CHESS_BASE}/play`;
    state = { coach: true };
  }

  return (
    <Card className="mb-4" role="region" aria-labelledby="today-heading">
      <h2 id="today-heading" className="type-headline">
        {t('Today’s practice')}
      </h2>
      <p className="mt-1 type-body">{title}</p>
      {detail && <p className="type-subhead text-muted">{detail}</p>}
      <p className="type-footnote text-muted">{reason}</p>
      <Link to={to} {...(state ? { state } : {})} className={START_LINK}>
        {t('Start')}
      </Link>
    </Card>
  );
}

export function ChessHome() {
  const summary = useChessSummary();

  return (
    <Screen title={t('Chess')} back={{ to: '/practice', label: t('Practice') }}>
      {summary === undefined ? (
        <div className="space-y-3" aria-busy="true">
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-24 w-full rounded-2xl" />
        </div>
      ) : (
        <>
          {summary.draft && (
            <Card className="mb-4" role="region" aria-labelledby="resume-heading">
              <h2 id="resume-heading" className="type-headline">
                {summary.draft.finished ? t('Game not saved yet') : t('Game in progress')}
              </h2>
              <p className="mt-1 type-subhead text-muted">
                {t('{level} engine, you play {color}, {n} moves played.', {
                  level: t(LEVEL_LABEL[summary.draft.level]),
                  color: sideName(summary.draft.color),
                  n: summary.draft.moves.length,
                })}
              </p>
              {summary.draft.finished && (
                <p className="mt-1 type-subhead text-muted">
                  {t('This game is over, but its result has not been saved yet.')}
                </p>
              )}
              <Link
                to={`${CHESS_BASE}/play`}
                className="mt-3 inline-flex min-h-[50px] w-full items-center justify-center rounded-xl bg-accent px-5 type-headline text-on-accent active:scale-[0.98] active:opacity-80"
              >
                {summary.draft.finished ? t('Try saving again') : t('Resume game')}
              </Link>
            </Card>
          )}

          <TodayCard suggestion={suggestPractice(summary.practice)} />

          <div className="grid grid-cols-2 gap-3">
            <StatTile
              label={t('Puzzle rating')}
              value={String(summary.ratings.puzzle.value)}
              hint={t('{n} rated', { n: summary.ratings.puzzle.games })}
              icon="target"
            />
            <StatTile
              label={t('Play rating')}
              value={String(summary.ratings.play.value)}
              hint={t('{n} rated games', { n: summary.ratings.play.games })}
              icon="chess"
            />
            <StatTile
              label={t('Puzzles solved')}
              value={`${summary.puzzlesSolved}/${PUZZLES.length}`}
              icon="check"
            />
            <StatTile
              label={t('Puzzle streak')}
              value={`${summary.puzzleStreakDays}`}
              hint={summary.puzzleStreakDays === 1 ? t('day') : t('days')}
              icon="flame"
            />
          </div>
          <p className="mt-2 px-1 type-footnote text-muted">
            {t(
              'SkillForge ratings are only comparable with themselves. They are not FIDE or online ratings.',
            )}
          </p>
        </>
      )}

      <Section
        title={t('Train')}
        footer={
          summary
            ? t('Record against the engine: {wins} won, {draws} drawn, {losses} lost.', {
                wins: summary.games.wins,
                draws: summary.games.draws,
                losses: summary.games.losses,
              })
            : undefined
        }
      >
        <ListRow
          title={t('Puzzles')}
          subtitle={t('{n} tactics, picked near your rating', { n: PUZZLES.length })}
          icon="target"
          iconColor="#64748b"
          to={`${CHESS_BASE}/puzzles`}
        />
        <ListRow
          title={t('Play the engine')}
          subtitle={t('Three levels, coach mode, undo and resign')}
          icon="chess"
          iconColor="#64748b"
          to={`${CHESS_BASE}/play`}
        />
        <ListRow
          title={t('Practice positions')}
          subtitle={t('{n} exercises: checkmates, pawn endings, winning a won game', {
            n: POSITIONS.length,
          })}
          icon="check"
          iconColor="#64748b"
          to={`${CHESS_BASE}/positions`}
        />
        <ListRow
          title={t('Openings')}
          subtitle={t('{n} lines to drill', { n: OPENINGS.length })}
          icon="book"
          iconColor="#64748b"
          to={`${CHESS_BASE}/openings`}
        />
      </Section>

      <BeatHardTips />
    </Screen>
  );
}
