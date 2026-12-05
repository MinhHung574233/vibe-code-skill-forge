import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { t } from '@/i18n/core';
import { cn } from '@/utils/cn';
import { OBSTACLE, type BoardSize, type Stone } from '../domain/board';
import { markLabel, threatGlyph, type BoardMark, type BoardView } from './boardMarks';
import { cellName, columnLetter } from './labels';

interface CaroBoardProps {
  size: BoardSize;
  /** 0 empty, 1 / 2 stones, OBSTACLE (3) a blocked square. */
  cells: Uint8Array;
  /** The stone the person plays (only used to word the cell labels). */
  humanStone: Stone;
  lastMove: number | null;
  winLine: readonly number[];
  /** A cell chosen but not yet confirmed (confirm-each-move mode). */
  preview: number | null;
  /** Clicks are ignored (computer thinking, game over). The board stays readable and focusable. */
  locked: boolean;
  onSelect: (index: number) => void;
  /** Only this part of the board is drawn and reachable (the tactics trainer crops to the action). */
  view?: BoardView;
  /** Outlines drawn on cells (threats, a hint, the verdict of a tapped cell). */
  marks?: readonly BoardMark[];
}

/** Traditional marker points ("hoshi") that help the eye find the centre. */
const STAR_POINTS: Record<BoardSize, readonly (readonly [number, number])[]> = {
  15: [
    [3, 3],
    [3, 11],
    [7, 7],
    [11, 3],
    [11, 11],
  ],
  9: [
    [2, 2],
    [2, 6],
    [4, 4],
    [6, 2],
    [6, 6],
  ],
  19: [3, 9, 15].flatMap((r) => [3, 9, 15].map((c) => [r, c] as const)),
};

/** Width of the strip left of and above the grid that carries the coordinate labels (in cells). */
const MARGIN = 0.62;

/** Stone 1 is a filled disc, stone 2 a hollow one: told apart by shape, not by colour alone. */
function StoneMark({
  stone,
  row,
  col,
  ghost = false,
}: {
  stone: Stone;
  row: number;
  col: number;
  ghost?: boolean;
}) {
  return (
    <circle
      cx={col + 0.5}
      cy={row + 0.5}
      r={0.4}
      style={{
        fill: stone === 1 ? 'var(--text)' : 'var(--surface)',
        stroke: 'var(--text)',
        strokeWidth: 0.07,
        opacity: ghost ? 0.45 : 1,
      }}
    />
  );
}

/** An outline on a cell: each kind has its own shape or glyph, never colour alone. */
function MarkShape({ mark, row, col }: { mark: BoardMark; row: number; col: number }) {
  const cx = col + 0.5;
  const cy = row + 0.5;
  const square = (stroke: string, dashed: boolean, fill = 'none') => (
    <rect
      x={col + 0.08}
      y={row + 0.08}
      width={0.84}
      height={0.84}
      rx={0.12}
      style={{
        fill,
        stroke,
        strokeWidth: 0.08,
        strokeDasharray: dashed ? '0.16 0.14' : undefined,
      }}
    />
  );
  const glyph = (value: string, color: string, size: number) => (
    <text
      x={cx}
      y={cy}
      textAnchor="middle"
      dominantBaseline="central"
      style={{ fill: color, fontSize: size, fontWeight: 700 }}
    >
      {value}
    </text>
  );
  switch (mark.kind) {
    case 'bad': {
      const d = 0.24;
      return (
        <g>
          {square('var(--danger)', true)}
          <path
            d={`M${cx - d} ${cy - d}L${cx + d} ${cy + d}M${cx + d} ${cy - d}L${cx - d} ${cy + d}`}
            style={{
              stroke: 'var(--danger)',
              strokeWidth: 0.12,
              strokeLinecap: 'round',
              fill: 'none',
            }}
          />
        </g>
      );
    }
    case 'good':
      return (
        <g>
          <circle
            cx={cx}
            cy={cy}
            r={0.47}
            style={{ fill: 'none', stroke: 'var(--success)', strokeWidth: 0.1 }}
          />
          <path
            d={`M${cx - 0.2} ${cy}L${cx - 0.04} ${cy + 0.16}L${cx + 0.22} ${cy - 0.16}`}
            style={{
              stroke: 'var(--success)',
              strokeWidth: 0.12,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              fill: 'none',
            }}
          />
        </g>
      );
    case 'hint':
      return (
        <g>
          {square('var(--accent)', true, 'var(--accent-soft)')}
          {glyph('?', 'var(--accent)', 0.62)}
        </g>
      );
    case 'threat': {
      const color = mark.side === 'you' ? 'var(--accent)' : 'var(--danger)';
      return (
        <g>
          {square(color, mark.side === 'opponent')}
          {glyph(threatGlyph(mark.level), color, mark.level === 'four-three' ? 0.4 : 0.5)}
        </g>
      );
    }
  }
}

function describeCell(
  size: BoardSize,
  index: number,
  stone: number,
  humanStone: Stone,
  extra: string[],
): string {
  const who =
    stone === 0
      ? t('empty')
      : stone === OBSTACLE
        ? t('blocked square')
        : stone === humanStone
          ? t('your stone')
          : t('computer stone');
  return [t('{cell}, {who}', { cell: cellName(size, index), who }), ...extra].join(', ');
}

/**
 * The board: an SVG drawing (lines, stones, markers) under a grid of real buttons that carry
 * the interaction and the accessibility. One tab stop with arrow-key navigation (roving
 * tabindex) so keyboard and screen-reader users are not walked through 225 cells.
 *
 * On a 375 pt phone a 15x15 cell is only about 23 pt wide, below the 44 pt target. The page
 * therefore offers "confirm each move" (tap to aim, tap again or press Place stone), which
 * turns a mis-tap into a correction instead of a lost move. A 19x19 cell is about 20 pt wide.
 * The tactics trainer crops the board (`view`) to the part where the action is, so cells are
 * bigger there.
 *
 * Blocked squares are drawn dark and hatched and are not buttons: nobody can play there and
 * they are skipped by the arrow keys. They still have an accessible name.
 */
export function CaroBoard({
  size,
  cells,
  humanStone,
  lastMove,
  winLine,
  preview,
  locked,
  onSelect,
  view,
  marks = [],
}: CaroBoardProps) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const hatchId = `caro-hatch-${useId().replace(/:/g, '')}`;
  const bounds: BoardView = view ?? { top: 0, left: 0, bottom: size - 1, right: size - 1 };
  const rowCount = bounds.bottom - bounds.top + 1;
  const colCount = bounds.right - bounds.left + 1;
  const [focusIndex, setFocusIndex] = useState(
    (bounds.top + Math.floor(rowCount / 2)) * size + bounds.left + Math.floor(colCount / 2),
  );
  const onWinLine = new Set(winLine);
  const markAt = new Map(marks.map((mark) => [mark.index, mark]));
  const first = winLine[0];
  const last = winLine[winLine.length - 1];

  const inside = (r: number, c: number) =>
    r >= bounds.top && r <= bounds.bottom && c >= bounds.left && c <= bounds.right;
  const inView = (index: number) => inside(Math.floor(index / size), index % size);

  const moveFocus = (index: number) => {
    setFocusIndex(index);
    buttons.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const row = Math.floor(index / size);
    const col = index % size;
    const step: Record<string, [number, number]> = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    };
    const delta = step[event.key];
    if (!delta) return;
    event.preventDefault();
    // Step over blocked squares; stay put when the edge is reached first.
    let nextRow = row + delta[0];
    let nextCol = col + delta[1];
    while (inside(nextRow, nextCol) && cells[nextRow * size + nextCol] === OBSTACLE) {
      nextRow += delta[0];
      nextCol += delta[1];
    }
    if (!inside(nextRow, nextCol)) return;
    moveFocus(nextRow * size + nextCol);
  };

  const rowLines = Array.from({ length: rowCount }, (_, k) => bounds.top + k + 0.5);
  const colLines = Array.from({ length: colCount }, (_, k) => bounds.left + k + 0.5);
  const totalW = colCount + MARGIN;
  const totalH = rowCount + MARGIN;
  // Lines run to the real edge of the board, or just to the edge of the cropped picture.
  const x1 = bounds.left === 0 ? 0.5 : bounds.left;
  const x2 = bounds.right === size - 1 ? size - 0.5 : bounds.right + 1;
  const y1 = bounds.top === 0 ? 0.5 : bounds.top;
  const y2 = bounds.bottom === size - 1 ? size - 0.5 : bounds.bottom + 1;

  return (
    <div
      className="relative w-full touch-manipulation select-none"
      style={{ aspectRatio: `${totalW} / ${totalH}` }}
    >
      <svg
        viewBox={`${bounds.left - MARGIN} ${bounds.top - MARGIN} ${totalW} ${totalH}`}
        className="absolute inset-0 size-full"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern
            id={hatchId}
            width={0.26}
            height={0.26}
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width={0.26} height={0.26} style={{ fill: 'var(--text)' }} />
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={0.26}
              style={{ stroke: 'var(--bg)', strokeWidth: 0.09 }}
            />
          </pattern>
        </defs>
        <rect
          x={bounds.left - MARGIN}
          y={bounds.top - MARGIN}
          width={totalW}
          height={totalH}
          rx={0.35}
          style={{ fill: 'var(--accent-soft)' }}
        />
        <g
          style={{ fill: 'var(--text-muted)', fontSize: 0.42, textAnchor: 'middle' }}
          fontFamily="inherit"
        >
          {Array.from({ length: Math.max(rowCount, colCount) }, (_, k) => (
            <g key={k}>
              {k < colCount && (
                <text x={bounds.left + k + 0.5} y={bounds.top - 0.2}>
                  {columnLetter(bounds.left + k)}
                </text>
              )}
              {k < rowCount && (
                <text x={bounds.left - 0.3} y={bounds.top + k + 0.65}>
                  {size - (bounds.top + k)}
                </text>
              )}
            </g>
          ))}
        </g>
        <g style={{ stroke: 'var(--text-muted)', strokeWidth: 0.04 }}>
          {rowLines.map((p) => (
            <line key={`h-${p}`} x1={x1} x2={x2} y1={p} y2={p} />
          ))}
          {colLines.map((p) => (
            <line key={`v-${p}`} y1={y1} y2={y2} x1={p} x2={p} />
          ))}
        </g>
        {STAR_POINTS[size]
          .filter(([r, c]) => inside(r, c))
          .map(([r, c]) => (
            <circle
              key={`${r}-${c}`}
              cx={c + 0.5}
              cy={r + 0.5}
              r={0.1}
              style={{ fill: 'var(--text-muted)' }}
            />
          ))}
        {Array.from(cells, (stone, index) =>
          stone !== OBSTACLE || !inView(index) ? null : (
            <rect
              key={`blocked-${index}`}
              x={(index % size) + 0.06}
              y={Math.floor(index / size) + 0.06}
              width={0.88}
              height={0.88}
              rx={0.1}
              style={{ fill: `url(#${hatchId})`, stroke: 'var(--text)', strokeWidth: 0.05 }}
            />
          ),
        )}
        {Array.from(cells, (stone, index) =>
          stone === 0 || stone === OBSTACLE || !inView(index) ? null : (
            <StoneMark
              key={index}
              stone={stone === 1 ? 1 : 2}
              row={Math.floor(index / size)}
              col={index % size}
            />
          ),
        )}
        {marks
          .filter((mark) => inView(mark.index))
          .map((mark) => (
            <MarkShape
              key={`${mark.kind}-${mark.index}`}
              mark={mark}
              row={Math.floor(mark.index / size)}
              col={mark.index % size}
            />
          ))}
        {preview !== null && (
          <StoneMark
            ghost
            stone={humanStone}
            row={Math.floor(preview / size)}
            col={preview % size}
          />
        )}
        {first !== undefined && last !== undefined && (
          <line
            x1={(first % size) + 0.5}
            y1={Math.floor(first / size) + 0.5}
            x2={(last % size) + 0.5}
            y2={Math.floor(last / size) + 0.5}
            style={{ stroke: 'var(--success)', strokeWidth: 0.14, strokeLinecap: 'round' }}
          />
        )}
        {winLine.map((index) => (
          <circle
            key={index}
            cx={(index % size) + 0.5}
            cy={Math.floor(index / size) + 0.5}
            r={0.48}
            style={{ fill: 'none', stroke: 'var(--success)', strokeWidth: 0.1 }}
          />
        ))}
        {lastMove !== null && (
          <rect
            x={(lastMove % size) + 0.08}
            y={Math.floor(lastMove / size) + 0.08}
            width={0.84}
            height={0.84}
            rx={0.12}
            style={{ fill: 'none', stroke: 'var(--accent)', strokeWidth: 0.08 }}
          />
        )}
        {preview !== null && (
          <rect
            x={(preview % size) + 0.08}
            y={Math.floor(preview / size) + 0.08}
            width={0.84}
            height={0.84}
            rx={0.12}
            style={{
              fill: 'none',
              stroke: 'var(--accent)',
              strokeWidth: 0.08,
              strokeDasharray: '0.16 0.14',
            }}
          />
        )}
      </svg>

      <div
        role="grid"
        aria-label={t('Caro board, {size} by {size}', { size })}
        aria-rowcount={rowCount}
        aria-colcount={colCount}
        className="absolute grid"
        style={{
          inset: `${(MARGIN / totalH) * 100}% 0 0 ${(MARGIN / totalW) * 100}%`,
          gridTemplateColumns: `repeat(${colCount}, 1fr)`,
          gridTemplateRows: `repeat(${rowCount}, 1fr)`,
        }}
      >
        {Array.from({ length: rowCount }, (_, r) => (
          <div key={r} role="row" className="contents">
            {Array.from({ length: colCount }, (_, c) => {
              const index = (bounds.top + r) * size + bounds.left + c;
              const extra: string[] = [];
              if (index === lastMove) extra.push(t('last move'));
              if (onWinLine.has(index)) extra.push(t('winning line'));
              if (index === preview) extra.push(t('selected'));
              const mark = markAt.get(index);
              if (mark) extra.push(markLabel(mark));
              if (cells[index] === OBSTACLE) {
                return (
                  <div
                    key={c}
                    role="gridcell"
                    aria-label={describeCell(size, index, OBSTACLE, humanStone, [])}
                  />
                );
              }
              return (
                <div key={c} role="gridcell" className="relative">
                  <button
                    type="button"
                    ref={(el) => {
                      buttons.current[index] = el;
                    }}
                    tabIndex={index === focusIndex ? 0 : -1}
                    aria-label={describeCell(size, index, cells[index] ?? 0, humanStone, extra)}
                    aria-disabled={locked || cells[index] !== 0 || undefined}
                    onFocus={() => setFocusIndex(index)}
                    onKeyDown={(e) => onKeyDown(e, index)}
                    onClick={() => {
                      if (!locked && cells[index] === 0) onSelect(index);
                    }}
                    className={cn(
                      'absolute inset-0 rounded-sm bg-transparent',
                      'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent',
                    )}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
