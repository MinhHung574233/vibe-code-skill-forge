import { parseAlgorithm, type Move } from '../domain/cube';

const suffix = (amount: Move['amount']) => (amount === 1 ? '' : amount === 2 ? '2' : "'");

/**
 * Joins move strings into one and merges neighbouring turns of the same face (`U U` becomes
 * `U2`, `U U'` disappears), so a setup that ends where the next part begins reads naturally.
 * The merged text does exactly the same to a cube as the pieces did one after another.
 */
export function joinMoves(...parts: readonly string[]): string {
  const out: Move[] = [];
  for (const part of parts) {
    const moves = parseAlgorithm(part);
    if (!moves) throw new Error(`Cannot parse moves: ${part}`);
    for (const move of moves) {
      const top = out.at(-1);
      if (top && top.name === move.name) {
        // Only quarter-turn counts matter: 1 + 1 = 2, 1 + (-1) = 0, 2 + 2 = 0, 2 + 1 = -1.
        const total = (((top.amount + move.amount) % 4) + 4) % 4;
        out.pop();
        if (total !== 0)
          out.push({ name: move.name, amount: total === 1 ? 1 : total === 2 ? 2 : -1 });
      } else out.push(move);
    }
  }
  return out.map((m) => m.name + suffix(m.amount)).join(' ');
}

/** The moves as chips need them: a list of tokens such as `R`, `U'`, `F2`. */
export function moveTokens(text: string): string[] {
  const moves = parseAlgorithm(text);
  return moves ? moves.map((m) => m.name + suffix(m.amount)) : [];
}
