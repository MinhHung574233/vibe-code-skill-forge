import { question } from '@/features/learning/domain/learning';
import { invertAlgorithm } from '../../domain/cube';
import { METHOD, triggerTimes } from '../beginnerMethod';
import type { Chapter } from '../types';

/**
 * Newbie and beginner-method chapters (layer by layer, white cross on the bottom). Every
 * algorithm and every claim here is replayed on the cube simulator in beginner.test.ts. The
 * cube is held white on the bottom, yellow on top, green in front.
 */

/** A top layer with the yellow cross missing: an L shape, a line, a dot (all proven in tests). */
export const TOP_CROSS_L = METHOD.topCross; // applied to a solved cube: an L at the back-left
export const TOP_CROSS_LINE = invertAlgorithm(METHOD.topCross); // a line from left to right
export const TOP_CROSS_DOT = "F U R U' R' F' U F R U R' U' F'";
/** What the procedure for the dot does, step by step (holds written as y turns). */
export const TOP_CROSS_DOT_SOLUTION = "F R U R' U' F' y2 F R U R' U' F' F R U R' U' F'";

/** A last layer that needs every step, and the moves that solve it with this method. */
export const LAST_LAYER_DEMO_SETUP = "U F R U R' U' F' R U R' U R U2 R' U2 R U' L' U R' U' L U'";
export const LAST_LAYER_DEMO_SOLUTION =
  "F R U R' U' F' U2 y2 R U R' U R U2 R' U y' U R U' L' U R' U' L R' D' R D R' D' R D U U R' D' R D R' D' R D R' D' R D R' D' R D U U";

/** Three corners twisted in place: the twist algorithm, twice per corner. */
export const CORNER_TWIST_DEMO_SOLUTION = `${METHOD.cornerTwist} ${METHOD.cornerTwist} U ${METHOD.cornerTwist} ${METHOD.cornerTwist} U ${METHOD.cornerTwist} ${METHOD.cornerTwist} U U`;

/** A short scramble to undo with the lab, and the moves that undo it. */
export const PRACTICE_SCRAMBLE = "R U F' L D2 B";

const meetTheCube: Chapter = {
  id: 'rubik-meet-the-cube',
  title: 'Meet the cube',
  summary: 'Centres, edges and corners, and how the colours are laid out.',
  minutes: 5,
  level: 'newbie',
  blocks: [
    {
      kind: 'p',
      text: 'A Rubik cube looks hard, but it follows a few simple rules. In this chapter you only look. Nothing to memorise yet.',
    },
    {
      kind: 'cube',
      setup: '',
      caption:
        'A solved cube. Every face is one colour. Here yellow is on top and green is in front. Use the buttons to look at it from another side.',
    },
    {
      kind: 'p',
      text: 'Every face has a square in the middle. It is called the centre. Centres never move to another place. They only spin on the spot. So the centre tells you the colour of its face: the yellow centre is the yellow face, always.',
    },
    {
      kind: 'list',
      items: [
        '6 centres, one colour each. They never change places.',
        '12 edges, two colours each. They sit between two centres.',
        '8 corners, three colours each. They sit where three faces meet.',
      ],
    },
    {
      kind: 'p',
      text: 'You never move a single piece by hand. You turn a whole face, nine squares at once. A turn moves four edges and four corners, and leaves the centres where they are.',
    },
    {
      kind: 'cube',
      setup: 'R',
      caption:
        'The right face was turned once. Look at the six centres: none of them moved. Only edges and corners from that face changed places.',
    },
    {
      kind: 'list',
      items: ['Yellow is opposite white.', 'Green is opposite blue.', 'Red is opposite orange.'],
    },
    {
      kind: 'tip',
      text: 'Hold the cube with yellow on top and green facing you. All pictures in this course are drawn that way. If your cube has other colours, the pairs of opposite colours are still the same on most cubes. Check yours.',
    },
  ],
  quiz: [
    question(
      'Which pieces never move to another place when you turn faces?',
      'The six centres',
      ['The twelve edges', 'The eight corners', 'The yellow pieces'],
      'Centres only spin on the spot, so they always show the colour of their face.',
    ),
    question(
      'How many corner pieces does a Rubik cube have?',
      '8 corners',
      ['6 corners', '12 corners', '20 corners'],
      'There are 8 corners with three colours each, 12 edges with two colours each, and 6 centres.',
    ),
    question(
      'On a standard cube, which colour is opposite white?',
      'Yellow',
      ['Green', 'Red', 'Blue'],
      'White is opposite yellow, green is opposite blue, and red is opposite orange.',
    ),
  ],
};

const readingSymbols: Chapter = {
  id: 'rubik-symbols',
  title: 'Reading the symbols',
  summary: 'What R, U, F and the marks after them mean.',
  minutes: 10,
  level: 'newbie',
  blocks: [
    {
      kind: 'p',
      text: 'Cubers write moves as letters, so a whole solution fits on one line. Once you can read them you can follow any guide in the world. A letter means: turn that face a quarter turn clockwise, as if you look straight at that face. Clockwise is the way the hands of a clock go.',
    },
    {
      kind: 'list',
      items: [
        'R is the Right face.',
        'L is the Left face.',
        'U is the Up face, the top.',
        'D is the Down face, the bottom.',
        'F is the Front face, the one facing you.',
        'B is the Back face, the one behind.',
      ],
    },
    {
      kind: 'moves',
      moves: 'R L U D F B',
      caption: 'Six moves. Tap each one to see what it does.',
    },
    {
      kind: 'p',
      text: "A tick after the letter, like R', means the other way round: counter-clockwise. Say it R prime. A 2 after the letter, like R2, means a half turn, two quarter turns. It does not matter which way you turn for a half turn.",
    },
    {
      kind: 'moves',
      moves: "R R' R2 U U' U2",
      caption: 'The same face three ways, then again for the top. Tap to compare.',
    },
    {
      kind: 'cube',
      setup: '',
      alg: "R U R' U'",
      caption:
        "A list of moves is read from left to right, one after the other. Press Next to follow R U R' U' on the cube.",
    },
    {
      kind: 'try',
      setup: 'R',
      goal: 'solved',
      prompt:
        'Someone turned the right face once (R). Undo it with one move so the cube is solved again.',
      hint: 'To undo a clockwise turn, turn the same face the other way round.',
      solution: "R'",
    },
    {
      kind: 'try',
      setup: 'R U',
      goal: 'solved',
      prompt: 'The moves R and then U were done. Undo both. You have to undo the last move first.',
      hint: 'Think of taking off socks and shoes: the last thing you did comes off first.',
      solution: "U' R'",
    },
  ],
  quiz: [
    question(
      'What does the letter F stand for in cube moves?',
      'The front face, the one facing you',
      ['The face you turned first', 'The face with the fewest colours', 'The fastest move'],
      'F is the Front face. The other letters are R, L, U, D and B for right, left, up, down and back.',
    ),
    question(
      "What does R' (R with a tick) mean?",
      'Turn the right face a quarter turn counter-clockwise',
      [
        'Turn the right face a quarter turn clockwise',
        'Turn the right face twice',
        'Turn the whole cube to the right',
      ],
      'The tick means the opposite direction: counter-clockwise, as if you look straight at the face.',
    ),
    question(
      'You see U2 in a list of moves. What do you do?',
      'Turn the top face a half turn',
      [
        'Turn the top face a quarter turn counter-clockwise',
        'Turn the top and the bottom face together',
        'Turn the top face three times',
      ],
      'A 2 means two quarter turns, which is a half turn. The direction does not matter.',
    ),
  ],
};

const whiteCross: Chapter = {
  id: 'rubik-cross',
  title: 'The first layer: a white cross',
  summary: 'The daisy method: make a daisy, then drop it into a white cross.',
  minutes: 12,
  level: 'beginner',
  blocks: [
    {
      kind: 'p',
      text: 'We solve the cube one layer at a time, starting at the bottom, which is white. First we make a white cross. Each white edge must also match the centre next to it. A white cross with wrong side colours is not a cross yet.',
    },
    {
      kind: 'p',
      text: 'Step one is the daisy. Bring the four white edge pieces to the top layer, around the yellow centre, with the white squares facing up. They look like the petals of a flower.',
    },
    {
      kind: 'list',
      items: [
        'A white edge at the bottom with white facing down: turn its face a half turn (for example F2). It jumps to the top with white up. If that top spot is already a petal, turn U first to make room.',
        "A white edge in the middle layer: turn the face that carries it up. White on the front square of the front-right edge: turn R. White on the right square: turn F counter-clockwise (F').",
        'A white edge in the top layer with white on its side: turn that face once (for example F) to drop it into the middle layer, then use the rule above.',
      ],
    },
    {
      kind: 'try',
      setup: 'F2 R2',
      goal: 'daisy',
      prompt:
        'Two petals are already in the daisy. Lift the other two white edges to finish the daisy: four white edges around the yellow centre, white facing up.',
      hint: 'The two white edges still at the bottom are at the back and the left. Use half turns.',
      solution: 'B2 L2',
    },
    {
      kind: 'p',
      text: 'Step two: turn the top layer (U) until one petal has its side colour matching the centre below it. Then turn that face a half turn. The white edge drops to the bottom and becomes part of the cross. Do the same for the other three petals.',
    },
    {
      kind: 'cube',
      setup: 'F2 R2 B2 L2',
      alg: 'F2 R2 B2 L2',
      caption:
        'A daisy turning into a cross, one half turn at a time. Here the rest of the cube happens to be solved too. On your cube the other pieces will still be mixed up.',
    },
    {
      kind: 'try',
      setup: 'F2 R2 B2 L2 U',
      goal: 'cross-on-bottom',
      prompt:
        'A daisy with the top layer turned a little. Make the white cross on the bottom with all four side colours matching.',
      hint: 'Turn U until the petals match their centres, then half-turn each of the four side faces.',
      solution: "U' F2 R2 B2 L2",
    },
    {
      kind: 'tip',
      text: 'Check your cross: look at the side of each white edge. Its second colour must match the centre of that side. If two are swapped, turn the top layer, then bring the swapped petals back up and drop them in the right places.',
    },
  ],
  quiz: [
    question(
      'In the daisy method, where do the four white edges go first?',
      'Around the yellow centre on top, with white facing up',
      [
        'Around the white centre at the bottom',
        'On the front face only',
        'Next to the corners in the middle layer',
      ],
      'The daisy puts the white edges on the top layer around the yellow centre. Later you drop them down to make the cross.',
    ),
    question(
      'A white petal has green on its front side and the front centre is green. What do you do?',
      'Turn the front face a half turn so the edge drops to the bottom',
      [
        'Turn the front face a quarter turn clockwise',
        'Turn the whole cube upside down',
        'Leave it and turn the back face',
      ],
      'A half turn of the front face moves the edge from the top to the bottom with white down, and green still matches.',
    ),
    question(
      'Why must the side colour of each white edge match its centre?',
      'Otherwise the cross is in the wrong place and the next steps will not work',
      ['It is only for looks', 'So the cube is easier to turn', 'Because white edges are heavier'],
      'The corners and other layers are built around the cross. If a side colour is wrong, everything built on it is wrong.',
    ),
  ],
};

const whiteCorners: Chapter = {
  id: 'rubik-corners',
  title: 'First layer corners',
  summary: "Four white corners with a short move you repeat: R U R' U'.",
  minutes: 12,
  level: 'beginner',
  blocks: [
    {
      kind: 'p',
      text: 'Now finish the bottom layer with the four white corners. Each white corner has two more colours. It belongs in the bottom slot between the two centres that have those colours. A white, green and orange corner goes between the green and the orange centre.',
    },
    {
      kind: 'p',
      text: 'Find a white corner in the top layer. Turn U until it is directly above its slot, in the top front-right position. Then use the trigger. It is just four moves, and you repeat it until the corner drops into place.',
    },
    {
      kind: 'moves',
      moves: METHOD.trigger,
      caption: 'The trigger. Tap the moves to remember what each one does.',
    },
    {
      kind: 'list',
      items: [
        'White square facing right: use the trigger 1 time.',
        'White square facing up: use the trigger 3 times.',
        'White square facing front: use the trigger 5 times.',
        'Stop when the corner is in its slot with white on the bottom. Do not stop early.',
      ],
    },
    {
      kind: 'cube',
      setup: invertAlgorithm(triggerTimes(3)),
      alg: triggerTimes(3),
      caption:
        'The white square faces up, so the trigger is used 3 times. Press Next to watch the corner come down.',
    },
    {
      kind: 'p',
      text: 'A white corner that is already in the bottom layer but in the wrong place or twisted? Put it in the bottom front-right slot and use the trigger once. It pops up into the top layer. Then bring it above its own slot and continue as before. During the trigger the cross may wobble, but it always comes back.',
    },
    {
      kind: 'try',
      setup: invertAlgorithm(METHOD.trigger),
      goal: 'first-layer-solved',
      prompt:
        'The white, green and orange corner is above its slot with the white square facing right. Use the trigger to finish the whole bottom layer.',
      hint: "The trigger is R U R' U'. White facing right means once.",
      solution: METHOD.trigger,
    },
    {
      kind: 'tip',
      text: 'Do the corners one at a time. Each time, turn U first so the corner you want is above its own slot. Never use the trigger when the corner is above the wrong slot.',
    },
  ],
  quiz: [
    question(
      "You repeat R U R' U' until a white corner drops in. What is that short move called here?",
      'The trigger',
      ['The cross', 'The daisy', 'The slice'],
      "R U R' U' is the trigger. You repeat it until the corner sits in its slot with white on the bottom.",
    ),
    question(
      'A white corner is above its slot with the white square facing right. How often do you use the trigger?',
      'One time',
      ['Three times', 'Five times', 'Zero times'],
      'White facing right needs the trigger once. White facing up needs it three times, and white facing front five times.',
    ),
    question(
      'A white corner is in the bottom layer, but twisted. What do you do?',
      'Put it in the bottom front-right slot and use the trigger once to lift it up, then insert it again',
      [
        'Leave it, it is fine',
        'Turn the whole cube and start again',
        'Use the trigger five times in the top layer',
      ],
      'One trigger pops the corner into the top layer, so you can put it in the right way round.',
    ),
  ],
};

const secondLayer: Chapter = {
  id: 'rubik-second-layer',
  title: 'The middle layer',
  summary: 'Four edges, two mirror-image algorithms: go right or go left.',
  minutes: 12,
  level: 'beginner',
  blocks: [
    {
      kind: 'p',
      text: 'The bottom layer is done. Keep white at the bottom. Now place the four edges of the middle layer. Look in the top layer for an edge that has no yellow square. Edges with yellow belong to the top layer. Leave them.',
    },
    {
      kind: 'p',
      text: 'Turn U until the front colour of that edge matches the front centre. Then look at the colour on top. If it matches the right centre, the edge goes to the right. If it matches the left centre, it goes to the left.',
    },
    {
      kind: 'moves',
      moves: METHOD.secondRight,
      caption: 'Edge goes to the right.',
    },
    {
      kind: 'cube',
      setup: invertAlgorithm(METHOD.secondRight),
      alg: METHOD.secondRight,
      caption:
        'The edge on the top front has green in front and orange on top. Orange is the right centre, so it goes right. Press Next to follow the moves.',
    },
    {
      kind: 'moves',
      moves: METHOD.secondLeft,
      caption: 'Edge goes to the left. It is the mirror image of the first one.',
    },
    {
      kind: 'p',
      text: 'An edge is stuck in the middle layer but in the wrong place or flipped? Use the algorithm for that slot once, with the slot at the front. The edge pops out to the top layer. Then insert it the right way.',
    },
    {
      kind: 'try',
      setup: invertAlgorithm(METHOD.secondLeft),
      goal: 'f2l-solved',
      prompt:
        'The edge on the top front has green in front and red on top. Red is the left centre. Put it into the middle layer so the two bottom layers are solved.',
      hint: "Edge goes to the left: U' L' U L U F U' F'",
      solution: METHOD.secondLeft,
    },
    {
      kind: 'tip',
      text: 'The moves look long, but they are two halves. One half moves the edge out of the way and the other half drops it in. Say them out loud while you turn.',
    },
  ],
  quiz: [
    question(
      'Which edges do you place in this step?',
      'The four edges of the middle layer, the ones with no yellow',
      ['The four white edges', 'All the edges with yellow', 'The four corners'],
      'The middle layer holds four edges. Edges with a yellow square belong to the top layer and wait for later.',
    ),
    question(
      'An edge has green in front and orange on top. Green is the front centre and orange is the right centre. Which way does it go?',
      'To the right',
      ['To the left', 'It stays on top', 'To the back'],
      'The top colour tells the side. Orange is the right centre, so the edge goes to the right.',
    ),
    question(
      'An edge in the top layer has a yellow square. Can you use it in the middle layer?',
      'No, edges with yellow belong to the top layer',
      ['Yes, always', 'Yes, but only on the back', 'Only after turning the cube upside down'],
      'The middle layer has no yellow at all, so an edge with yellow can not go there.',
    ),
  ],
};

const topCross: Chapter = {
  id: 'rubik-top-cross',
  title: 'The yellow cross',
  summary: "One algorithm, F R U R' U' F', for the dot, the L and the line.",
  minutes: 10,
  level: 'beginner',
  blocks: [
    {
      kind: 'p',
      text: 'Two layers are done. Now the top layer. First we want a yellow cross on top. Only the four yellow edges matter now. The corners and the side colours can wait. Look at the yellow squares on top. You will see one of three shapes: a dot, an L, or a line.',
    },
    {
      kind: 'moves',
      moves: METHOD.topCross,
      caption: 'The only algorithm you need for this step.',
    },
    {
      kind: 'cube',
      setup: TOP_CROSS_LINE,
      alg: METHOD.topCross,
      caption:
        'A line, held from left to right. One time through the algorithm makes the yellow cross.',
    },
    {
      kind: 'cube',
      setup: TOP_CROSS_L,
      alg: METHOD.topCross,
      caption:
        'An L shape, held so its two yellow edges point to the back and to the left. One time makes a line. Then the line goes through the algorithm again.',
    },
    {
      kind: 'cube',
      setup: TOP_CROSS_DOT,
      alg: TOP_CROSS_DOT_SOLUTION,
      caption:
        'A dot. The algorithm once gives an L. Turn the whole cube half a turn (y2) so the L points back and left, then use it twice more.',
    },
    {
      kind: 'try',
      setup: TOP_CROSS_L,
      goal: 'top-cross',
      prompt: 'The yellow edges make an L at the back and the left. Make the yellow cross on top.',
      hint: 'Use the algorithm once to get a line from left to right, then once more.',
      solution: `${METHOD.topCross} ${METHOD.topCross}`,
    },
    {
      kind: 'tip',
      text: 'Hold rules. L: the two yellow edges point to the back and the left. Line: left to right. Dot: use the algorithm once, anywhere. If you are not sure, turn the whole cube until the picture matches.',
    },
  ],
  quiz: [
    question(
      'Which algorithm makes the yellow cross?',
      "F R U R' U' F'",
      ["R U R' U'", "R' D' R D", "U R U' L' U R' U' L"],
      "F R U R' U' F' turns a dot into an L, an L into a line, and a line into a cross.",
    ),
    question(
      'You see an L shape of yellow edges. How do you hold the cube?',
      'With the yellow edges pointing to the back and to the left',
      [
        'With the yellow edges pointing to the front and the right',
        'Upside down',
        'It does not matter at all',
      ],
      'With the L at the back and left, one time through the algorithm makes a line from left to right.',
    ),
    question(
      'You see only a yellow dot on top. What do you do first?',
      'Use the algorithm once and look again',
      [
        'Turn the top layer until it becomes a cross',
        'Take the cube apart',
        'Use the corner trigger',
      ],
      'The algorithm turns the dot into an L. Then you hold the L the right way and carry on.',
    ),
  ],
};

const topFinish: Chapter = {
  id: 'rubik-top-finish',
  title: 'Finish the top layer',
  summary: 'Place the edges, place the corners, then twist the corners.',
  minutes: 15,
  level: 'beginner',
  blocks: [
    {
      kind: 'p',
      text: 'You have the yellow cross. Three small steps finish the cube. First, put the top edges in their places so their side colours match the centres. Second, put the top corners in their places. Third, twist the corners so yellow faces up.',
    },
    {
      kind: 'p',
      text: "Step 1, edges. Turn U until at least two edges match the centres beside them. If the two matching edges are next to each other, hold them at the back and the right. If they are opposite, you can hold the cube any way. Then use: R U R' U R U2 R' U. Look again and repeat if needed.",
    },
    {
      kind: 'cube',
      setup: invertAlgorithm(METHOD.edgeSwap),
      alg: METHOD.edgeSwap,
      caption:
        'The front and left edges are swapped. The algorithm swaps them back. The other two stay.',
    },
    {
      kind: 'p',
      text: "Step 2, corners. A corner is in the right place when its three colours match the three centres around it, even if it is twisted. Find such a corner and hold it at the top front-right. Use: U R U' L' U R' U' L. Three corners move and that corner stays. Repeat until all four are in place. If none is in place, use it once from anywhere.",
    },
    {
      kind: 'cube',
      setup: invertAlgorithm(METHOD.cornerCycle),
      alg: METHOD.cornerCycle,
      caption: 'Three corners change places and the corner at the front-right stays where it is.',
    },
    {
      kind: 'p',
      text: "Step 3, twist. Hold a corner that is not yellow on top at the top front-right. Repeat R' D' R D until yellow faces up: 2 times if yellow faces right, 4 times if yellow faces front. Then turn only U to bring the next corner there and repeat. Do not turn the cube. The bottom layers will look broken while you work. They come back after the last corner.",
    },
    {
      kind: 'cube',
      setup: invertAlgorithm(CORNER_TWIST_DEMO_SOLUTION),
      alg: CORNER_TWIST_DEMO_SOLUTION,
      caption:
        "Three corners twisted. Each one gets R' D' R D twice, then a turn of the top layer. After the last one the whole cube is solved.",
    },
    {
      kind: 'try',
      setup: invertAlgorithm(METHOD.cornerCycle),
      goal: 'solved',
      prompt:
        'Three corners are in the wrong places and the corner at the front-right is right. Put them back to solve the cube.',
      hint: "Hold the right corner at the front-right and use U R U' L' U R' U' L.",
      solution: METHOD.cornerCycle,
    },
  ],
  quiz: [
    question(
      'When you place the top corners, which corner do you hold at the top front-right?',
      'One that is already in the right place, even if it is twisted',
      [
        'A corner with yellow on the side',
        'Any corner at all',
        'A corner that is in the wrong place',
      ],
      'The algorithm moves three corners and keeps the fourth where it is. So the one you hold must already be right.',
    ),
    question(
      "While you repeat R' D' R D on the corners, the bottom layers look broken. What do you do?",
      'Keep going and only turn the top layer between corners',
      [
        'Stop and start the whole cube again',
        'Turn the whole cube upside down',
        'Use the middle layer algorithm',
      ],
      'The bottom pieces come back into place after the last corner is twisted. If you turn the cube you lose track.',
    ),
    question(
      "Yellow faces right on the corner at the top front-right. How many times do you repeat R' D' R D?",
      '2 times',
      ['1 time', '3 times', '5 times'],
      'Yellow facing right needs the move twice. Yellow facing front needs it four times.',
    ),
  ],
};

const fullSolve: Chapter = {
  id: 'rubik-full-solve',
  title: 'Solve it from start to end',
  summary: 'The whole method in order, common mistakes, and how to practise.',
  minutes: 12,
  level: 'beginner',
  blocks: [
    {
      kind: 'list',
      items: [
        '1. Daisy: four white edges around the yellow centre.',
        '2. White cross: drop the petals so the side colours match.',
        "3. White corners: repeat R U R' U' for each one.",
        '4. Middle layer: four edges, to the right or to the left.',
        "5. Yellow cross: F R U R' U' F'.",
        "6. Top edges: R U R' U R U2 R' U.",
        "7. Top corners in place: U R U' L' U R' U' L.",
        "8. Top corners twisted: repeat R' D' R D.",
      ],
    },
    {
      kind: 'cube',
      setup: LAST_LAYER_DEMO_SETUP,
      alg: LAST_LAYER_DEMO_SOLUTION,
      caption:
        'The last four steps on one cube, from a messy top layer to solved. The y moves only turn the whole cube in your hands.',
    },
    {
      kind: 'list',
      items: [
        'Mixing up clockwise and counter-clockwise. If a step goes wrong, undo it with the lab and try again.',
        'Making a cross whose side colours do not match the centres.',
        'Using a corner or edge algorithm without holding the cube the way the picture shows.',
        'Giving up halfway: twisting corners looks like a mess before it works.',
      ],
    },
    {
      kind: 'try',
      setup: PRACTICE_SCRAMBLE,
      goal: 'solved',
      prompt:
        'A short scramble of six moves. Solve it with the lab. Undo the moves from the last one back to the first, or use the method if you prefer.',
      hint: "The last move was B. Undo it with B', then D2, and so on.",
      solution: invertAlgorithm(PRACTICE_SCRAMBLE),
    },
    {
      kind: 'p',
      text: 'How to practise this method. First solve with this course open. Next solve with only the list of eight steps. Then solve five cubes in a row without help. Use the scramble on the Rubik home screen, and the timer when you feel ready.',
    },
    {
      kind: 'list',
      items: [
        'The first solve with a guide: from about 20 minutes to an hour is normal.',
        'After a few days of practice: often 3 to 5 minutes.',
        'After a few weeks: often 1 to 2 minutes. This method then slows down because it uses many moves.',
        'To go much faster you change to a method with fewer moves. The next chapters teach it.',
      ],
    },
    {
      kind: 'tip',
      text: 'Write the algorithms on a card and keep it next to your real cube. Turn the real cube and the lab together. Short sessions every day beat one long session.',
    },
  ],
  quiz: [
    question(
      'What is the correct order of the beginner method?',
      'Daisy, white cross, white corners, middle layer, yellow cross, top edges, top corners, twist corners',
      [
        'White corners, daisy, yellow cross, middle layer, white cross, twist corners, top edges, top corners',
        'Yellow cross, daisy, white cross, middle layer, top corners, white corners, top edges, twist corners',
        'Middle layer, white corners, daisy, white cross, twist corners, yellow cross, top edges, top corners',
      ],
      'Each step builds on the one before. The bottom layers come first, then the yellow cross, then the top edges and corners.',
    ),
    question(
      'You just learned the whole method. What is the best way to make it stick?',
      'Solve again and again, first with the guide, then with only the list, then with nothing',
      [
        'Read the chapters once more and never touch the cube',
        'Solve one cube very slowly and stop',
        'Skip steps you find boring',
      ],
      'You learn by doing. Short sessions every day, and less help each time, give the best result.',
    ),
    question(
      'You use the beginner method for a few weeks. How can you go faster after that?',
      'Learn a method with fewer moves, like the one in the next chapters',
      ['Turn the cube harder', 'Skip the middle layer', 'Only practise the corners'],
      'The beginner method is clear but long. Faster methods need fewer moves and more algorithms.',
    ),
  ],
};

/** Newbie and beginner-method chapters (written by the course-lab work). */
export const BEGINNER_CHAPTERS: readonly Chapter[] = [
  meetTheCube,
  readingSymbols,
  whiteCross,
  whiteCorners,
  secondLayer,
  topCross,
  topFinish,
  fullSolve,
];
