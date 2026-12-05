import { t } from '@/i18n/core';
import { faceColors, isSolved, type Cube, type Face } from '../domain/cube';
import { checkGoal, GOALS, STAGES } from './goals';
import { colorName } from './palette';
import { faceName } from './notation';

const FACE_ORDER: readonly Face[] = ['U', 'F', 'R', 'B', 'L', 'D'];

/** Faces that show a single colour right now, with that colour. */
export function solidFaces(cube: Cube): { face: Face; color: Face }[] {
  const out: { face: Face; color: Face }[] = [];
  for (const face of FACE_ORDER) {
    const colors = faceColors(cube, face);
    const first = colors[0] as Face;
    if (colors.every((c) => c === first)) out.push({ face, color: first });
  }
  return out;
}

/** The solving stages (white cross, first layer, …) that this cube already reaches. */
export function stagesDone(cube: Cube): string[] {
  return STAGES.filter((id) => checkGoal(id, cube));
}

/**
 * A text description of the cube for screen readers (and anyone who prefers words): which
 * faces are one solid colour, and how far through the solving stages it is.
 */
export function describeCube(cube: Cube): string {
  if (isSolved(cube)) return t('The cube is solved. Every face is one solid colour.');
  const solid = solidFaces(cube);
  const parts: string[] = [];
  if (solid.length === 0) {
    parts.push(t('No face is one solid colour yet.'));
  } else {
    parts.push(
      t('Faces that are one solid colour: {faces}.', {
        faces: solid.map((s) => `${faceName(s.face)} (${colorName(s.color)})`).join(', '),
      }),
    );
  }
  const stages = stagesDone(cube);
  if (stages.length > 0) {
    parts.push(
      t('Done so far: {stages}.', {
        stages: stages.map((id) => t((GOALS[id] as { label: string }).label)).join(', '),
      }),
    );
  }
  return parts.join(' ');
}
