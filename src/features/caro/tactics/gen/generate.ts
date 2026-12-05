/**
 * OFFLINE puzzle generator for the Caro tactics trainer. It is not part of the app: nothing
 * imports it, so it is never bundled. It plays seeded engine-against-engine games (the real
 * engine, the real rules), looks at every position with `analyse` (the solver in `../solver.ts`),
 * keeps positions that make a clear puzzle, checks them against the Hard engine, and writes
 * `../puzzles.ts`. The same seeds always give the same file.
 *
 * Run it (Node 22, from the repo root):
 *
 *   npx rolldown src/features/caro/tactics/gen/generate.ts --format esm --platform node \
 *     -o <some temp dir>/caro-gen.mjs
 *   node <some temp dir>/caro-gen.mjs [first seed] [last seed] [output file]
 *
 * `puzzles.test.ts` then proves every committed puzzle again from scratch.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import process from 'node:process';
import { chooseMove } from '../../domain/ai/engine';
import { centerIndex, type BoardSize, type Stone } from '../../domain/board';
import { playMove, replay, stoneToMove } from '../../domain/game';
import { placeObstacles } from '../../domain/obstacles';
import { mulberry32 } from '../../domain/rng';
import type { CaroRule } from '../../domain/rules';
import { analyse, tierOfKind, type Analysis } from '../analyse';
import type { Puzzle, PuzzleKind, TierId } from '../model';

/** How many of each kind to keep, and in which order the buckets are filled. */
const QUOTA: Readonly<Record<PuzzleKind, number>> = {
  five: 8,
  'block-four': 8,
  'open-four': 8,
  'four-three': 8,
  'double-three': 6,
  'defend-three': 10,
  sequence: 12,
  'defend-four-three': 8,
};
const BLOCKED_QUOTA = 14;
const MATE = 999_000;

interface Candidate {
  readonly seed: number;
  readonly size: BoardSize;
  readonly rule: CaroRule;
  readonly obstacles: readonly number[];
  readonly moves: readonly number[];
  readonly analysis: Analysis;
  readonly ruleMatters: boolean;
}

function randomOf(random: () => number, count: number): number {
  return Math.floor(random() * count);
}

/** One seeded self-play game; calls `visit` with every position worth looking at. */
function selfPlay(seed: number, visit: (c: Candidate) => void): void {
  const random = mulberry32(seed * 7919 + 13);
  const size: BoardSize = random() < 0.15 ? 9 : random() < 0.25 ? 19 : 15;
  const rule: CaroRule = random() < 0.5 ? 'blocked' : 'freestyle';
  const obstacles = size >= 15 && random() < 0.3 ? placeObstacles(size, 3, seed) : [];
  const moves: number[] = [centerIndex(size)];
  let game = replay(size, moves, { rule, obstacles });
  const mid = centerIndex(size);
  const row = Math.floor(mid / size);
  const col = mid % size;
  while (game.status.kind === 'playing' && moves.length < 90) {
    let move: number;
    if (moves.length <= 3) {
      // a little randomness near the centre so the games differ
      const options: number[] = [];
      for (let dr = -2; dr <= 2; dr++)
        for (let dc = -2; dc <= 2; dc++) {
          const index = (row + dr) * size + col + dc;
          if (game.cells[index] === 0) options.push(index);
        }
      move = options[randomOf(random, options.length)]!;
    } else {
      const medium = random() < 0.6;
      move = chooseMove({
        size,
        moves,
        level: medium ? 'medium' : 'easy',
        rule,
        obstacles,
        seed: randomOf(random, 1 << 30),
        limits: { maxNodes: medium ? 2500 : 1500, maxMs: 600_000 },
      }).move;
    }
    moves.push(move);
    game = playMove(game, move);
    if (game.status.kind !== 'playing' || moves.length < 9) continue;
    const toMove: Stone = stoneToMove(game);
    const position = { size, rule, cells: game.cells.slice() };
    const analysis = analyse(position, toMove);
    if (!analysis || analysis.answers.length > 5) continue;
    const other = analyse(
      { size, rule: rule === 'blocked' ? 'freestyle' : 'blocked', cells: game.cells.slice() },
      toMove,
    );
    const ruleMatters =
      !other || other.kind !== analysis.kind || other.answers.join() !== analysis.answers.join();
    visit({ seed, size, rule, obstacles, moves: [...moves], analysis, ruleMatters });
  }
}

/** The Hard engine must not contradict the puzzle (see the notes in the file header). */
function engineAgrees(c: Candidate): boolean {
  const { size, rule, obstacles, moves, analysis } = c;
  const ask = (history: readonly number[]) =>
    chooseMove({
      size,
      moves: history,
      level: 'hard',
      rule,
      obstacles,
      limits: { maxNodes: 60_000, maxMs: 600_000 },
    });
  const answers = new Set(analysis.answers);
  const reply = ask(moves);
  switch (analysis.kind) {
    case 'five':
    case 'block-four':
    case 'defend-three':
    case 'defend-four-three':
      if (!answers.has(reply.move)) return false;
      break;
    default:
      // The engine need not see every win, but when it sees one it must be one of ours.
      if (reply.score >= MATE && !answers.has(reply.move)) return false;
  }
  if (analysis.kind === 'defend-three' || analysis.kind === 'defend-four-three') {
    // After any listed defence the opponent must not have a forced win in the engine's eyes.
    for (const answer of analysis.answers) {
      if (ask([...moves, answer]).score >= MATE) return false;
    }
  }
  return true;
}

function key(c: Candidate): string {
  return `${c.size}|${c.rule}|${c.obstacles.join(',')}|${[...c.moves].sort((a, b) => a - b).join(',')}`;
}

/** Step 1: play the seeds and keep every position that makes a clear puzzle. */
function collect(first: number, last: number, out: string): void {
  const found: (Candidate & { bucket: string })[] = [];
  const seen = new Set<string>();
  for (let seed = first; seed <= last; seed++) {
    const perGame = new Set<string>();
    selfPlay(seed, (c) => {
      if (seen.has(key(c))) return;
      const bucket = c.ruleMatters && c.rule === 'blocked' ? 'blocked' : c.analysis.kind;
      // one puzzle of each kind per game keeps the bank varied
      if (perGame.has(bucket)) return;
      perGame.add(bucket);
      seen.add(key(c));
      found.push({ ...c, bucket });
    });
  }
  writeFileSync(out, JSON.stringify(found));
  console.error(`seeds ${first}-${last}: ${found.length} candidates`);
}

/** Step 2: pick the bank from the candidates, check them against the Hard engine, write the file. */
function build(output: string, files: readonly string[]): void {
  const all = files
    .flatMap((file) => JSON.parse(readFileSync(file, 'utf8')) as (Candidate & { bucket: string })[])
    .sort((a, b) => a.seed - b.seed);
  const seen = new Set<string>();
  const buckets = new Map<string, Candidate[]>();
  for (const c of all) {
    if (seen.has(key(c))) continue;
    seen.add(key(c));
    buckets.set(c.bucket, [...(buckets.get(c.bucket) ?? []), c]);
  }
  const chosen: { tier: TierId; c: Candidate }[] = [];
  const pick = (bucket: string, quota: number, tier: (c: Candidate) => TierId) => {
    let taken = 0;
    for (const c of buckets.get(bucket) ?? []) {
      if (taken >= quota) break;
      if (!engineAgrees(c)) continue;
      chosen.push({ tier: tier(c), c });
      taken++;
    }
    const pool = buckets.get(bucket)?.length ?? 0;
    console.error(`${bucket}: kept ${taken} of quota ${quota} (${pool} candidates)`);
  };
  pick('blocked', BLOCKED_QUOTA, () => 'blocked');
  for (const kind of Object.keys(QUOTA) as PuzzleKind[]) {
    pick(kind, QUOTA[kind], (c) => tierOfKind(c.analysis.kind));
  }

  const order: TierId[] = ['easy', 'medium', 'hard', 'blocked'];
  const counters = new Map<string, number>();
  const puzzles: Puzzle[] = [];
  for (const tier of order) {
    for (const { c } of chosen.filter((x) => x.tier === tier)) {
      const n = (counters.get(tier) ?? 0) + 1;
      counters.set(tier, n);
      puzzles.push({
        id: `${tier}-${String(n).padStart(2, '0')}`,
        tier,
        kind: c.analysis.kind,
        size: c.size,
        rule: c.rule,
        obstacles: c.obstacles,
        moves: c.moves,
        answers: c.analysis.answers,
      });
    }
  }
  const seeds = all.map((c) => c.seed);
  const header = `import type { Puzzle } from './model';

/**
 * GENERATED by gen/generate.ts from seeded engine self-play (seeds ${Math.min(...seeds)} to ${Math.max(...seeds)}). Do not edit by hand.
 * Every puzzle is a real position: \`moves\` is the game so far (first stone first), the side to
 * move is the learner, \`answers\` are ALL the winning (or defending) moves. puzzles.test.ts proves
 * each one again with the real rules and the solver.
 */
export const PUZZLES: readonly Puzzle[] = `;
  writeFileSync(output, [header, JSON.stringify(puzzles), ';', ''].join(''));
  console.error(`wrote ${puzzles.length} puzzles to ${output}`);
}

const [command, ...rest] = process.argv.slice(2);
if (command === 'collect' && rest.length === 3) {
  collect(Number(rest[0]), Number(rest[1]), rest[2]!);
} else if (command === 'build' && rest.length >= 2) {
  build(rest[0]!, rest.slice(1));
} else {
  console.error(
    'usage: collect <first> <last> <out.json> | build <puzzles.ts> <candidates.json...>',
  );
  process.exit(1);
}
