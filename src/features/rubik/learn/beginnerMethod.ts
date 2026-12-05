/**
 * The algorithms of the beginner method, in one place so the chapters and the tests that prove
 * them use exactly the same text. The cube is held white on the bottom, yellow on top, green in
 * front. Every line here is replayed on the cube simulator in beginner.test.ts.
 */
export const METHOD = {
  /** The "trigger": repeated, it lifts and drops a corner into the first layer. */
  trigger: "R U R' U'",
  /** Edge from the top front to the front-right slot of the middle layer. */
  secondRight: "U R U' R' U' F' U F",
  /** Edge from the top front to the front-left slot of the middle layer. */
  secondLeft: "U' L' U L U F U' F'",
  /** Yellow cross on top: line, L shape and dot all use this one. */
  topCross: "F R U R' U' F'",
  /** Swaps the top front and top left edges (hold the right pair at back and right). */
  edgeSwap: "R U R' U R U2 R' U",
  /** Cycles three top corners and keeps the one at front-right where it is. */
  cornerCycle: "U R U' L' U R' U' L",
  /** Twists the corner at the top front-right; repeat 2 or 4 times. */
  cornerTwist: "R' D' R D",
} as const;

/** The trigger repeated `n` times, as one move string. */
export const triggerTimes = (n: number): string => Array(n).fill(METHOD.trigger).join(' ');
