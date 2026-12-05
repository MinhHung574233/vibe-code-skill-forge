import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type JSX,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { Button } from '@/components/Button';
import { t } from '@/i18n/core';
import { cn } from '@/utils/cn';
import { parseAlgorithm, turnOf, type Cube, type Sticker } from '../domain/cube';
import { COLOR_LETTER, LAB_COLORS, LETTER_INK } from './palette';

/**
 * A real 3D cube: 54 stickers placed in CSS 3D space straight from the simulator (position and
 * facing), so what you see is exactly the state the rules engine holds. Drag to look around, use
 * the buttons or arrow keys instead of dragging, and turns animate (unless the device asks for
 * reduced motion). No 3D library: it is plain CSS transforms.
 *
 * Model axes: x right, y up, z towards you. CSS has y pointing down, so y is flipped once here.
 */

/** Orientation that makes an element (which faces +z) face the CSS direction of a normal. */
function facing(normal: Sticker['normal']): string {
  const [x, y, z] = normal;
  if (z === 1) return '';
  if (z === -1) return 'rotateY(180deg)';
  if (x === 1) return 'rotateY(90deg)';
  if (x === -1) return 'rotateY(-90deg)';
  if (y === 1) return 'rotateX(90deg)'; // up
  return 'rotateX(-90deg)'; // down
}

export function stickerTransform(sticker: Sticker, s: number): string {
  const [x, y, z] = sticker.pos;
  const [nx, ny, nz] = sticker.normal;
  const tx = x * s + (nx * s) / 2;
  const ty = -(y * s + (ny * s) / 2);
  const tz = z * s + (nz * s) / 2;
  return `translate3d(${tx}px, ${ty}px, ${tz}px) ${facing(sticker.normal)}`.trim();
}

/** The CSS rotation for `quarterTurns` of +90° about a model axis (y is flipped in CSS). */
export function layerRotation(axis: 0 | 1 | 2, quarterTurns: number): string {
  const deg = quarterTurns * 90;
  if (axis === 0) return `rotateX(${-deg}deg)`;
  if (axis === 1) return `rotateY(${deg}deg)`;
  return `rotateZ(${-deg}deg)`;
}

const DEFAULT_VIEW = { x: -28, y: -38 };
const TURN_MS = 280;

interface Anim {
  /** The cube as it was before the move; the layer turns on top of it. */
  from: Cube;
  axis: 0 | 1 | 2;
  layers: readonly number[];
  quarterTurns: number;
  /** false for the first frame (rotation 0), true once the turn should run. */
  running: boolean;
}

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

interface Cube3DProps {
  cube: Cube;
  /** Spoken description of the picture. */
  label: string;
  /** The move that produced `cube` from the previous one (e.g. R'); `key` changes per move. */
  move?: { name: string; key: number } | undefined;
  letters?: boolean;
  /** Width of the whole cube in px. Default 168. */
  size?: number;
  className?: string;
}

function StickerFace({
  sticker,
  s,
  letters,
}: {
  sticker: Sticker;
  s: number;
  letters: boolean;
}): JSX.Element {
  const style: CSSProperties = {
    position: 'absolute',
    left: -s / 2,
    top: -s / 2,
    width: s,
    height: s,
    transform: stickerTransform(sticker, s),
    backfaceVisibility: 'hidden',
    background: LAB_COLORS[sticker.color],
    borderRadius: s * 0.14,
    boxShadow: `inset 0 0 0 ${Math.max(2, s * 0.07)}px #0f1115`,
    color: LETTER_INK[sticker.color],
    fontSize: s * 0.34,
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };
  return <div style={style}>{letters ? COLOR_LETTER[sticker.color] : null}</div>;
}

/** Six dark planes just inside the stickers, so gaps and moving layers have a body behind them. */
function Core({ s }: { s: number }): JSX.Element {
  const d = s * 1.5 - 1;
  const base: CSSProperties = {
    position: 'absolute',
    left: -s * 1.5,
    top: -s * 1.5,
    width: s * 3,
    height: s * 3,
    background: '#0f1115',
    backfaceVisibility: 'hidden',
  };
  const planes = [
    `translateZ(${d}px)`,
    `rotateY(180deg) translateZ(${d}px)`,
    `rotateY(90deg) translateZ(${d}px)`,
    `rotateY(-90deg) translateZ(${d}px)`,
    `rotateX(90deg) translateZ(${d}px)`,
    `rotateX(-90deg) translateZ(${d}px)`,
  ];
  return (
    <>
      {planes.map((transform) => (
        <div key={transform} style={{ ...base, transform }} />
      ))}
    </>
  );
}

const GROUP: CSSProperties = {
  position: 'absolute',
  left: '50%',
  top: '50%',
  width: 0,
  height: 0,
  transformStyle: 'preserve-3d',
};

export function Cube3D({
  cube,
  label,
  move,
  letters = true,
  size = 168,
  className,
}: Cube3DProps): JSX.Element {
  const s = size / 3;
  const [view, setView] = useState(DEFAULT_VIEW);
  const [anim, setAnim] = useState<Anim | null>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);

  // Start a turn animation when a new move arrives together with the new cube. A cube change
  // without a new move (reset, jump to a step) is shown at once. This adjusts state while
  // rendering (derived from the previous props), which React supports for this purpose.
  const [seen, setSeen] = useState<{ cube: Cube; key: number | undefined }>({
    cube,
    key: move?.key,
  });
  if (seen.cube !== cube || seen.key !== move?.key) {
    const newMove = move !== undefined && move.key !== seen.key;
    const parsed = newMove ? parseAlgorithm(move.name)?.[0] : undefined;
    const turn = parsed ? turnOf(parsed) : null;
    setSeen({ cube, key: move?.key });
    setAnim(turn && !prefersReducedMotion() ? { from: seen.cube, ...turn, running: false } : null);
  }

  // Run the turn: one frame at rotation 0, then the transition to the target...
  const waiting = anim !== null && !anim.running;
  useEffect(() => {
    if (!waiting) return;
    const frame = requestAnimationFrame(() => {
      setAnim((a) => (a ? { ...a, running: true } : a));
    });
    return () => cancelAnimationFrame(frame);
  }, [waiting]);

  // ...and when the transition has had time to finish, settle on the new cube. (A separate effect
  // on purpose: the first one re-runs when the turn starts and must not cancel this timer.)
  const running = anim !== null && anim.running;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setAnim(null), TURN_MS + 40);
    return () => clearTimeout(timer);
  }, [running]);

  const rotate = useCallback((dx: number, dy: number) => {
    setView((v) => ({
      x: Math.max(-85, Math.min(85, v.x + dx)),
      y: v.y + dy,
    }));
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start) return;
    rotate(-(event.clientY - start.y) * 0.6, (event.clientX - start.x) * 0.6);
    drag.current = { x: event.clientX, y: event.clientY };
  };
  const onPointerEnd = () => {
    drag.current = null;
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = 15;
    if (event.key === 'ArrowLeft') rotate(0, -step);
    else if (event.key === 'ArrowRight') rotate(0, step);
    else if (event.key === 'ArrowUp') rotate(step, 0);
    else if (event.key === 'ArrowDown') rotate(-step, 0);
    else return;
    event.preventDefault();
  };

  const shown = anim ? anim.from : cube;
  const turning = anim ? shown.filter((st) => anim.layers.includes(st.pos[anim.axis])) : [];
  const resting = anim ? shown.filter((st) => !anim.layers.includes(st.pos[anim.axis])) : shown;
  const turnStyle: CSSProperties = anim
    ? {
        ...GROUP,
        transition: anim.running ? `transform ${TURN_MS}ms ease-in-out` : 'none',
        transform: anim.running ? layerRotation(anim.axis, anim.quarterTurns) : 'none',
      }
    : GROUP;

  return (
    <div className={cn('mx-auto w-full', className)} style={{ maxWidth: size * 1.5 }}>
      <div
        role="img"
        aria-label={label}
        data-testid="cube-3d"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        className="relative mx-auto touch-none select-none rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent"
        style={{ width: size * 1.5, height: size * 1.4, perspective: size * 5 }}
      >
        <div
          data-testid="cube-3d-scene"
          style={{
            ...GROUP,
            transform: `rotateX(${view.x}deg) rotateY(${view.y}deg)`,
          }}
        >
          <div style={GROUP}>
            <Core s={s} />
            {resting.map((st, i) => (
              <StickerFace key={`r${i}`} sticker={st} s={s} letters={letters} />
            ))}
          </div>
          {anim && (
            <div style={turnStyle} data-testid="cube-3d-layer">
              {turning.map((st, i) => (
                <StickerFace key={`t${i}`} sticker={st} s={s} letters={letters} />
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="mt-1 flex items-center justify-center gap-1.5">
        <Button
          variant="secondary"
          size="sm"
          aria-label={t('Look left')}
          onClick={() => rotate(0, -30)}
        >
          ◀
        </Button>
        <Button
          variant="secondary"
          size="sm"
          aria-label={t('Look up')}
          onClick={() => rotate(30, 0)}
        >
          ▲
        </Button>
        <Button
          variant="secondary"
          size="sm"
          aria-label={t('Look down')}
          onClick={() => rotate(-30, 0)}
        >
          ▼
        </Button>
        <Button
          variant="secondary"
          size="sm"
          aria-label={t('Look right')}
          onClick={() => rotate(0, 30)}
        >
          ▶
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="shrink-0 whitespace-nowrap"
          onClick={() => setView(DEFAULT_VIEW)}
        >
          {t('Reset view')}
        </Button>
      </div>
      <p className="mt-1 text-center type-footnote text-muted">
        {t('Drag the cube to look around.')}
      </p>
    </div>
  );
}
