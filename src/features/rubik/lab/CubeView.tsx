import { useState } from 'react';
import { Button } from '@/components/Button';
import { SegmentedControl } from '@/components/SegmentedControl';
import { t } from '@/i18n/core';
import { cn } from '@/utils/cn';
import { faceColors, NET_FACES, type Cube, type Face } from '../domain/cube';
import { Cube3D } from './Cube3D';
import { COLOR_LETTER, LAB_COLORS, LETTER_INK } from './palette';

const STROKE = 'var(--border-strong, #64748b)';

export type CubeViewMode = 'net' | 'iso' | 'iso-back';

interface CubeViewProps {
  cube: Cube;
  view: CubeViewMode;
  /** Spoken description of the picture. */
  label: string;
  /** Put a colour letter (W, Y, G, B, R, O) on each sticker. Default true. */
  letters?: boolean;
  className?: string;
}

// ---- Flat net -----------------------------------------------------------------------------

const S = 10; // sticker size
const GAP = 2; // gap between faces

function NetFace({
  colors,
  x,
  y,
  letters,
}: {
  colors: readonly Face[];
  x: number;
  y: number;
  letters: boolean;
}) {
  return (
    <g>
      {colors.map((color, i) => {
        const sx = x + (i % 3) * S;
        const sy = y + Math.floor(i / 3) * S;
        return (
          <g key={i}>
            <rect
              x={sx}
              y={sy}
              width={S}
              height={S}
              rx={1.2}
              fill={LAB_COLORS[color]}
              stroke={STROKE}
              strokeWidth={0.5}
            />
            {letters && (
              <text
                x={sx + S / 2}
                y={sy + S / 2}
                fontSize={5.4}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="central"
                fill={LETTER_INK[color]}
              >
                {COLOR_LETTER[color]}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

const NET_POS: Record<Face, [number, number]> = {
  U: [3 * S + GAP, 0],
  L: [0, 3 * S + GAP],
  F: [3 * S + GAP, 3 * S + GAP],
  R: [6 * S + 2 * GAP, 3 * S + GAP],
  B: [9 * S + 3 * GAP, 3 * S + GAP],
  D: [3 * S + GAP, 6 * S + 2 * GAP],
};

function Net({ cube, letters }: { cube: Cube; letters: boolean }) {
  return (
    <svg
      viewBox={`-1 -1 ${12 * S + 3 * GAP + 2} ${9 * S + 2 * GAP + 2}`}
      aria-hidden="true"
      className="mx-auto block w-full max-w-80"
    >
      {NET_FACES.map((f) => (
        <NetFace
          key={f}
          colors={faceColors(cube, f)}
          x={NET_POS[f][0]}
          y={NET_POS[f][1]}
          letters={letters}
        />
      ))}
    </svg>
  );
}

// ---- Three-face corner view -----------------------------------------------------------------

type V3 = readonly [number, number, number];

const cross = (a: V3, b: V3): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a: V3): V3 => {
  const len = Math.hypot(a[0], a[1], a[2]);
  return [a[0] / len, a[1] / len, a[2] / len];
};

/** Camera sits at the corner (±1, ±1, ±1) and looks at the middle of the cube. */
function camera(back: boolean) {
  const d: V3 = back ? [-1, -1, -1] : [1, 1, 1];
  const right = norm(cross([0, 1, 0], d));
  const up = norm(cross(d, right));
  return { d, right, up };
}

const HALF = 0.46; // a little under half a cubie so a thin gap shows between stickers

/** The three faces seen from a corner, drawn straight from the sticker list. */
function Iso({ cube, back, letters }: { cube: Cube; back: boolean; letters: boolean }) {
  const { d, right, up } = camera(back);
  const project = (p: V3): [number, number] => [dot(p, right), -dot(p, up)];
  const shapes = cube
    .filter((s) => dot(s.normal, d) > 0)
    .map((s, i) => {
      const n = s.normal;
      const centre: V3 = [s.pos[0] + n[0] * 0.5, s.pos[1] + n[1] * 0.5, s.pos[2] + n[2] * 0.5];
      // The two axes lying in the sticker's plane.
      const axes: V3[] = ([0, 1, 2] as const)
        .filter((a) => n[a] === 0)
        .map((a) => [a === 0 ? 1 : 0, a === 1 ? 1 : 0, a === 2 ? 1 : 0] as V3);
      const [a, b] = axes as [V3, V3];
      const corner = (sa: number, sb: number): [number, number] =>
        project([
          centre[0] + HALF * (sa * a[0] + sb * b[0]),
          centre[1] + HALF * (sa * a[1] + sb * b[1]),
          centre[2] + HALF * (sa * a[2] + sb * b[2]),
        ]);
      const points = [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)];
      return { i, color: s.color, points, mid: project(centre) };
    });

  return (
    <svg viewBox="-2.4 -2.6 4.8 5.2" aria-hidden="true" className="mx-auto block w-full max-w-64">
      {shapes.map(({ i, color, points, mid }) => (
        <g key={i}>
          <polygon
            points={points.map((p) => `${p[0].toFixed(3)},${p[1].toFixed(3)}`).join(' ')}
            fill={LAB_COLORS[color]}
            stroke={STROKE}
            strokeWidth={0.03}
            strokeLinejoin="round"
          />
          {letters && (
            <text
              x={mid[0]}
              y={mid[1]}
              fontSize={0.4}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="central"
              fill={LETTER_INK[color]}
            >
              {COLOR_LETTER[color]}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

/** A picture of a cube state: flat net, or three faces seen from a corner (front or back). */
export function CubeView({ cube, view, label, letters = true, className }: CubeViewProps) {
  return (
    <div role="img" aria-label={label} className={cn(className)}>
      {view === 'net' ? (
        <Net cube={cube} letters={letters} />
      ) : (
        <Iso cube={cube} back={view === 'iso-back'} letters={letters} />
      )}
    </div>
  );
}

interface CubeFigureProps {
  cube: Cube;
  label: string;
  /** Starting view. Default the rotatable 3D cube ('iso' also means that, for older callers). */
  initialView?: 'net' | 'iso' | '3d';
  letters?: boolean;
  /** The move that produced `cube` from the previous cube, so the 3D cube can animate it. */
  move?: { name: string; key: number } | undefined;
  className?: string;
}

/** CubeView plus the controls to switch between the flat net and the 3D corner view. */
export function CubeFigure({
  cube,
  label,
  initialView = '3d',
  letters = true,
  move,
  className,
}: CubeFigureProps) {
  const [mode, setMode] = useState<'net' | 'iso' | '3d'>(
    initialView === 'iso' ? '3d' : initialView,
  );
  const [back, setBack] = useState(false);
  const view: CubeViewMode = mode === 'net' ? 'net' : back ? 'iso-back' : 'iso';
  return (
    <div className={className}>
      {mode === '3d' ? (
        <Cube3D cube={cube} label={label} letters={letters} move={move} />
      ) : (
        <CubeView cube={cube} view={view} label={label} letters={letters} />
      )}
      <div className="mt-2 flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <SegmentedControl
            label={t('Cube picture')}
            value={mode}
            onChange={setMode}
            options={[
              { value: '3d', label: t('3D view') },
              { value: 'iso', label: t('Corner view') },
              { value: 'net', label: t('Flat view') },
            ]}
          />
        </div>
        {mode === 'iso' && (
          <Button variant="secondary" size="sm" onClick={() => setBack((b) => !b)}>
            {back ? t('Show front') : t('Turn around')}
          </Button>
        )}
      </div>
      {mode === 'iso' && (
        <p className="mt-1 px-1 type-footnote text-muted">
          {back
            ? t('You see the bottom, back and left faces.')
            : t('You see the top, front and right faces.')}
        </p>
      )}
    </div>
  );
}
