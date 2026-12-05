import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { applyMove, parseAlgorithm, solvedCube, turnOf, type Move } from '../domain/cube';
import { Cube3D, layerRotation, stickerTransform } from './Cube3D';

function one(token: string): Move {
  const moves = parseAlgorithm(token);
  if (!moves?.[0]) throw new Error(`bad move ${token}`);
  return moves[0];
}

describe('turnOf', () => {
  it('describes the axis, the layers and the direction of a move', () => {
    expect(turnOf(one('R'))).toEqual({ axis: 0, layers: [1], quarterTurns: -1 });
    expect(turnOf(one("R'"))).toEqual({ axis: 0, layers: [1], quarterTurns: 1 });
    expect(turnOf(one('U2'))?.quarterTurns).toBe(-2);
    expect(turnOf(one('M'))?.layers).toEqual([0]);
    expect(turnOf(one('r'))?.layers).toEqual([0, 1]);
    expect(turnOf(one('y'))?.layers).toEqual([-1, 0, 1]);
    expect(turnOf({ name: 'Q', amount: 1 })).toBeNull();
  });

  it('names exactly the stickers that a move changes (plus its centre)', () => {
    const cube = solvedCube();
    for (const token of ['R', "L'", 'U', 'D2', 'F', "B'", 'M', 'E', 'S']) {
      const move = one(token);
      const turn = turnOf(move);
      if (!turn) throw new Error(token);
      const after = applyMove(cube, move);
      cube.forEach((sticker, i) => {
        const inLayer = turn.layers.includes(sticker.pos[turn.axis]);
        const changed =
          JSON.stringify(after[i]?.pos) !== JSON.stringify(sticker.pos) ||
          JSON.stringify(after[i]?.normal) !== JSON.stringify(sticker.normal);
        if (changed) expect(inLayer, `${token} moved a sticker outside its layers`).toBe(true);
      });
    }
  });
});

describe('3D placement', () => {
  it('puts each sticker on its face, facing outwards', () => {
    const s = 56;
    const cube = solvedCube();
    const find = (pos: number[], normal: number[]) =>
      cube.find((st) => st.pos.join() === pos.join() && st.normal.join() === normal.join());
    const front = find([0, 0, 1], [0, 0, 1]);
    const up = find([0, 1, 0], [0, 1, 0]);
    const right = find([1, 0, 0], [1, 0, 0]);
    expect(stickerTransform(front!, s)).toBe('translate3d(0px, 0px, 84px)');
    expect(stickerTransform(up!, s)).toBe('translate3d(0px, -84px, 0px) rotateX(90deg)');
    expect(stickerTransform(right!, s)).toBe('translate3d(84px, 0px, 0px) rotateY(90deg)');
  });

  it('turns a layer the same way the simulator does (a clockwise R lifts the front up)', () => {
    // Model: a clockwise R is -90° about +x, i.e. CSS rotateX(+90deg).
    expect(layerRotation(0, -1)).toBe('rotateX(90deg)');
    expect(layerRotation(1, -1)).toBe('rotateY(-90deg)');
    expect(layerRotation(2, -1)).toBe('rotateZ(90deg)');
  });
});

describe('Cube3D', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  const scene = () => screen.getByTestId('cube-3d-scene');
  const stickerCount = () => scene().querySelectorAll('[style*="translate3d"]').length;

  it('draws all 54 stickers with an accessible description', () => {
    render(<Cube3D cube={solvedCube()} label="Your cube. Solved." />);
    expect(screen.getByRole('img', { name: 'Your cube. Solved.' })).toBeInTheDocument();
    expect(stickerCount()).toBe(54);
  });

  it('can show colour letters or hide them', () => {
    const { rerender } = render(<Cube3D cube={solvedCube()} label="x" />);
    expect(scene().textContent).toContain('W');
    rerender(<Cube3D cube={solvedCube()} label="x" letters={false} />);
    expect(scene().textContent).toBe('');
  });

  it('rotates the view by dragging, by the buttons, by arrow keys, and resets', () => {
    render(<Cube3D cube={solvedCube()} label="x" />);
    const before = scene().style.transform;
    expect(before).toContain('rotateX(-28deg)');
    const area = screen.getByTestId('cube-3d');
    fireEvent.pointerDown(area, { clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(area, { clientX: 150, clientY: 100, pointerId: 1 });
    fireEvent.pointerUp(area, { pointerId: 1 });
    expect(scene().style.transform).toContain('rotateY(-8deg)'); // -38 + 50*0.6

    fireEvent.click(screen.getByRole('button', { name: 'Look up' }));
    expect(scene().style.transform).toContain('rotateX(2deg)'); // -28 + 30
    fireEvent.keyDown(area, { key: 'ArrowDown' });
    expect(scene().style.transform).toContain('rotateX(-13deg)'); // 2 - 15

    fireEvent.click(screen.getByRole('button', { name: 'Reset view' }));
    expect(scene().style.transform).toBe(before);
  });

  it('never tilts past the poles', () => {
    render(<Cube3D cube={solvedCube()} label="x" />);
    for (let i = 0; i < 10; i++) fireEvent.click(screen.getByRole('button', { name: 'Look up' }));
    expect(scene().style.transform).toContain('rotateX(85deg)');
  });

  it('animates a move: the turning layer is separate, then it settles on the new cube', () => {
    const start = solvedCube();
    const { rerender } = render(<Cube3D cube={start} label="x" move={{ name: 'R', key: 1 }} />);
    expect(screen.queryByTestId('cube-3d-layer')).toBeNull();

    rerender(<Cube3D cube={applyMove(start, one('R'))} label="x" move={{ name: 'R', key: 2 }} />);
    const layer = screen.getByTestId('cube-3d-layer');
    expect(layer.children).toHaveLength(21); // the right layer: 9 cubies carry 21 stickers
    expect(stickerCount()).toBe(54);

    act(() => {
      vi.advanceTimersByTime(20); // the frame that starts the transition
    });
    expect(screen.getByTestId('cube-3d-layer').style.transform).toBe('rotateX(90deg)');
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.queryByTestId('cube-3d-layer')).toBeNull();
    expect(stickerCount()).toBe(54);
  });

  it('turns every layer for a whole-cube rotation', () => {
    const start = solvedCube();
    const { rerender } = render(<Cube3D cube={start} label="x" move={{ name: 'y', key: 1 }} />);
    rerender(<Cube3D cube={applyMove(start, one('y'))} label="x" move={{ name: 'y', key: 2 }} />);
    expect(screen.getByTestId('cube-3d-layer').children).toHaveLength(54);
  });

  it('shows a reset or a jump at once, without animating', () => {
    const start = solvedCube();
    const turned = applyMove(start, one('U'));
    const { rerender } = render(<Cube3D cube={turned} label="x" move={{ name: 'U', key: 1 }} />);
    rerender(<Cube3D cube={start} label="x" move={{ name: '', key: 2 }} />);
    expect(screen.queryByTestId('cube-3d-layer')).toBeNull();
    rerender(<Cube3D cube={turned} label="x" />);
    expect(screen.queryByTestId('cube-3d-layer')).toBeNull();
  });

  it('does not animate when the device asks for reduced motion', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query.includes('reduce'),
      media: query,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    }));
    const start = solvedCube();
    const { rerender } = render(<Cube3D cube={start} label="x" move={{ name: 'R', key: 1 }} />);
    rerender(<Cube3D cube={applyMove(start, one('R'))} label="x" move={{ name: 'R', key: 2 }} />);
    expect(screen.queryByTestId('cube-3d-layer')).toBeNull();
    expect(stickerCount()).toBe(54);
  });
});
