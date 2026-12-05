import { question } from '@/features/learning/domain/learning';
import { algorithmById, type AlgorithmDef } from '../../domain/algorithms';
import { invertAlgorithm } from '../../domain/cube';
import { F2L_CASES } from '../advanced/f2lCases';
import type { Chapter, CourseBlock } from '../types';

/**
 * Intermediate (CFOP) and advanced chapters. Every algorithm, case and number here is checked
 * against the cube simulator in `advanced.test.ts`, so a typo cannot ship as a lesson.
 */

const alg = (id: string): AlgorithmDef => {
  const found = algorithmById(id);
  if (!found) throw new Error(`Unknown algorithm ${id}`);
  return found;
};

/** The case an algorithm solves, played on the cube: set up by the inverse, then solved. */
const demo = (id: string, caption: string): CourseBlock => ({
  kind: 'cube',
  setup: invertAlgorithm(alg(id).moves),
  alg: alg(id).moves,
  caption,
});

/** An algorithm as chips with its name, and how to recognise its case. */
const algorithmBlocks = (id: string): CourseBlock[] => [
  { kind: 'moves', moves: alg(id).moves, caption: alg(id).name },
  { kind: 'p', text: alg(id).recognise },
];

/** Equalities taught in the notation chapter; the tests check each on the simulator. */
export const NOTATION_FACTS: readonly (readonly [string, string])[] = [
  ['r', "R M'"],
  ['l', 'L M'],
  ['u', "U E'"],
  ['d', 'D E'],
  ['f', 'F S'],
  ['b', "B S'"],
  ['x', "R M' L'"],
  ['y', "U E' D'"],
  ['z', "F S B'"],
];

/** Plain-words versions of the equalities, as whole sentences so each can be translated. */
const NOTATION_ITEMS: readonly string[] = [
  "r is the same as R M'",
  'l is the same as L M',
  "u is the same as U E'",
  'd is the same as D E',
  'f is the same as F S',
  "b is the same as B S'",
  "x is the same as R M' L'",
  "y is the same as U E' D'",
  "z is the same as F S B'",
];

/** Wrong answers for the F2L question about case 1, proven not to solve it in the tests. */
export const F2L_CASE_1_WRONG: readonly [string, string, string] = ["R U' R'", "F' U F", "R U2 R'"];

/** The cross example (white on the bottom) and its 3-move solution. */
export const CROSS_EXAMPLE = { setup: 'R2 F D R', solution: "D' R F'" } as const;
export const CROSS_TRY = { setup: "F U R' D2 L", solution: 'D2 R F' } as const;

const SEXY_MOVE = "R U R' U'";

const CASE_BLOCKS: CourseBlock[] = F2L_CASES.flatMap((c, i): CourseBlock[] => [
  { kind: 'p', text: `Case ${i + 1}` },
  { kind: 'cube', setup: c.setup, alg: c.solution, caption: c.look },
  { kind: 'moves', moves: c.solution },
]);

export const ADVANCED_CHAPTERS: readonly Chapter[] = [
  // ---- 1. Why CFOP ----------------------------------------------------------------------------
  {
    id: 'cfop-why',
    title: 'Why CFOP?',
    summary: 'What changes after the layer-by-layer method, and why most fast cubers use CFOP.',
    minutes: 5,
    level: 'intermediate',
    blocks: [
      {
        kind: 'p',
        text: 'You can already solve the cube layer by layer. CFOP is the next step. Many fast solvers use it, and it is built from ideas you already know.',
      },
      { kind: 'p', text: 'CFOP is four steps: Cross, F2L, OLL and PLL.' },
      {
        kind: 'list',
        items: [
          'Cross: solve four edges on the bottom, each matching its side centre.',
          'F2L (First Two Layers): solve the first-layer corners and the middle-layer edges together, as pairs.',
          'OLL (Orient the Last Layer): make the whole top face one colour.',
          'PLL (Permute the Last Layer): move the top pieces into their places.',
        ],
      },
      { kind: 'p', text: 'What changes compared with the layer-by-layer method?' },
      {
        kind: 'list',
        items: [
          'The first layer and the middle layer become one step. A corner and its edge go in together as a pair.',
          'Most F2L is worked out by looking at the pieces, not by repeating one memorised algorithm.',
          'The last layer is two short steps, with a few algorithms each.',
          'You plan the cross before you start, then keep looking ahead as you turn.',
        ],
      },
      {
        kind: 'tip',
        text: 'Speed comes mostly from fewer moves and fewer pauses, not from fast fingers. Planning and looking ahead come first.',
      },
      {
        kind: 'p',
        text: 'You do not need many algorithms to start. The 2-look way needs 17 in total: 10 for OLL and 7 for PLL. This course teaches them in order.',
      },
      {
        kind: 'tip',
        text: 'Your beginner method still works. Learn CFOP one step at a time: first the cross, then F2L, then 2-look OLL, then 2-look PLL. Keep solving with whatever you know for the steps you have not learned yet.',
      },
    ],
    quiz: [
      question(
        'What does F2L stand for?',
        'First Two Layers',
        ['Fast Two Layers', 'Front Two Layers', 'Final Two Layers'],
        'F2L means First Two Layers: the first layer and the middle layer are solved together.',
      ),
      question(
        'Which CFOP step makes the whole top face one colour?',
        'OLL',
        ['PLL', 'F2L', 'Cross'],
        'OLL orients the last layer, so every top sticker has the same colour. PLL then moves the pieces into place.',
      ),
      question(
        'What is the biggest change from layer by layer to F2L?',
        'A corner and its edge are solved together as a pair',
        [
          'The cross is left until the end',
          'You learn all 57 OLL algorithms first',
          'You solve the last layer before the first',
        ],
        'In F2L you join a corner with its matching edge and put the pair in together, so two steps become one.',
      ),
    ],
  },

  // ---- 2. Cross --------------------------------------------------------------------------------
  {
    id: 'cfop-cross',
    title: 'The cross on the bottom',
    summary: 'Solve the cross in 8 moves or fewer, and plan it during inspection.',
    minutes: 7,
    level: 'intermediate',
    blocks: [
      {
        kind: 'p',
        text: 'The cross is four edges on the bottom, each matching its side centre. In CFOP you build it on the bottom from the start, so you can see the other layers while you work.',
      },
      {
        kind: 'p',
        text: 'Every cross can be solved in 8 moves or fewer. This app checked every possible starting position to be sure. Most crosses take fewer, and you do not need the shortest solution, only a good plan.',
      },
      {
        kind: 'tip',
        text: 'Hold the cube with white on the bottom and green in front. This course always holds it this way.',
      },
      {
        kind: 'p',
        text: 'Here is a cross solved in 3 moves. Press play and watch the white edges.',
      },
      {
        kind: 'cube',
        setup: CROSS_EXAMPLE.setup,
        alg: CROSS_EXAMPLE.solution,
        caption: 'A scrambled cube and its white cross in 3 moves.',
      },
      { kind: 'p', text: 'How to plan the cross:' },
      {
        kind: 'list',
        items: [
          'Look at the four white edges and find the one that is easiest to place.',
          'Place it, then see how the next edge can join it without breaking the first.',
          'Count your moves as you plan. If you reach 8 or fewer, you are on track.',
          'Plan the whole cross before you touch the cube.',
        ],
      },
      {
        kind: 'p',
        text: 'In a timed solve you get 15 seconds of inspection. Use them to plan the cross, not just to look at the cube. You can practise this without a timer in the Cross trainer.',
      },
      { kind: 'p', text: 'Common mistakes:' },
      {
        kind: 'list',
        items: [
          'Solving one edge at a time without looking at the others. It works, but often takes more moves.',
          'Turning the cube around to find the edges. Learn to find them with your eyes.',
          'Starting to turn before the plan is finished.',
        ],
      },
      {
        kind: 'try',
        setup: CROSS_TRY.setup,
        goal: 'cross-on-bottom',
        prompt: 'Solve the white cross on the bottom. It can be done in 3 moves.',
        hint: 'Find the white edges and ask which of them you can place with a single turn.',
        solution: CROSS_TRY.solution,
      },
    ],
    quiz: [
      question(
        'What is the largest number of moves a cross ever needs?',
        '8',
        ['5', '12', '20'],
        'Every cross can be solved in 8 moves or fewer. The app checked all the positions to be sure.',
      ),
      question(
        'When should you plan the cross?',
        'Before you start turning, during inspection',
        ['After the first move', 'Only after F2L is finished', 'You should not plan, just turn'],
        'Planning the whole cross during inspection saves the pauses you would make while turning.',
      ),
      question(
        'Why is the cross built on the bottom in CFOP?',
        'So you can see the other layers while you work on them',
        [
          'Because the bottom turns more easily',
          'Because it always takes fewer moves',
          'Because the rules say so',
        ],
        'With the cross on the bottom, the corners and edges you need next are in view on the top and middle layers.',
      ),
    ],
  },

  // ---- 3. F2L basics ---------------------------------------------------------------------------
  {
    id: 'cfop-f2l-basics',
    title: 'F2L: pair and insert',
    summary: 'Join a corner with its edge and put the pair into its slot.',
    minutes: 8,
    level: 'intermediate',
    blocks: [
      {
        kind: 'p',
        text: 'F2L means solving the first two layers together. You take a corner and its matching edge, join them into a pair, and put the pair into its slot. Four pairs, four slots.',
      },
      {
        kind: 'p',
        text: 'A slot is the gap between two cross edges where a corner and an edge belong. We use the front-right slot here. The other three work the same way from another side.',
      },
      {
        kind: 'p',
        text: 'The pair for the front-right slot is the corner with white, green and orange, and the edge with green and orange. They belong together.',
      },
      { kind: 'p', text: 'Three ideas make F2L work:' },
      {
        kind: 'list',
        items: [
          'Pair up: bring the corner and its edge next to each other with matching colours.',
          'Insert: put the pair into its slot with a short move.',
          'Keep what you have: never break the cross or a pair you already placed.',
        ],
      },
      {
        kind: 'p',
        text: 'Four short moves do most of the work. Each one turns a side face, turns the top, then turns the side face back.',
      },
      { kind: 'moves', moves: "R U R'", caption: 'Side face R, then U, then R back.' },
      { kind: 'moves', moves: "R U' R'", caption: 'The same, with the top turned the other way.' },
      { kind: 'moves', moves: "F' U' F", caption: 'The same from the front face.' },
      {
        kind: 'moves',
        moves: "F' U F",
        caption: 'The front version with the top turned the other way.',
      },
      {
        kind: 'p',
        text: "Here is one case. The corner and edge are on the top layer, and R U R' puts the pair in.",
      },
      {
        kind: 'cube',
        setup: F2L_CASES[0]?.setup ?? '',
        alg: F2L_CASES[0]?.solution ?? '',
        caption: F2L_CASES[0]?.look ?? '',
      },
      {
        kind: 'tip',
        text: 'Go slowly. Before every turn, look at where the corner and the edge are, and ask what the turn will do to your cross.',
      },
      {
        kind: 'try',
        setup: F2L_CASES[2]?.setup ?? '',
        goal: 'f2l-solved',
        prompt: 'Put the corner and its edge into the front-right slot.',
        hint: 'The corner is at the top front-right with its white sticker facing the front. Use a front-face insert.',
        solution: F2L_CASES[2]?.solution ?? '',
      },
    ],
    quiz: [
      question(
        'What is a pair in F2L?',
        'A corner and its matching edge, joined together',
        [
          'Two edges next to each other',
          'Two corners of the same colour',
          'A cross edge and a centre',
        ],
        'A pair is the corner and edge that belong in the same slot, joined so you can insert them together.',
      ),
      question(
        "What do the insert moves such as R U R' have in common?",
        'They turn a side face, turn the top, then turn the side face back',
        ['They only turn the top face', 'They rotate the whole cube', 'They turn the bottom face'],
        'Each one turns a side face, then the top, then undoes the side turn, so the rest of the cube is left alone.',
      ),
      question(
        'What must you keep safe while you do F2L?',
        'The cross and the pairs you already placed',
        [
          'The colours of the top face',
          'The order of the scramble',
          'Nothing: you can fix it later',
        ],
        'Breaking the cross or a finished pair costs extra moves, so every move should leave them in place.',
      ),
    ],
  },

  // ---- 4. F2L cases ----------------------------------------------------------------------------
  {
    id: 'cfop-f2l-cases',
    title: 'Ten basic F2L cases',
    summary: 'Ten cases with the corner and edge on the top layer, each with a short insert.',
    minutes: 10,
    level: 'intermediate',
    blocks: [
      {
        kind: 'p',
        text: 'These ten cases all have the corner and the edge on the top layer, with the white sticker of the corner facing a side. They are the best place to start. Each insert is 3 or 4 moves.',
      },
      {
        kind: 'p',
        text: 'How to use this: press play to see the insert, then make the case on your own cube. Start from a solved cube, do the setup moves shown by the picture, and solve the pair.',
      },
      ...CASE_BLOCKS,
      {
        kind: 'tip',
        text: 'There are 41 F2L cases in all. Many cubers work out most of them by looking instead of memorising. Learn these ten first.',
      },
      {
        kind: 'p',
        text: 'When the white sticker of the corner faces up, or a piece is already in the slot, the answer is longer. Work these out slowly: take the corner out, pair it up, then insert.',
      },
      {
        kind: 'try',
        setup: F2L_CASES[5]?.setup ?? '',
        goal: 'f2l-solved',
        prompt:
          'Solve the pair for the front-right slot. The corner and edge are both on the top layer.',
        hint: 'Turn the top once to line the pair up, then use an R insert.',
        solution: F2L_CASES[5]?.solution ?? '',
      },
    ],
    quiz: [
      question(
        'In case 1 the corner is at the top front-right with white facing right, and the edge is at the back. Which insert solves it?',
        F2L_CASES[0]?.solution ?? '',
        F2L_CASE_1_WRONG,
        "R U R' puts the corner and edge into the slot. The other moves leave the pair apart.",
      ),
      question(
        'How many F2L cases are there in all?',
        '41',
        ['10', '21', '57'],
        'There are 41 F2L cases. The ten here are the easiest. 57 is the number of OLL cases.',
      ),
      question(
        'What should you check first when you look at a pair?',
        'Where the corner and its edge are, and which way the corner’s white sticker faces',
        [
          'The colour of the top centre',
          'How many moves you have used',
          'The order of the scramble',
        ],
        'Where the pieces are and which way the corner faces decide which insert fits.',
      ),
    ],
  },

  // ---- 5. 2-look OLL ---------------------------------------------------------------------------
  {
    id: 'cfop-oll-2look',
    title: '2-look OLL: edges, then corners',
    summary: 'Make the top face one colour in two steps with 10 algorithms.',
    minutes: 10,
    level: 'intermediate',
    blocks: [
      {
        kind: 'p',
        text: 'OLL makes the whole top face one colour. Full OLL has 57 cases. 2-look OLL does it in two looks at the top, with 3 + 7 = 10 algorithms.',
      },
      {
        kind: 'p',
        text: 'Hold the cube with yellow on top. The first look makes a yellow cross. The second look turns the corners without breaking the cross. This is proven on the simulator: with these 10 algorithms and a turn of the top between them, every last-layer orientation can be solved in at most two algorithms.',
      },
      {
        kind: 'p',
        text: 'Step 1: the cross. Look at the yellow edges on top. There are three cases.',
      },
      ...algorithmBlocks('oll-line'),
      demo('oll-line', 'The line case, solved. Hold the line left to right.'),
      ...algorithmBlocks('oll-l-shape'),
      demo('oll-l-shape', 'The L case, solved.'),
      ...algorithmBlocks('oll-dot'),
      {
        kind: 'p',
        text: 'Four yellow edges means the cross is done. A dot is one yellow centre and nothing else: do the line algorithm and the L algorithm back to back.',
      },
      {
        kind: 'p',
        text: 'Step 2: the corners. With the yellow cross on top, count the yellow corner stickers on the top face.',
      },
      {
        kind: 'list',
        items: [
          'One yellow corner: Sune or Anti-Sune.',
          'No yellow corner: H or Pi.',
          'Two yellow corners: U, T or L.',
        ],
      },
      ...algorithmBlocks('oll-sune'),
      demo('oll-sune', 'Sune, solved.'),
      ...algorithmBlocks('oll-antisune'),
      ...algorithmBlocks('oll-h'),
      ...algorithmBlocks('oll-pi'),
      ...algorithmBlocks('oll-u'),
      ...algorithmBlocks('oll-t'),
      ...algorithmBlocks('oll-l'),
      {
        kind: 'tip',
        text: 'Do not learn all ten in one day. Two or three a week is a good pace. Sune and Anti-Sune are a good first pair.',
      },
      {
        kind: 'try',
        setup: invertAlgorithm(alg('oll-sune').moves),
        goal: 'top-face-solved',
        prompt: 'The top has a yellow cross and one yellow corner. Make the whole top face yellow.',
        hint: 'One yellow corner on top means Sune or Anti-Sune. Turn the top until the yellow corner is at the front-left.',
        solution: alg('oll-sune').moves,
      },
    ],
    quiz: [
      question(
        'How many algorithms does 2-look OLL use here?',
        '10 (3 for edges and 7 for corners)',
        ['57', '4', '21'],
        'There are 3 algorithms for the cross and 7 for the corners. Full OLL has 57 cases, which is a later step.',
      ),
      question(
        'You see a yellow centre and no yellow edges. What do you do first?',
        'The line algorithm, then the L algorithm',
        ['Sune', 'The T perm', 'Turn the top until the cross appears'],
        'A dot has no yellow edges. The line algorithm and the L algorithm back to back make the cross.',
      ),
      question(
        'The yellow cross is done and you count one yellow corner on top. Which cases could it be?',
        'Sune or Anti-Sune',
        ['H or Pi', 'U, T or L', 'Line or dot'],
        'One yellow corner on top is Sune or Anti-Sune. Zero is H or Pi, and two is U, T or L.',
      ),
    ],
  },

  // ---- 6. 2-look PLL ---------------------------------------------------------------------------
  {
    id: 'cfop-pll-2look',
    title: '2-look PLL: corners, then edges',
    summary: 'Place the last layer in two steps with 7 algorithms.',
    minutes: 10,
    level: 'intermediate',
    blocks: [
      {
        kind: 'p',
        text: 'After OLL the top is all yellow, but the pieces may be in the wrong places. PLL moves them without changing which side the yellow faces.',
      },
      {
        kind: 'p',
        text: '2-look PLL uses 7 algorithms: 3 for the corners and 4 for the edges. This is proven on the simulator: with these 7 and a turn of the top between them, every last layer can be solved in at most two algorithms, corners first and then edges.',
      },
      {
        kind: 'p',
        text: 'Step 1: the corners. Headlights are two corners on the same side that show the same colour.',
      },
      {
        kind: 'list',
        items: [
          'Look only at the corners. Ignore the edges for now.',
          'Turn the top, and turn the whole cube around if you need to, until the corners look exactly like one of the pictures below.',
          'Aa and Ab have one pair of headlights. E has none. If all four sides have headlights, the corners are already right.',
          'Do the algorithm, then turn the top until the corners match their side centres.',
        ],
      },
      ...algorithmBlocks('pll-aa'),
      demo('pll-aa', 'Aa perm, solved. The cube turns with the x, then turns back.'),
      ...algorithmBlocks('pll-ab'),
      ...algorithmBlocks('pll-e'),
      {
        kind: 'p',
        text: 'Step 2: the edges. With the corners right, the top edges fit one of the four pictures below, or they are already right. Do that algorithm and the cube is solved.',
      },
      ...algorithmBlocks('pll-ua'),
      demo('pll-ua', 'Ua perm, solved.'),
      ...algorithmBlocks('pll-ub'),
      ...algorithmBlocks('pll-h'),
      ...algorithmBlocks('pll-z'),
      {
        kind: 'tip',
        text: 'Recognising the case is half the work. Use the Recognition quiz in the Drills to practise it without a timer.',
      },
      {
        kind: 'try',
        setup: invertAlgorithm(alg('pll-ua').moves),
        goal: 'solved',
        prompt: 'The corners are right and three edges are out of place. Solve the cube.',
        hint: 'Corners solved and three edges cycling: an edge algorithm. The solved edge goes at the back.',
        solution: alg('pll-ua').moves,
      },
    ],
    quiz: [
      question(
        'In 2-look PLL, what do you solve first?',
        'The corners',
        ['The edges', 'The centres', 'The cross'],
        'The first look places the corners; the second look places the edges.',
      ),
      question(
        'What are headlights?',
        'Two corners on the same side that show the same colour',
        [
          'Two yellow edges next to each other',
          'The centre and one corner of the same colour',
          'A solved first layer',
        ],
        'Headlights are a matching pair of corners on one side. They tell you which corner algorithm to use.',
      ),
      question(
        'How many algorithms does 2-look PLL use here?',
        '7',
        ['21', '3', '57'],
        'There are 3 for corners and 4 for edges. The full PLL set has 21 algorithms.',
      ),
    ],
  },

  // ---- 7. Finger tricks ------------------------------------------------------------------------
  {
    id: 'adv-fingertricks',
    title: 'Finger tricks and grip',
    summary: 'Turn smoothly with fewer regrips and fewer cube rotations.',
    minutes: 6,
    level: 'advanced',
    blocks: [
      {
        kind: 'p',
        text: 'Finger tricks are ways of turning that let your fingers do the work, so you do not stop to regrip. Smooth first, fast later.',
      },
      {
        kind: 'list',
        items: [
          'Hold the cube loosely between both hands. Do not squeeze it.',
          'Keep your wrists relaxed. Tension makes turns slower.',
          'A regrip is changing how you hold the cube without turning it. Aim for as few as you can.',
        ],
      },
      {
        kind: 'p',
        text: "The top layer is turned with the index fingers. U turns the front towards the left, so many cubers flick it with the right index finger towards the left. U' is the other way, often with the left index finger.",
      },
      {
        kind: 'moves',
        moves: SEXY_MOVE,
        caption:
          'A very common four-move trigger. Repeat it six times and the cube is back where it started.',
      },
      {
        kind: 'p',
        text: "Cube rotations (x, y, z) cost time. You can often avoid them: turn the top to bring a pair to the slot you are using, or use the front version of an insert, such as F' U' F instead of R U R'.",
      },
      {
        kind: 'tip',
        text: 'Your hands are not the same as anyone else’s. Copy the idea of a video, not every movement. If a turn hurts or feels tense, change it.',
      },
      {
        kind: 'p',
        text: 'Practise one trigger at a time, slowly and many times. Speed arrives by itself when the turns do not stop.',
      },
    ],
    quiz: [
      question(
        'What is a regrip?',
        'Changing how you hold the cube without turning it',
        [
          'A turn of the whole cube',
          'A mistake in an algorithm',
          'A move that turns only the middle layer',
        ],
        'A regrip changes your hold. It takes time, so good finger tricks avoid it.',
      ),
      question(
        'U turns the front towards the left. Which flick matches that?',
        'The right index finger flicking towards the left',
        [
          'The right index finger flicking towards the right',
          'The left thumb pushing up',
          'Both thumbs pushing down',
        ],
        'A flick from the right towards the left pushes the top layer so that the front goes left, which is U.',
      ),
      question(
        'What is a good first goal for finger tricks?',
        'Smooth turns without stopping',
        ['As fast as possible from day one', 'Never looking at the cube', 'Using only one hand'],
        'Smooth turns that do not stop become fast turns. Trying to be fast too soon tends to make mistakes.',
      ),
    ],
  },

  // ---- 8. Lookahead ----------------------------------------------------------------------------
  {
    id: 'adv-lookahead',
    title: 'Lookahead and flow',
    summary: 'Look at the next step while your hands do the current one.',
    minutes: 6,
    level: 'advanced',
    blocks: [
      {
        kind: 'p',
        text: 'Lookahead means looking at the next step while your hands do the current one. For many cubers it is the biggest difference between a slow solve and a fast one, and you can practise it slowly.',
      },
      { kind: 'p', text: 'How to practise it:' },
      {
        kind: 'list',
        items: [
          'Turn at half your usual speed and never stop turning. If you stop, you were not looking ahead.',
          'During the cross, look for your first F2L pair.',
          'While you insert one pair, find the next one.',
          'While you finish the last pair, look at the top and name the OLL case.',
          'After OLL, look for headlights to pick the PLL.',
        ],
      },
      {
        kind: 'p',
        text: 'Flow means one step runs into the next with no pause. Pick the next F2L pair that is easy to reach, does not need a cube rotation, and does not break the pairs you already have.',
      },
      {
        kind: 'tip',
        text: 'It is normal to pause at first. Slow down until you can keep turning and keep looking. Speed comes after.',
      },
    ],
    quiz: [
      question(
        'What is lookahead?',
        'Looking at the next step while your hands do the current one',
        [
          'Planning the whole solve at the start',
          'Looking at the scramble after the solve',
          'Turning the cube to find pieces',
        ],
        'Lookahead keeps your eyes one step ahead of your hands, so you do not stop to search.',
      ),
      question(
        'You keep pausing between F2L pairs. What helps?',
        'Slow down until you can keep turning and keep looking',
        [
          'Turn faster so there is less time to pause',
          'Close your eyes while you turn',
          'Do the whole solve with one hand',
        ],
        'Slow, steady turns give your eyes time to find the next pair. Speed is added later.',
      ),
      question(
        'While you insert one F2L pair, where should you look?',
        'At the next pair',
        ['At the pair you are inserting', 'At the bottom face', 'At the timer'],
        'Your hands know the insert. Your eyes should already be finding the next pair.',
      ),
    ],
  },

  // ---- 9. Practice and review ------------------------------------------------------------------
  {
    id: 'adv-practice',
    title: 'Inspection, slow solves and reviews',
    summary: 'Practice that works: plan, solve slowly, then review one solve.',
    minutes: 6,
    level: 'advanced',
    blocks: [
      {
        kind: 'p',
        text: 'Inspection: in a timed solve you get 15 seconds to look at the cube before you start. Use them to plan the cross, and if you can, to spot the first F2L pair. The Cross trainer practises this without a timer.',
      },
      {
        kind: 'p',
        text: 'Slow solves: do a whole solve at about half your usual speed, with no pauses. They train lookahead and good habits. A few slow solves a day are worth more than many rushed ones.',
      },
      { kind: 'p', text: 'How to review a solve:' },
      {
        kind: 'list',
        items: [
          'Pick one solve a day to look at.',
          'Find the step that took longest: cross, F2L, OLL or PLL.',
          'Look for pauses. Where did you stop, and why?',
          'Count mistakes. A wrong algorithm costs more than a slow one.',
          'Choose one thing to change and practise only that.',
        ],
      },
      {
        kind: 'tip',
        text: 'A daily routine of 20 to 30 minutes is on the Road to fast solving screen. Short and regular beats long and rare.',
      },
    ],
    quiz: [
      question(
        'What is a good use of the 15 seconds of inspection?',
        'Planning the cross',
        ['Resting your fingers', 'Looking at the timer', 'Checking the scramble twice'],
        'A planned cross means no pauses at the start of the solve.',
      ),
      question(
        'Why do slow solves help?',
        'They train lookahead and good habits',
        [
          'They are always faster than timed solves',
          'They need no thinking',
          'They count as timed solves',
        ],
        'When you go slowly and never stop, your eyes learn to find the next step early.',
      ),
      question(
        'After reviewing a solve, how many things should you change at once?',
        'One',
        ['All of them', 'Three', 'None'],
        'Changing one thing at a time lets you see whether it worked.',
      ),
    ],
  },

  // ---- 10. Learning order ----------------------------------------------------------------------
  {
    id: 'adv-learning-order',
    title: 'What to learn next',
    summary: 'A sensible order for the OLL and PLL algorithms.',
    minutes: 6,
    level: 'advanced',
    blocks: [
      {
        kind: 'p',
        text: 'OLL has 57 cases and PLL has 21. You do not need them all to get fast. The algorithm list in this app has the 10 algorithms for 2-look OLL and all 21 PLL. Full OLL, with its 57 cases, is a later step.',
      },
      { kind: 'p', text: 'A common order, not the only one:' },
      {
        kind: 'list',
        items: [
          '1. The 2-look OLL edges: line, L shape and dot.',
          '2. The 2-look OLL corners: Sune and Anti-Sune first, then H, Pi, U, T and L.',
          '3. The 2-look PLL corners: Aa, Ab and E.',
          '4. The 2-look PLL edges: Ua, Ub, H and Z.',
          '5. The rest of PLL, a few at a time: T, Ja, Jb, Y, F, Ra, Rb, V, Na, Nb and the four G perms.',
          '6. More OLL, once PLL feels solid.',
        ],
      },
      {
        kind: 'p',
        text: 'Many cubers learn full PLL before full OLL because it has fewer cases: 21 against 57.',
      },
      {
        kind: 'p',
        text: 'Learn one algorithm at a time. Drill it until you can do it without thinking, then add the next. Use the Recall flashcards, the Recognition quiz and the Last-layer trainer.',
      },
      {
        kind: 'tip',
        text: 'Mark each algorithm Learning, then Learned, in the algorithm list. The Road to fast solving uses this to suggest what is next.',
      },
    ],
    quiz: [
      question(
        'How many cases does full OLL have?',
        '57',
        ['10', '21', '41'],
        'Full OLL has 57 cases. 2-look OLL uses 10 algorithms instead.',
      ),
      question(
        'Which algorithms come first in the suggested order?',
        'The 2-look OLL edges: line, L shape and dot',
        ['The G perms', 'Full OLL', 'The V perm'],
        'The 2-look sets finish a last layer with few algorithms, so they come first.',
      ),
      question(
        'How many algorithms are in the full PLL set?',
        '21',
        ['7', '10', '57'],
        'Full PLL has 21 algorithms. 2-look PLL uses 7 of them.',
      ),
    ],
  },

  // ---- 11. Advanced notation -------------------------------------------------------------------
  {
    id: 'adv-notation',
    title: 'Wide moves, slices and rotations',
    summary: 'The extra symbols r, M, x and friends, with what each one equals.',
    minutes: 7,
    level: 'advanced',
    blocks: [
      {
        kind: 'p',
        text: 'You know the face letters. Many algorithms add three more kinds of symbol.',
      },
      {
        kind: 'list',
        items: [
          'Wide moves (small letters r, l, u, d, f, b) turn a face together with the middle slice next to it.',
          'Slice moves (M, E, S) turn only the middle layer. M follows L, E follows D and S follows F.',
          'Rotations (x, y, z) turn the whole cube. x follows R, y follows U and z follows F.',
        ],
      },
      { kind: 'p', text: 'These are the same on the cube, checked on the simulator:' },
      { kind: 'list', items: NOTATION_ITEMS },
      {
        kind: 'p',
        text: 'The T case of OLL uses a wide move. Watch how r turns the right face and the middle slice together.',
      },
      demo('oll-t', "The T case, solved with r and r'."),
      { kind: 'moves', moves: alg('pll-h').moves, caption: 'The H perm uses only M and U.' },
      {
        kind: 'tip',
        text: "A rotation does not move any piece. It only changes how you hold the cube. An algorithm that starts with x and ends with x' gives the cube back in the way you started holding it.",
      },
    ],
    quiz: [
      question(
        'Which symbol turns the whole cube the way R does?',
        'x',
        ['y', 'z', 'M'],
        'x follows R, y follows U and z follows F. M is a slice move, not a rotation.',
      ),
      question(
        'What is r the same as?',
        "R M'",
        ['R M', "L M'", 'R E'],
        "r turns the right face and the middle slice together in the same direction, which is R then M'.",
      ),
      question(
        "What does a tick, as in R', mean?",
        'Turn it the other way, counter-clockwise',
        ['Turn it twice', 'Turn only the middle slice', 'Turn the whole cube'],
        'No mark is a clockwise quarter turn, a tick is the other way, and 2 is a half turn.',
      ),
    ],
  },

  // ---- 12. Beyond ------------------------------------------------------------------------------
  {
    id: 'adv-beyond',
    title: 'Beyond CFOP',
    summary: 'Short, honest pointers to Roux, ZZ, COLL, ZBLL, one-handed and blindfold.',
    minutes: 4,
    level: 'advanced',
    blocks: [
      {
        kind: 'p',
        text: 'Each of these is a big topic. This app does not teach them. They are pointers for later, when CFOP feels comfortable.',
      },
      {
        kind: 'list',
        items: [
          'Roux: a different method. You build a block on each side, then finish with the middle slice (M moves). It needs few algorithms and few rotations.',
          'ZZ: you orient all the edges first, so that most of the solve can be done with only R, U and L turns.',
          'COLL: solves the corners of the last layer in one step when the edges are already oriented. It means learning more algorithms.',
          'ZBLL: solves the whole last layer in one algorithm when the edges are oriented. It has hundreds of algorithms.',
          'One-handed solving: the same methods, with different finger tricks and often different algorithms.',
          'Blindfold solving: you memorise the cube, then solve it without looking. It has its own methods.',
        ],
      },
      {
        kind: 'tip',
        text: 'You do not need any of these to be fast. Many fast cubers use CFOP alone.',
      },
    ],
    quiz: [
      question(
        'Which method builds a block on each side and finishes with the middle slice?',
        'Roux',
        ['ZZ', 'CFOP', 'COLL'],
        'Roux builds two blocks, one on each side, and ends with M and U moves.',
      ),
      question(
        'Which method begins by orienting all the edges?',
        'ZZ',
        ['Roux', 'Layer by layer', 'Blindfold'],
        'ZZ orients the edges first, so later turns can mostly use R, U and L.',
      ),
      question(
        'Do you need Roux or ZBLL to become fast?',
        'No. Many fast cubers use CFOP alone',
        [
          'Yes, nobody gets fast without them',
          'Yes, but only ZBLL',
          'No, because speed does not matter',
        ],
        'These are options for later. CFOP is enough to get fast.',
      ),
    ],
  },
];
