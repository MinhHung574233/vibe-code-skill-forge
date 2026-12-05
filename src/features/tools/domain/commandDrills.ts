import {
  shuffle,
  shuffleOptions,
  type PracticeMode,
  type PracticeQuestion,
  type Rng,
} from '@/features/learning/domain/practice';
import { TIPS, TIP_LABELS, type Tip } from './tips';

/**
 * Command drills, generated from the bundled tips that have an `example` (Git, shell, Maven,
 * Docker and IntelliJ shortcuts). Every option is another tip's real example (or title), so no
 * command here is invented, and exactly one option is right.
 */

export const DRILL_COUNT = 10;
const OPTIONS = 4;

type WithExample = Tip & { example: string };

export function commandTips(tips: readonly Tip[] = TIPS): WithExample[] {
  return tips.filter((tip): tip is WithExample => Boolean(tip.example));
}

/** Two options that contain one another read as the same answer, so they never appear together. */
function clash(a: string, b: string): boolean {
  const x = a.trim().toLowerCase();
  const y = b.trim().toLowerCase();
  return x === y || x.includes(y) || y.includes(x);
}

/**
 * Three wrong answers for `tip`: from the same category first, then from the others, never
 * repeating a value and never one that clashes with the right answer or an earlier pick.
 */
function distractors(
  tip: WithExample,
  pool: readonly WithExample[],
  value: (t: WithExample) => string,
  rng: Rng,
): string[] {
  const right = value(tip);
  const others = pool.filter((p) => p.id !== tip.id);
  const ordered = [
    ...shuffle(
      others.filter((p) => p.category === tip.category),
      rng,
    ),
    ...shuffle(
      others.filter((p) => p.category !== tip.category),
      rng,
    ),
  ];
  const picked: string[] = [];
  for (const candidate of ordered) {
    const v = value(candidate);
    if (clash(v, right) || picked.some((p) => clash(p, v))) continue;
    picked.push(v);
    if (picked.length === OPTIONS - 1) break;
  }
  return picked;
}

/** "Which command or shortcut does this?": the task is the tip title, options are examples. */
export function commandQuestion(
  tip: WithExample,
  pool: readonly WithExample[],
  rng: Rng,
): PracticeQuestion {
  const wrong = distractors(tip, pool, (p) => p.example, rng);
  return shuffleOptions(
    {
      id: `cmd:${tip.id}`,
      topic: TIP_LABELS[tip.category],
      prompt: 'Which command or shortcut does this? {task}',
      promptArgs: { task: tip.title },
      options: [tip.example, ...wrong],
      correct: 0,
      explain: tip.text,
    },
    rng,
  );
}

/** The reverse: a command or shortcut is shown, and the options are tasks (tip titles). */
export function taskQuestion(
  tip: WithExample,
  pool: readonly WithExample[],
  rng: Rng,
): PracticeQuestion {
  const wrong = distractors(tip, pool, (p) => p.title, rng);
  return shuffleOptions(
    {
      id: `task:${tip.id}`,
      topic: TIP_LABELS[tip.category],
      prompt: 'What is this command or shortcut for? {command}',
      promptArgs: { command: tip.example },
      options: [tip.title, ...wrong],
      correct: 0,
      explain: tip.text,
    },
    rng,
  );
}

function drill(
  make: typeof commandQuestion,
  tips: readonly Tip[],
  rng: Rng,
  count: number,
): PracticeQuestion[] {
  const pool = commandTips(tips);
  return shuffle(pool, rng)
    .slice(0, count)
    .map((tip) => make(tip, pool, rng));
}

export function commandDrill(rng: Rng, tips: readonly Tip[] = TIPS, count = DRILL_COUNT) {
  return drill(commandQuestion, tips, rng, count);
}

export function taskDrill(rng: Rng, tips: readonly Tip[] = TIPS, count = DRILL_COUNT) {
  return drill(taskQuestion, tips, rng, count);
}

/** The Developer Tools only practice modes, added to the shared ones by the module config. */
export const COMMAND_MODES: readonly PracticeMode[] = [
  {
    id: 'commands',
    title: 'Command drill',
    summary: 'See a task, pick the Git, shell, Maven or IntelliJ command that does it.',
    build: ({ rng }) => commandDrill(rng),
    empty: { title: 'No drills yet', description: 'There are no commands to practice.' },
  },
  {
    id: 'tasks',
    title: 'Match the task',
    summary: 'See a command or shortcut, pick the task it is for.',
    build: ({ rng }) => taskDrill(rng),
    empty: { title: 'No drills yet', description: 'There are no commands to practice.' },
  },
];
