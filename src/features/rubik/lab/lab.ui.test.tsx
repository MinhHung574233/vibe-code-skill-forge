import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { setLanguagePreference } from '@/i18n/core';
import { missingTranslations } from '@/i18n/testing';
import { applyAlgorithm, isSolved, solvedCube } from '../domain/cube';
import { AlgorithmPlayer } from './AlgorithmPlayer';
import { CubeLab } from './CubeLab';
import { describeCube, solidFaces, stagesDone } from './cubeState';
import { checkGoal, GOALS } from './goals';
import { MoveText } from './MoveText';
import { FACE_LEGEND } from './notation';

afterEach(() => setLanguagePreference('en'));

describe('MoveText', () => {
  it('shows each symbol as a chip and explains it when tapped', async () => {
    render(<MoveText moves="R U R' U2" label="Test moves" />);
    const group = screen.getByRole('group', { name: 'Test moves' });
    // The text of the group is the algorithm itself.
    expect(group.textContent).toBe("R U R' U2");
    await userEvent.click(within(group).getAllByRole('button')[0] as HTMLElement);
    expect(screen.getByText(/R: turn the right face a quarter turn clockwise/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^R:/, expanded: true })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByText(/R: turn the right face/)).not.toBeInTheDocument();
  });

  it('explains the tick and the 2 in plain words', async () => {
    render(<MoveText moves="R' U2" />);
    await userEvent.click(screen.getByRole('button', { name: /^R'/ }));
    expect(screen.getByText(/counter-clockwise/, { selector: 'p' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /^U2/ }));
    expect(screen.getByText(/half turn \(two quarter turns\)/)).toBeInTheDocument();
  });

  it('offers "What do these letters mean?" when asked', async () => {
    render(<MoveText moves="R U" help />);
    await userEvent.click(screen.getByRole('button', { name: 'What do these letters mean?' }));
    expect(screen.getByText('How to read the letters')).toBeInTheDocument();
    expect(screen.getByText(/Read from left to right/)).toBeInTheDocument();
  });

  it('keeps text that is not a move readable but not tappable', () => {
    render(<MoveText moves="R ? U" />);
    expect(screen.getAllByRole('button')).toHaveLength(2);
    expect(screen.getByText('?')).toBeInTheDocument();
  });

  it('speaks in Vietnamese', async () => {
    setLanguagePreference('vi');
    render(<MoveText moves="R" help />);
    await userEvent.click(screen.getByRole('button', { name: /^R:/ }));
    expect(
      screen.getByText(/xoay mặt phải một phần tư vòng theo chiều kim đồng hồ/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Các chữ cái này nghĩa là gì?' }),
    ).toBeInTheDocument();
  });
});

describe('AlgorithmPlayer', () => {
  it('steps through the algorithm and highlights the current move', async () => {
    render(<AlgorithmPlayer setup="" algorithm="R U R' U'" title="The trigger" />);
    expect(screen.getByText('Step 0 of 4')).toBeInTheDocument();
    const next = screen.getByRole('button', { name: 'Next' });
    await userEvent.click(next);
    expect(screen.getByText('Step 1 of 4')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Move 1 of 4: R');
    expect(screen.getByRole('button', { name: 'Go to move 1: R' })).toHaveAttribute(
      'aria-current',
      'step',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Previous' }));
    expect(screen.getByText('Step 0 of 4')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: "Go to move 4: U'" }));
    expect(screen.getByText('Step 4 of 4')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByText('Step 0 of 4')).toBeInTheDocument();
  });

  it('says so when the algorithm cannot be read', () => {
    render(<AlgorithmPlayer algorithm="R Q" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('switches between the 3D view and the flat view', async () => {
    render(<AlgorithmPlayer algorithm="R" />);
    await userEvent.click(screen.getByRole('radio', { name: 'Flat view' }));
    expect(screen.getByRole('radio', { name: 'Flat view' })).toBeChecked();
    expect(screen.queryByRole('button', { name: 'Turn around' })).not.toBeInTheDocument();
  });
});

describe('CubeLab', () => {
  it('turns the cube with accessible buttons and tells you when it is solved', async () => {
    render(<CubeLab />);
    expect(screen.getAllByText('Solved!').length).toBeGreaterThan(0);
    await userEvent.click(
      screen.getByRole('button', { name: 'Turn the right face clockwise (R)' }),
    );
    expect(screen.getByText('Not solved yet')).toBeInTheDocument();
    expect(screen.getByText('1 move so far')).toBeInTheDocument();
    await userEvent.click(
      screen.getByRole('button', { name: "Turn the right face counter-clockwise, R'" }),
    );
    expect(screen.getByText('Solved!')).toBeInTheDocument();
    await userEvent.click(
      screen.getByRole('button', { name: 'Turn the top face half a turn, U2' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(screen.getByText('Solved!')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /^Turn the / })).toHaveLength(18);
  });

  it('describes the cube in words and reaches a goal', async () => {
    render(<CubeLab setup="F2 R2 B2 L2" goal="cross-on-bottom" compact />);
    expect(screen.getByText(/Goal: a white cross on the bottom/)).toBeInTheDocument();
    for (const move of ['F2', 'R2', 'B2', 'L2']) {
      const face = { F: 'front', R: 'right', B: 'back', L: 'left' }[move[0] as 'F'];
      await userEvent.click(
        screen.getByRole('button', { name: `Turn the ${face} face half a turn, ${move}` }),
      );
    }
    expect(screen.getByText(/Goal reached/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Start over' }));
    expect(screen.getByText(/Goal: a white cross/)).toBeInTheDocument();
  });

  it('scrambles, starts over to the scramble, and sets up a case from text', async () => {
    render(<CubeLab />);
    await userEvent.click(screen.getByRole('button', { name: 'Scramble' }));
    expect(screen.getByText('Not solved yet')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Set up a case' }));
    const input = screen.getByLabelText('Type the moves to start from');
    await userEvent.type(input, 'R Q');
    await userEvent.click(screen.getByRole('button', { name: 'Set up' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/could not read/);
    await userEvent.clear(input);
    await userEvent.type(input, "R U R' U'");
    await userEvent.click(screen.getByRole('button', { name: 'Set up' }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByText('Not solved yet')).toBeInTheDocument();
  });

  it('shows the lab in Vietnamese', () => {
    setLanguagePreference('vi');
    render(<CubeLab />);
    expect(
      screen.getByRole('button', { name: 'Xoay mặt phải theo chiều kim đồng hồ (R)' }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Đã giải xong!').length).toBeGreaterThan(0);
  });
});

describe('cube state text and goals', () => {
  it('summarises what looks solved', () => {
    expect(describeCube(solvedCube())).toBe('The cube is solved. Every face is one solid colour.');
    const turned = applyAlgorithm(solvedCube(), 'R');
    expect(
      solidFaces(turned)
        .map((s) => s.face)
        .sort(),
    ).toEqual(['L', 'R']);
    expect(describeCube(turned)).toMatch(/left face \(red\)/);
    expect(describeCube(applyAlgorithm(solvedCube(), 'F R U R U2'))).toMatch(
      /No face is one solid colour yet|Faces that are one solid colour/,
    );
  });

  it('names the stages the cube has reached', () => {
    expect(stagesDone(solvedCube())).toContain('solved');
    const cross = applyAlgorithm(solvedCube(), 'U');
    expect(stagesDone(cross)).toContain('f2l-solved');
    expect(stagesDone(applyAlgorithm(solvedCube(), 'R U'))).toEqual([]);
  });

  it('has a Vietnamese entry for every goal and legend label', () => {
    expect(
      missingTranslations([
        ...Object.values(GOALS).map((g) => g.label),
        ...FACE_LEGEND.map((l) => l.word),
      ]),
    ).toEqual([]);
  });

  it('knows the goal predicates', () => {
    const daisy = applyAlgorithm(solvedCube(), 'F2 R2 B2 L2');
    expect(checkGoal('daisy', daisy)).toBe(true);
    expect(checkGoal('cross-on-bottom', solvedCube())).toBe(true);
    expect(checkGoal('first-layer-solved', applyAlgorithm(solvedCube(), 'R'))).toBe(false);
    expect(checkGoal('first-layer-solved', applyAlgorithm(solvedCube(), 'U'))).toBe(true);
    expect(checkGoal('f2l-solved', applyAlgorithm(solvedCube(), 'U'))).toBe(true);
    expect(checkGoal('f2l-solved', applyAlgorithm(solvedCube(), 'R2'))).toBe(false);
    expect(checkGoal('top-cross', solvedCube())).toBe(true);
    expect(checkGoal('top-face-solved', applyAlgorithm(solvedCube(), 'U'))).toBe(true);
    expect(checkGoal('top-edges-placed', applyAlgorithm(solvedCube(), 'U'))).toBe(false);
    expect(checkGoal('top-corners-placed', applyAlgorithm(solvedCube(), 'U'))).toBe(false);
    expect(checkGoal('solved', applyAlgorithm(solvedCube(), 'U'))).toBe(false);
    expect(checkGoal('solved', solvedCube())).toBe(true);
    expect(checkGoal('nope', solvedCube())).toBe(false);
    expect(isSolved(applyAlgorithm(solvedCube(), 'x'))).toBe(true);
    // Holding the cube another way does not change whether a goal is reached.
    expect(checkGoal('cross-on-bottom', applyAlgorithm(solvedCube(), 'x y'))).toBe(true);
  });
});
