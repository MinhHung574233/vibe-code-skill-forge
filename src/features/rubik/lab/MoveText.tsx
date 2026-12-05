import { Fragment, useId, useMemo, useState } from 'react';
import { Link, useInRouterContext } from 'react-router';
import { Button } from '@/components/Button';
import { t } from '@/i18n/core';
import { cn } from '@/utils/cn';
import { applyMove, parseAlgorithm, solvedCube } from '../domain/cube';
import { CubeView } from './CubeView';
import {
  describeMove,
  FACE_LEGEND,
  moveLabel,
  parseToken,
  SYMBOLS_PATH,
  tokenize,
} from './notation';

export interface MoveTextProps {
  /** An algorithm or scramble in standard notation, e.g. `R U R' U'`. */
  moves: string;
  /** Spoken name of the group of chips. */
  label?: string;
  /** Show the "What do these letters mean?" helper under the chips. */
  help?: boolean;
  /** Show a before/after picture of the symbol in the explanation. Default true. */
  preview?: boolean;
  className?: string;
}

export const CHIP_BASE =
  'inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border px-2.5 font-mono type-body font-semibold transition-colors active:opacity-70';

/** A before/after picture of one symbol, played on a solved cube. */
function MovePreview({ token }: { token: string }) {
  const { before, after } = useMemo(() => {
    const solved = solvedCube();
    const moves = parseAlgorithm(token);
    const move = moves?.[0];
    return { before: solved, after: move ? applyMove(solved, move) : solved };
  }, [token]);
  return (
    <div className="mt-3 flex gap-3">
      <figure className="m-0 min-w-0 flex-1">
        <CubeView
          cube={before}
          view="iso"
          letters={false}
          label={t('A solved cube, before the move')}
        />
        <figcaption className="text-center type-footnote text-muted">{t('Before')}</figcaption>
      </figure>
      <figure className="m-0 min-w-0 flex-1">
        <CubeView
          cube={after}
          view="iso"
          letters={false}
          label={t('The same cube after {token}', { token })}
        />
        <figcaption className="text-center type-footnote text-muted">
          {t('After {token}', { token })}
        </figcaption>
      </figure>
    </div>
  );
}

function Legend({ onClose }: { onClose: () => void }) {
  const routed = useInRouterContext();
  return (
    <div className="mt-2 rounded-xl bg-accent-soft p-3 type-subhead">
      <p className="font-semibold">{t('How to read the letters')}</p>
      <ul className="mt-1 list-disc space-y-0.5 pl-5">
        {FACE_LEGEND.map(({ letter, word }) => (
          <li key={letter}>
            <span className="font-mono font-semibold">{letter}</span> = {t(word)}
          </li>
        ))}
        <li>{t('No mark: turn that face a quarter turn clockwise, looking straight at it.')}</li>
        <li>
          <span className="font-mono font-semibold">{"'"}</span>{' '}
          {t('(a tick) means counter-clockwise, the other way round.')}
        </li>
        <li>
          <span className="font-mono font-semibold">2</span>{' '}
          {t('means a half turn, two quarter turns.')}
        </li>
      </ul>
      <p className="mt-2">{t('Read from left to right. Tap any move to see what it does.')}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {routed && (
          <Link
            to={SYMBOLS_PATH}
            className="inline-flex min-h-[44px] items-center rounded-xl bg-accent px-4 type-subhead font-semibold text-on-accent active:opacity-80"
          >
            {t('Open the full lesson')}
          </Link>
        )}
        <Button variant="ghost" size="sm" onClick={onClose}>
          {t('Close')}
        </Button>
      </div>
    </div>
  );
}

/**
 * An algorithm or scramble as tappable chips. Tapping a chip opens a plain-words explanation
 * of that symbol, with a before/after picture. Chips are separated by real spaces so the text of
 * the group reads as the algorithm itself.
 */
export function MoveText({ moves, label, help = false, preview = true, className }: MoveTextProps) {
  const tokens = useMemo(() => tokenize(moves), [moves]);
  const [open, setOpen] = useState<number | null>(null);
  const [legend, setLegend] = useState(false);
  const panelId = useId();
  const openToken = open === null ? null : (tokens[open] ?? null);
  const lines = openToken ? describeMove(openToken) : [];

  return (
    <div className={cn('min-w-0', className)}>
      <div
        role="group"
        aria-label={label ?? t('Moves')}
        className="flex flex-wrap gap-1.5 break-words"
      >
        {tokens.map((token, i) => {
          const valid = parseToken(token) !== null;
          return (
            <Fragment key={i}>
              {i > 0 ? ' ' : null}
              {valid ? (
                <button
                  type="button"
                  aria-label={`${token}: ${moveLabel(token)}`}
                  aria-expanded={open === i}
                  aria-controls={panelId}
                  onClick={() => setOpen(open === i ? null : i)}
                  className={cn(
                    CHIP_BASE,
                    open === i
                      ? 'border-accent bg-accent text-on-accent'
                      : 'border-border bg-surface text-text',
                  )}
                >
                  {token}
                </button>
              ) : (
                <span className="inline-flex min-h-[44px] items-center px-1 font-mono type-body">
                  {token}
                </span>
              )}
            </Fragment>
          );
        })}
      </div>

      <div id={panelId} aria-live="polite">
        {openToken && (
          <div className="mt-2 rounded-xl bg-accent-soft p-3">
            <p className="font-mono type-headline">{openToken}</p>
            {lines.map((line, i) => (
              <p key={i} className={cn('type-subhead', i === 0 ? 'mt-1' : 'mt-1 text-muted')}>
                {line}
              </p>
            ))}
            {preview && <MovePreview token={openToken} />}
            <Button variant="ghost" size="sm" className="mt-1" onClick={() => setOpen(null)}>
              {t('Close')}
            </Button>
          </div>
        )}
      </div>

      {help && (
        <>
          <Button
            variant="ghost"
            size="sm"
            className="mt-1 -ml-4"
            aria-expanded={legend}
            onClick={() => setLegend((v) => !v)}
          >
            {t('What do these letters mean?')}
          </Button>
          {legend && <Legend onClose={() => setLegend(false)} />}
        </>
      )}
    </div>
  );
}
