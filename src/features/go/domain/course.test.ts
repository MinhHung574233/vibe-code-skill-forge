import { describe, expect, it } from 'vitest';
import { missingTranslations } from '@/i18n/testing';
import { BLACK, EMPTY, WHITE } from './board';
import {
  ALL_EXERCISES,
  LESSONS,
  courseStrings,
  doneInLesson,
  lessonById,
  lessonOf,
  nextExercise,
} from './course';
import {
  REASONS,
  computeSolutions,
  evaluateAnswer,
  exerciseBoard,
  exerciseGame,
  exerciseSize,
  expectedChoice,
  illegalPoints,
  pointOfPt,
  stonesAlive,
  stonesInAtari,
  type Exercise,
} from './exercise';
import { gameStatus, passTurn, playStone } from './game';
import { areaScore } from './scoring';

const sorted = (xs: readonly number[]): number[] => [...xs].sort((a, b) => a - b);
const solutionPoints = (ex: Exercise): number[] =>
  'solutions' in ex ? sorted(ex.solutions.map((s) => pointOfPt(exerciseSize(ex), s))) : [];
const get = (id: string): Exercise => {
  const ex = ALL_EXERCISES.find((e) => e.id === id);
  if (!ex) throw new Error(`no exercise ${id}`);
  return ex;
};
const at = (ex: Exercise, x: number, y: number): number => pointOfPt(exerciseSize(ex), [x, y]);

describe('the course is well formed', () => {
  it('has eight lessons with unique ids and at least two steps each', () => {
    expect(LESSONS.map((l) => l.id)).toEqual([
      'liberties',
      'atari',
      'capture',
      'suicide',
      'ko',
      'eyes',
      'counting',
      'ending',
    ]);
    const ids = ALL_EXERCISES.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const lesson of LESSONS) expect(lesson.exercises.length).toBeGreaterThanOrEqual(2);
  });

  it.each(ALL_EXERCISES.map((e) => [e.id, e] as const))(
    '%s is a small square board with legal setup moves',
    (_id, ex) => {
      const size = exerciseSize(ex);
      expect(size).toBeGreaterThanOrEqual(5);
      expect(size).toBeLessThanOrEqual(9);
      for (const row of ex.rows) expect(row).toMatch(new RegExp(`^[.XO]{${size}}$`));
      const board = exerciseBoard(ex);
      // no stone is already captured: every group starts with a liberty
      for (let p = 0; p < board.cells.length; p++) {
        if (board.cells[p] !== EMPTY) expect(board.libertyCount(p)).toBeGreaterThan(0);
      }
      expect(() => exerciseGame(ex)).not.toThrow();
      if (ex.target) {
        expect(exerciseGame(ex).board.get(pointOfPt(size, ex.target))).not.toBe(EMPTY);
      }
    },
  );
});

describe('every listed answer is exactly what the rules engine computes', () => {
  it.each(ALL_EXERCISES.map((e) => [e.id, e] as const))('%s', (_id, ex) => {
    if (ex.kind === 'choose') {
      expect(expectedChoice(ex)).toBe(ex.answer);
      expect(ex.options).toContain(ex.answer);
      expect(new Set(ex.options).size).toBe(ex.options.length);
      return;
    }
    if (ex.kind === 'pass') return;
    expect(computeSolutions(ex)).toEqual(solutionPoints(ex));
    expect(solutionPoints(ex).length).toBeGreaterThan(0);
  });

  it('every correct answer is judged correct and every other answer wrong', () => {
    for (const ex of ALL_EXERCISES) {
      const size = exerciseSize(ex);
      if (ex.kind === 'choose') {
        for (const option of ex.options) {
          expect(evaluateAnswer(ex, { kind: 'choice', value: option }).correct).toBe(
            option === ex.answer,
          );
        }
      } else if (ex.kind === 'pass') {
        expect(evaluateAnswer(ex, { kind: 'pass' }).correct).toBe(true);
        expect(evaluateAnswer(ex, { kind: 'point', point: 0 }).correct).toBe(false);
      } else {
        const good = new Set(solutionPoints(ex));
        const { cells } = exerciseGame(ex).board;
        const taps =
          ex.kind === 'tap-atari' || ex.kind === 'tap-alive'
            ? [...Array(size * size).keys()].filter((p) => cells[p] !== EMPTY)
            : [...Array(size * size).keys()].filter((p) => cells[p] === EMPTY);
        for (const point of taps) {
          const verdict = evaluateAnswer(ex, { kind: 'point', point });
          expect(verdict.correct, `${ex.id} ${point}`).toBe(good.has(point));
          // a wrong answer always says why; a right one never does
          expect(verdict.reason === null, `${ex.id} ${point}`).toBe(verdict.correct);
        }
      }
    }
  });
});

describe('what each lesson claims is true', () => {
  it('liberties: centre 4, edge 3, corner 2, a two-stone group 6', () => {
    for (const [id, n] of [
      ['liberties-centre', 4],
      ['liberties-edge', 3],
      ['liberties-corner', 2],
      ['liberties-group', 6],
    ] as const) {
      const ex = get(id);
      if (ex.kind !== 'choose' || !ex.target) throw new Error('shape');
      expect(exerciseBoard(ex).libertyCount(pointOfPt(exerciseSize(ex), ex.target))).toBe(n);
    }
  });

  it('a wrong liberty count rings the real liberties and says how many', () => {
    const ex = get('liberties-group');
    const wrong = evaluateAnswer(ex, { kind: 'choice', value: 4 });
    expect(wrong.correct).toBe(false);
    expect(wrong.rings).toHaveLength(6);
    expect(wrong.reason?.params).toEqual({ n: 6 });
  });

  it('atari: the tapped group is in atari, and a lone stone with two liberties is not', () => {
    const ex = get('atari-find-group');
    const board = exerciseBoard(ex);
    expect(board.libertyCount(at(ex, 1, 1))).toBe(1);
    expect(board.libertyCount(at(ex, 2, 1))).toBe(1);
    expect(board.libertyCount(at(ex, 4, 4))).toBe(2);
    const wrong = evaluateAnswer(ex, { kind: 'point', point: at(ex, 4, 4) });
    expect(wrong.reason).toEqual({ text: REASONS.notAtari, params: { n: 2 } });
    const wrongColour = evaluateAnswer(ex, { kind: 'point', point: at(ex, 1, 0) });
    expect(wrongColour.correct).toBe(false);
    expect(wrongColour.reason?.text).toBe(REASONS.wrongColour);
  });

  it('atari: putting the stone in atari leaves exactly one liberty, and it is not yet captured', () => {
    const ex = get('atari-make');
    const state = exerciseGame(ex);
    for (const [x, y] of [
      [3, 0],
      [2, 1],
    ] as const) {
      const r = playStone(state, at(ex, x, y));
      if (!r.ok) throw new Error('illegal');
      expect(r.state.board.libertyCount(at(ex, 2, 0))).toBe(1);
      expect(r.state.board.get(at(ex, 2, 0))).toBe(BLACK);
    }
    const tooLittle = evaluateAnswer(ex, { kind: 'point', point: at(ex, 1, 1) });
    expect(tooLittle.reason?.params).toEqual({ n: 2 });
  });

  it('capturing: the capture removes exactly the stones the lesson says', () => {
    const one = get('capture-one');
    const r1 = playStone(exerciseGame(one), at(one, 1, 2));
    if (!r1.ok) throw new Error('illegal');
    expect(r1.state.captures.black).toBe(1);
    expect(r1.state.board.get(at(one, 0, 2))).toBe(EMPTY);

    const two = get('capture-two');
    const r2 = playStone(exerciseGame(two), at(two, 3, 1));
    if (!r2.ok) throw new Error('illegal');
    expect(r2.state.captures.black).toBe(2);
    expect(r2.state.board.get(at(two, 1, 1))).toBe(EMPTY);
    expect(r2.state.board.get(at(two, 2, 1))).toBe(EMPTY);

    const save = get('capture-save');
    const r3 = playStone(exerciseGame(save), at(save, 2, 1));
    if (!r3.ok) throw new Error('illegal');
    expect(r3.state.board.libertyCount(at(save, 1, 1))).toBe(3);
    expect(r3.state.captures.white).toBe(0);
    // staying put: any other move leaves the stone in atari and Black can take it
    const idle = evaluateAnswer(save, { kind: 'point', point: at(save, 4, 4) });
    expect(idle.correct).toBe(false);
    expect(idle.reason?.params).toEqual({ n: 1 });
  });

  it('a capture that takes the wrong stone is not the marked one', () => {
    const ex = get('capture-one');
    const board = exerciseBoard(ex);
    expect(board.libertyCount(at(ex, 0, 2))).toBe(1);
    expect(evaluateAnswer(ex, { kind: 'point', point: at(ex, 3, 3) }).reason?.text).toBe(
      REASONS.captureMissed,
    );
  });

  it('suicide: the surrounded point is forbidden because it has no liberty and captures nothing', () => {
    const ex = get('suicide-find');
    const state = exerciseGame(ex);
    expect(illegalPoints(state)).toEqual([{ point: at(ex, 2, 2), why: 'suicide' }]);
    // the four white stones all keep liberties, so nothing would be captured
    const board = state.board;
    for (const [x, y] of [
      [2, 1],
      [1, 2],
      [3, 2],
      [2, 3],
    ] as const) {
      expect(board.libertyCount(at(ex, x, y))).toBeGreaterThan(1);
    }
    const right = evaluateAnswer(ex, { kind: 'point', point: at(ex, 2, 2) });
    expect(right.correct).toBe(true);
    expect(right.detail?.text).toBe(REASONS.suicide);
    expect(right.rings).toEqual([at(ex, 2, 2)]);
    const wrong = evaluateAnswer(ex, { kind: 'point', point: at(ex, 0, 0) });
    expect(wrong.correct).toBe(false);
    expect(wrong.reason?.text).toBe(REASONS.legalPoint);
  });

  it('suicide: the same point is legal when it captures (its only liberty is the capture)', () => {
    const ex = get('suicide-capture');
    const state = exerciseGame(ex);
    const middle = at(ex, 2, 2);
    // the stone on top has one liberty, the middle point itself
    expect(state.board.libertyCount(at(ex, 2, 1))).toBe(1);
    const r = playStone(state, middle);
    if (!r.ok) throw new Error('should be legal');
    expect(r.state.captures.black).toBe(1);
    expect(r.state.board.get(at(ex, 2, 1))).toBe(EMPTY);
    expect(r.state.board.libertyCount(middle)).toBe(1);
  });

  it('suicide: the corner is forbidden', () => {
    const ex = get('suicide-corner');
    expect(illegalPoints(exerciseGame(ex))).toEqual([{ point: 0, why: 'suicide' }]);
  });

  it('ko: right after the capture the retake is refused as a repeat of the earlier position', () => {
    const ex = get('ko-no-retake');
    const state = exerciseGame(ex);
    expect(state.moves).toHaveLength(1);
    expect(state.captures.black).toBe(1);
    expect(state.ko).toBe(at(ex, 2, 2));
    expect(illegalPoints(state)).toEqual([{ point: at(ex, 2, 2), why: 'superko' }]);
    // it would indeed capture: without the ko rule the board returns to the starting diagram
    const raw = state.board.clone();
    const play = raw.play(at(ex, 2, 2), WHITE);
    expect(play.ok).toBe(true);
    expect(raw.equals(exerciseBoard(ex))).toBe(true);
    const verdict = evaluateAnswer(ex, { kind: 'point', point: at(ex, 2, 2) });
    expect(verdict.correct).toBe(true);
    expect(verdict.detail?.text).toBe(REASONS.superko);
  });

  it('ko: after a threat and an answer the same retake is allowed and captures', () => {
    const ex = get('ko-after-threat');
    const early = exerciseGame({ ...ex, setup: ex.setup?.slice(0, 1) });
    // before the threat the retake is refused
    expect(playStone(early, at(ex, 2, 2))).toEqual({ ok: false, reason: 'superko' });
    const state = exerciseGame(ex);
    expect(state.moves).toHaveLength(3);
    const r = playStone(state, at(ex, 2, 2));
    if (!r.ok) throw new Error('should be allowed now');
    expect(r.state.captures.white).toBe(1);
    expect(r.state.board.get(at(ex, 3, 2))).toBe(EMPTY);
    expect(evaluateAnswer(ex, { kind: 'point', point: at(ex, 2, 2) }).correct).toBe(true);
  });

  it('eyes: the middle point makes two eyes the opponent cannot play in; an end point does not', () => {
    const ex = get('eyes-make-two');
    const state = exerciseGame(ex);
    const middle = playStone(state, at(ex, 2, 0));
    if (!middle.ok) throw new Error('illegal');
    const board = middle.state.board;
    expect(board.isLegal(at(ex, 1, 0), WHITE)).toBe(false);
    expect(board.isLegal(at(ex, 3, 0), WHITE)).toBe(false);
    const end = playStone(state, at(ex, 1, 0));
    if (!end.ok) throw new Error('illegal');
    // White can still play inside the remaining two-point eye
    expect(end.state.board.isLegal(at(ex, 2, 0), WHITE)).toBe(true);
    const wrong = evaluateAnswer(ex, { kind: 'point', point: at(ex, 1, 0) });
    expect(wrong.correct).toBe(false);
    expect(wrong.reason?.text).toMatch(/two-point eye/);
    // an unrelated move gets the general explanation
    expect(evaluateAnswer(ex, { kind: 'point', point: at(ex, 2, 2) }).reason?.text).toBe(
      REASONS.twoEyesMissed,
    );
  });

  it('eyes: only the top group is alive, and its eyes are shown', () => {
    const ex = get('eyes-find-alive');
    if (ex.kind !== 'tap-alive') throw new Error('shape');
    const board = exerciseBoard(ex);
    expect(stonesAlive(board, 'black')).toHaveLength(8);
    const top = evaluateAnswer(ex, { kind: 'point', point: at(ex, 2, 1) });
    expect(top.correct).toBe(true);
    expect(sorted(top.rings)).toEqual(sorted([at(ex, 1, 0), at(ex, 3, 0)]));
    const bottom = evaluateAnswer(ex, { kind: 'point', point: at(ex, 2, 5) });
    expect(bottom.correct).toBe(false);
    expect(bottom.reason?.text).toBe(REASONS.notAlive);
    // the bottom group still has a liberty-filled single eye, so White can fill the outside first
    expect(stonesInAtari(board, 'black')).toEqual([]);
  });

  it('counting: the answers equal the scoring module', () => {
    const black = get('count-black');
    expect(areaScore(exerciseBoard(black), 0.5)).toMatchObject({
      blackStones: 5,
      blackTerritory: 10,
      black: 15,
      white: 10,
      neutral: 0,
    });
    const terr = get('count-territory');
    const t = areaScore(exerciseBoard(terr), 0.5);
    expect(t.blackTerritory).toBe(4);
    expect(t.neutral).toBeGreaterThan(10);
    const win = get('count-winner');
    const w = areaScore(exerciseBoard(win), 0.5);
    expect(w).toMatchObject({ black: 12, white: 12, neutral: 1, winner: WHITE });
    expect(w.margin).toBe(-0.5);
    const detail = evaluateAnswer(win, { kind: 'choice', value: 'black' });
    expect(detail.correct).toBe(false);
    expect(detail.detail?.params).toEqual({ black: 12, white: 12, komi: 0.5, total: 12.5 });
  });

  it('counting: a wrong point count shows the stones, the territory and the total', () => {
    const wrong = evaluateAnswer(get('count-black'), { kind: 'choice', value: 10 });
    expect(wrong.reason?.params).toEqual({ stones: 5, territory: 10, total: 15 });
  });

  it('ending: Pass really ends the game after White passes too, with the real result', () => {
    const ex = get('ending-pass');
    const state = exerciseGame(ex);
    const first = passTurn(state);
    if (!first.ok) throw new Error('pass');
    expect(gameStatus(first.state)).toBe('playing');
    const second = passTurn(first.state);
    if (!second.ok) throw new Error('pass');
    expect(gameStatus(second.state)).toBe('scoring');
    const verdict = evaluateAnswer(ex, { kind: 'pass' });
    expect(verdict.correct).toBe(true);
    expect(verdict.result).toMatchObject({ winner: BLACK, margin: 4.5, text: 'B+4.5' });
    expect(evaluateAnswer(ex, { kind: 'point', point: 0 }).reason?.text).toBe(REASONS.noPassNeeded);
  });

  it('ending: passing while a capture is available is wrong', () => {
    const ex = get('ending-not-yet');
    const pass = evaluateAnswer(ex, { kind: 'pass' });
    expect(pass.correct).toBe(false);
    expect(pass.reason?.text).toBe(REASONS.passTooEarly);
    expect(exerciseBoard(ex).libertyCount(at(ex, 2, 1))).toBe(1);
  });
});

describe('course helpers and translations', () => {
  it('finds the next exercise in course order and counts progress', () => {
    const first = nextExercise(new Set());
    expect(first?.lesson.id).toBe('liberties');
    expect(first?.index).toBe(0);
    const liberties = lessonById('liberties');
    if (!liberties) throw new Error('lesson');
    const done = new Set(liberties.exercises.map((e) => e.id));
    expect(nextExercise(done)?.lesson.id).toBe('atari');
    expect(doneInLesson(liberties, done)).toBe(liberties.exercises.length);
    expect(nextExercise(new Set(ALL_EXERCISES.map((e) => e.id)))).toBeNull();
    expect(lessonOf('ko-after-threat')?.id).toBe('ko');
  });

  it('has a Vietnamese entry for every sentence of the course and of the feedback', () => {
    expect(missingTranslations([...courseStrings(), ...Object.values(REASONS)])).toEqual([]);
  });
});
