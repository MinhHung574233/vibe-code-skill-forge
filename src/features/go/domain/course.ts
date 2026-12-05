import type { Exercise } from './exercise';
import type { Pt } from './tsumegoTypes';

/**
 * "Learn to play": eight short lessons, each a few tiny exercises on a 5x5 or 7x7 board. Every
 * position, answer and "why" is checked against the real rules engine in course.test.ts (the
 * capture really captures, the forbidden move really is forbidden for the stated reason, the ko
 * retake really is refused until a move elsewhere changes the board, the counts equal the scoring
 * module). The English text here is the key for `t()`.
 */

export interface Lesson {
  id: string;
  title: string;
  intro: string;
  exercises: readonly Exercise[];
}

const p = (x: number, y: number): Pt => [x, y];

/** A settled position: Black's wall and White's wall touch, every empty point has one owner. */
const SETTLED = ['..XO.', '..XO.', '..XO.', '..XO.', '..XO.'] as const;

/** The classic ko: Black captures at D3 (column 4, row 3) and White may not retake at once. */
const KO_POSITION = ['.....', '..XO.', '.XO.O', '..XO.', '.....'] as const;

export const LESSONS: readonly Lesson[] = [
  {
    id: 'liberties',
    title: 'Stones and liberties',
    intro:
      "Stones go on the points where the lines cross. A stone's liberties are the empty points right next to it: up, down, left and right. Stones of one colour that touch each other form a group and share their liberties.",
    exercises: [
      {
        id: 'liberties-centre',
        kind: 'choose',
        prompt: 'How many liberties does the marked black stone have?',
        rows: ['.....', '.....', '..X..', '.....', '.....'],
        toPlay: 'black',
        target: p(2, 2),
        ask: 'liberties',
        options: [2, 3, 4, 5],
        answer: 4,
        explain: 'A stone in the middle has four neighbours, so it has four liberties.',
        hint: 'Count the empty points touching the stone: above, below, left and right.',
      },
      {
        id: 'liberties-edge',
        kind: 'choose',
        prompt: 'How many liberties does the marked black stone have?',
        rows: ['.....', '.....', '.....', '.....', '..X..'],
        toPlay: 'black',
        target: p(2, 4),
        ask: 'liberties',
        options: [2, 3, 4],
        answer: 3,
        explain:
          'On the edge there is no point beyond the line, so the stone has only three liberties.',
        hint: 'Count the empty points touching the stone. Nothing lies below the edge.',
      },
      {
        id: 'liberties-corner',
        kind: 'choose',
        prompt: 'How many liberties does the marked black stone have?',
        rows: ['X....', '.....', '.....', '.....', '.....'],
        toPlay: 'black',
        target: p(0, 0),
        ask: 'liberties',
        options: [1, 2, 3],
        answer: 2,
        explain:
          'In the corner a stone has only two liberties. That is why corners are easy to surround.',
        hint: 'A corner stone touches only two points.',
      },
      {
        id: 'liberties-group',
        kind: 'choose',
        prompt: 'How many liberties does this group of two black stones have?',
        rows: ['.....', '.XX..', '.....', '.....', '.....'],
        toPlay: 'black',
        target: p(1, 1),
        ask: 'liberties',
        options: [4, 5, 6, 8],
        answer: 6,
        explain:
          'The two stones touch, so they are one group and share their liberties. Each empty point is counted once.',
        hint: 'Count every empty point that touches either stone.',
      },
    ],
  },
  {
    id: 'atari',
    title: 'Atari: one liberty left',
    intro:
      'When a group has only one liberty left, it is in atari. It will be captured on the next move unless it escapes.',
    exercises: [
      {
        id: 'atari-find-white',
        kind: 'tap-atari',
        prompt: 'Tap the white stone that is in atari (only one liberty left).',
        rows: ['.X...', 'XO...', '.X...', '...O.', '.....'],
        toPlay: 'black',
        side: 'white',
        solutions: [p(1, 1)],
        explain:
          'This white stone has one liberty, the empty point on its right. One liberty means atari.',
        hint: 'Count the liberties of each white stone. Atari means exactly one.',
      },
      {
        id: 'atari-find-group',
        kind: 'tap-atari',
        prompt: 'Tap the black group that is in atari.',
        rows: ['.OO..', 'OXX..', '.OO..', '.....', '....X'],
        toPlay: 'white',
        side: 'black',
        solutions: [p(1, 1), p(2, 1)],
        explain:
          'The two black stones are one group with a single liberty on the right, so the whole group is in atari. The lone stone in the corner still has two liberties.',
        hint: 'A group shares its liberties. Count them for the whole group.',
      },
      {
        id: 'atari-make',
        kind: 'play',
        prompt: 'White to play. Put the marked black stone in atari.',
        rows: ['.OX..', '.....', '.....', '.....', '.....'],
        toPlay: 'white',
        target: p(2, 0),
        goal: 'atari',
        solutions: [p(3, 0), p(2, 1)],
        explain:
          'The black stone had two liberties. Taking one of them leaves only one: that is atari.',
        hint: 'The black stone has two liberties. Play on one of them.',
      },
    ],
  },
  {
    id: 'capture',
    title: 'Capturing',
    intro:
      "Take away a group's last liberty and it is captured: the stones are removed from the board. That is how you win stones and space.",
    exercises: [
      {
        id: 'capture-one',
        kind: 'play',
        prompt: 'Black to play. Capture the white stone.',
        rows: ['.....', 'X....', 'O....', 'X....', '.....'],
        toPlay: 'black',
        target: p(0, 2),
        goal: 'capture',
        solutions: [p(1, 2)],
        explain:
          'Playing on its last liberty captures the white stone, and it is taken off the board.',
        hint: 'Find the empty point that is the white stone’s only liberty.',
      },
      {
        id: 'capture-two',
        kind: 'play',
        prompt: 'Black to play. Capture the two white stones.',
        rows: ['.XX..', 'XOO..', '.XX..', '.....', '.....'],
        toPlay: 'black',
        target: p(1, 1),
        goal: 'capture',
        solutions: [p(3, 1)],
        explain:
          'The two white stones are one group with one liberty. Playing on it captures both at once.',
        hint: 'The group has one liberty, on its right.',
      },
      {
        id: 'capture-save',
        kind: 'play',
        prompt: 'White to play. Your marked stone is in atari. Save it by extending.',
        rows: ['.X...', 'XO...', '.X...', '.....', '.....'],
        toPlay: 'white',
        target: p(1, 1),
        goal: 'save',
        solutions: [p(2, 1)],
        explain:
          'Extending onto the liberty joins the stones into a bigger group with more liberties, so it is no longer in atari.',
        hint: 'Play on the only liberty to make the group bigger.',
      },
    ],
  },
  {
    id: 'suicide',
    title: 'Moves that are not allowed',
    intro:
      'You may not play a stone where it would have no liberties, unless that move captures something. This is called suicide and it is not allowed.',
    exercises: [
      {
        id: 'suicide-find',
        kind: 'find-illegal',
        prompt: 'Black to play. One point is not allowed. Tap it.',
        rows: ['.....', '..O..', '.O.O.', '..O..', '.....'],
        toPlay: 'black',
        reason: 'suicide',
        solutions: [p(2, 2)],
        explain:
          'The point is completely surrounded by white stones. A black stone there would have no liberties and capture nothing: that is suicide.',
        hint: 'Look for an empty point with no empty neighbour.',
      },
      {
        id: 'suicide-capture',
        kind: 'play',
        prompt: 'Black to play. Capture the marked white stone.',
        rows: ['..X..', '.XOX.', '.O.O.', '..O..', '.....'],
        toPlay: 'black',
        target: p(2, 1),
        goal: 'capture',
        solutions: [p(2, 2)],
        explain:
          'The point looks like suicide, but the move captures the white stone first, so your stone gets a liberty. A move that captures is always allowed.',
        hint: 'The marked stone has one liberty: the point in the middle of the white shape.',
      },
      {
        id: 'suicide-corner',
        kind: 'find-illegal',
        prompt: 'Black to play. Tap the point where a black stone would have no liberties.',
        rows: ['.O...', 'O....', '.....', '.....', '.....'],
        toPlay: 'black',
        reason: 'suicide',
        solutions: [p(0, 0)],
        explain:
          'In the corner two white stones are enough to take away every liberty. Black may not play there.',
        hint: 'Look at the corner.',
      },
    ],
  },
  {
    id: 'ko',
    title: 'Ko: no endless repeat',
    intro:
      'In a ko, two players could capture each other for ever. The ko rule says you may not play a move that brings back an earlier board position. Play somewhere else first, then you may retake.',
    exercises: [
      {
        id: 'ko-no-retake',
        kind: 'find-illegal',
        prompt:
          'Black just captured a white stone. White wants to take it back at once. Tap the point White may not play.',
        rows: KO_POSITION,
        toPlay: 'white',
        setup: [{ color: 'black', at: p(3, 2) }],
        reason: 'superko',
        solutions: [p(2, 2)],
        explain:
          'Playing there would capture the black stone and bring back the position from before Black’s capture. The ko rule forbids that, so White must play elsewhere first.',
        hint: 'Where did the white stone stand before it was captured?',
      },
      {
        id: 'ko-after-threat',
        kind: 'play',
        prompt:
          'White played a ko threat elsewhere and Black answered it. Now White may retake: capture the marked black stone.',
        rows: KO_POSITION,
        toPlay: 'white',
        setup: [
          { color: 'black', at: p(3, 2) },
          { color: 'white', at: p(0, 0) },
          { color: 'black', at: p(1, 0) },
        ],
        target: p(3, 2),
        goal: 'capture',
        solutions: [p(2, 2)],
        explain:
          'The board is different now, so retaking no longer repeats an earlier position. That is what a ko threat is for: a move elsewhere that the other side has to answer.',
        hint: 'The marked stone has one liberty left.',
      },
    ],
  },
  {
    id: 'eyes',
    title: 'Eyes: how groups live',
    intro:
      'An eye is an empty point inside your own group that the opponent cannot play on. A group with two separate eyes can never be captured, because the opponent cannot fill both. Such a group is alive.',
    exercises: [
      {
        id: 'eyes-make-two',
        kind: 'play',
        prompt: 'Black to play. Make two eyes so the black group lives.',
        rows: ['X...X', 'XXXXX', '.....', '.O.O.', '.....'],
        toPlay: 'black',
        target: p(0, 1),
        goal: 'two-eyes',
        solutions: [p(2, 0)],
        wrong: [
          {
            move: p(1, 0),
            why: 'A stone at the end leaves one two-point eye. White can play inside it and the group dies.',
          },
          {
            move: p(3, 0),
            why: 'A stone at the end leaves one two-point eye. White can play inside it and the group dies.',
          },
        ],
        explain:
          'The middle point splits the space into two separate eyes. White cannot play in either of them, so the group is alive.',
        hint: 'Divide the three empty points along the edge into two eyes.',
      },
      {
        id: 'eyes-find-alive',
        kind: 'tap-alive',
        prompt: 'Tap the black group that is alive (it has two eyes).',
        rows: ['X.X.X..', 'XXXXX..', '.......', '..O.O..', '.......', '.XXX...', '.X.X...'],
        toPlay: 'white',
        side: 'black',
        solutions: [p(0, 0), p(2, 0), p(4, 0), p(0, 1), p(1, 1), p(2, 1), p(3, 1), p(4, 1)],
        explain:
          'The top group has two separate eyes. The bottom group has only one eye, so White can still capture it.',
        hint: 'Look for the group with two separate empty points inside it.',
      },
    ],
  },
  {
    id: 'counting',
    title: 'Counting: who is ahead?',
    intro:
      "At the end, count each side's area: its stones plus the empty points that only it touches. An empty region that touches both colours counts for nobody. White also gets komi: extra points, because Black moves first. The bigger total wins.",
    exercises: [
      {
        id: 'count-black',
        kind: 'choose',
        prompt: "Count Black's area: its stones plus the empty points only Black touches.",
        rows: SETTLED,
        toPlay: 'black',
        ask: 'black-points',
        options: [10, 12, 15, 20],
        answer: 15,
        explain: 'Each side counts its stones plus the empty points that only it touches.',
        hint: 'Count the black stones, then the empty points on Black’s side of the wall.',
      },
      {
        id: 'count-territory',
        kind: 'choose',
        prompt: 'How many points of territory does Black have? (Empty points only Black touches.)',
        rows: ['....O', '.....', 'XXX..', '..X..', '..X..'],
        toPlay: 'black',
        ask: 'black-territory',
        options: [4, 5, 9, 16],
        answer: 4,
        explain:
          'Only the corner pocket is surrounded by Black alone. The big open area also touches a white stone, so it counts for nobody.',
        hint: 'Which empty region is closed in by black stones only?',
      },
      {
        id: 'count-winner',
        kind: 'choose',
        prompt: 'Who wins? Komi is 0.5.',
        rows: ['.XXO.', '.XXO.', '.X.O.', '.XOO.', '.XOO.'],
        toPlay: 'black',
        ask: 'winner',
        options: ['black', 'white'],
        answer: 'white',
        explain:
          'Komi decides close games: White gets extra points because Black moves first. The point in the middle touches both colours, so it counts for nobody.',
        hint: 'Count both sides, then add the komi to White.',
      },
    ],
  },
  {
    id: 'ending',
    title: 'Passing and ending the game',
    intro:
      'When you have no useful move left, you pass. When both players pass one after the other, the game ends and you count the score.',
    exercises: [
      {
        id: 'ending-not-yet',
        kind: 'play',
        prompt: 'Black to play. Is it time to pass, or is there still a move? Make the best move.',
        rows: ['..X..', '.XOX.', '.....', '.....', '.....'],
        toPlay: 'black',
        target: p(2, 1),
        goal: 'capture',
        allowPass: true,
        solutions: [p(2, 2)],
        explain: 'A white stone was still in atari. Capture it before you think about passing.',
        hint: 'Look for a stone with one liberty left.',
      },
      {
        id: 'ending-pass',
        kind: 'pass',
        prompt: 'Black to play. Every empty point is already settled. Pass.',
        rows: SETTLED,
        toPlay: 'black',
        komi: 0.5,
        explain:
          'Nothing is left to gain, so Black passes. White passes too, and two passes in a row end the game. Now you count the score.',
        hint: 'When nothing is left to gain, press Pass.',
      },
    ],
  },
];

export const ALL_EXERCISES: readonly Exercise[] = LESSONS.flatMap((l) => l.exercises);
export const TOTAL_STEPS = ALL_EXERCISES.length;

export const lessonById = (id: string): Lesson | undefined => LESSONS.find((l) => l.id === id);

/** The lesson an exercise belongs to. */
export const lessonOf = (exerciseId: string): Lesson | undefined =>
  LESSONS.find((l) => l.exercises.some((e) => e.id === exerciseId));

/** The first exercise not yet done, in course order (`null` when the whole course is done). */
export function nextExercise(done: ReadonlySet<string>): { lesson: Lesson; index: number } | null {
  for (const lesson of LESSONS) {
    const index = lesson.exercises.findIndex((e) => !done.has(e.id));
    if (index >= 0) return { lesson, index };
  }
  return null;
}

/** How many of a lesson's exercises are done. */
export const doneInLesson = (lesson: Lesson, done: ReadonlySet<string>): number =>
  lesson.exercises.filter((e) => done.has(e.id)).length;

/** Every English sentence of the course, so the content tests can prove it is all translated. */
export function courseStrings(): string[] {
  const out: string[] = [];
  for (const lesson of LESSONS) {
    out.push(lesson.title, lesson.intro);
    for (const e of lesson.exercises) {
      out.push(e.prompt, e.explain, e.hint);
      if (e.kind === 'play') for (const w of e.wrong ?? []) out.push(w.why);
    }
  }
  return out;
}
