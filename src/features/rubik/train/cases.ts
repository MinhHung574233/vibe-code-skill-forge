import {
  ALGORITHMS,
  TWO_LOOK_OLL_IDS,
  TWO_LOOK_PLL_IDS,
  algorithmById,
  algorithmsInSet,
  diagramOfCube,
  type AlgorithmDef,
  type AlgorithmSet,
  type CaseDiagram,
} from '../domain/algorithms';
import { applyAlgorithm, invertAlgorithm, solvedCube } from '../domain/cube';
import { joinMoves } from './moves';

/** A turn of the top layer before the algorithm ("AUF"): none, U, U' or U2. */
export type Auf = '' | 'U' | "U'" | 'U2';
export const AUFS: readonly Auf[] = ['', 'U', "U'", 'U2'];

const AUF_INVERSE: Record<Auf, string> = { '': '', U: "U'", "U'": 'U', U2: 'U2' };

/**
 * A last-layer case on a real cube. Start from a SOLVED cube held yellow on top, green in front,
 * do `setup`, and the last layer shows this case. `solution` then solves it and the cube is solved
 * again (possibly turned around the vertical axis, which does not matter for a solved cube).
 */
export interface LastLayerCase {
  alg: AlgorithmDef;
  auf: Auf;
  /** Moves that create the case from a solved cube: the inverse algorithm, then the AUF. */
  setup: string;
  /** The AUF that undoes the setup's twist, then the algorithm. */
  solution: string;
  diagram: CaseDiagram;
}

export function makeCase(alg: AlgorithmDef, auf: Auf = ''): LastLayerCase {
  const setup = joinMoves(invertAlgorithm(alg.moves), auf);
  const solution = joinMoves(AUF_INVERSE[auf], alg.moves);
  return {
    alg,
    auf,
    setup,
    solution,
    diagram: diagramOfCube(applyAlgorithm(solvedCube(), setup)),
  };
}

function pick<T>(items: readonly T[], random: () => number): T {
  return items[Math.min(items.length - 1, Math.floor(random() * items.length))] as T;
}

/**
 * A random case from the pool. Never the same algorithm twice in a row when the pool has
 * more than one, so a drill does not repeat itself.
 */
export function randomCase(
  pool: readonly AlgorithmDef[],
  random: () => number = Math.random,
  previousId?: string,
  withAuf = true,
): LastLayerCase {
  if (pool.length === 0) throw new Error('The case pool is empty');
  const choices = pool.length > 1 ? pool.filter((a) => a.id !== previousId) : pool;
  const alg = pick(choices, random);
  return makeCase(alg, withAuf ? pick(AUFS, random) : '');
}

export type PoolChoice = 'mine' | 'two-look' | 'all';
export type SetFilter = AlgorithmSet | 'both';

/**
 * The algorithms a drill draws from: the ones the learner has marked ("mine"), the 2-look set, or
 * the whole library, optionally narrowed to OLL or PLL. With nothing marked, "mine" falls back to
 * the 2-look set (`usingFallback`), so a new learner still has something to practise.
 */
export function selectPool(
  progress: ReadonlyMap<string, 'learning' | 'learned'> | undefined,
  choice: PoolChoice,
  filter: SetFilter,
): { pool: AlgorithmDef[]; usingFallback: boolean } {
  const inSet = (a: AlgorithmDef) => filter === 'both' || a.set === filter;
  const twoLook = [...TWO_LOOK_OLL_IDS, ...TWO_LOOK_PLL_IDS]
    .map(algorithmById)
    .filter((a): a is AlgorithmDef => a !== undefined && inSet(a));
  if (choice === 'all') return { pool: ALGORITHMS.filter(inSet), usingFallback: false };
  if (choice === 'two-look') return { pool: twoLook, usingFallback: false };
  const marked = ALGORITHMS.filter((a) => inSet(a) && progress?.has(a.id));
  if (marked.length > 0) return { pool: marked, usingFallback: false };
  return { pool: twoLook, usingFallback: true };
}

// ---- Recognition quiz ----------------------------------------------------------------------

export interface RecognitionQuestion {
  case: LastLayerCase;
  /** Four distinct algorithm names (English source strings). */
  options: readonly AlgorithmDef[];
  /** Index into `options`. */
  correct: number;
}

/**
 * "Which algorithm solves this case?" The case comes from `pool`; the three wrong answers come
 * from the same set (OLL or PLL) as the right one, so every option is a plausible answer.
 */
export function makeRecognitionQuestion(
  pool: readonly AlgorithmDef[],
  random: () => number = Math.random,
  previousId?: string,
): RecognitionQuestion {
  const theCase = randomCase(pool, random, previousId);
  const sameSet = algorithmsInSet(theCase.alg.set).filter((a) => a.id !== theCase.alg.id);
  const wrong: AlgorithmDef[] = [];
  const left = [...sameSet];
  while (wrong.length < 3 && left.length > 0) {
    const [one] = left.splice(Math.min(left.length - 1, Math.floor(random() * left.length)), 1);
    if (one) wrong.push(one);
  }
  const correct = Math.min(3, Math.floor(random() * 4));
  const options = [...wrong];
  options.splice(correct, 0, theCase.alg);
  return { case: theCase, options, correct };
}

// ---- Case of the day -----------------------------------------------------------------------

/** FNV-1a: a small, stable hash so the same date gives the same case on every device. */
function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/** The same case for everyone on a given local date (`YYYY-MM-DD`). */
export function caseOfTheDay(localDate: string): LastLayerCase {
  const h = hash(localDate);
  const alg = ALGORITHMS[h % ALGORITHMS.length] as AlgorithmDef;
  return makeCase(alg, AUFS[(h >>> 8) % AUFS.length] ?? '');
}
