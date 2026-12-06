/**
 * Which marks belong inside a part, and which parts have to meet.
 *
 * The finished sample is checked against this after the outline pass, so a
 * spot cannot drift off a neck and a head cannot float away from its body.
 */

import type { LessonPackage } from './schema';
import { flattenContours, type Point } from './outline-crossings';

export const JOIN_GAP = 12;
export const INSIDE_SLOP = 8;

export interface InsideRule {
  readonly marks: readonly string[];
  readonly parents: readonly string[];
}

export interface Anatomy {
  readonly inside: readonly InsideRule[];
  readonly joins: readonly (readonly [string, string])[];
}

export const ANATOMY: Readonly<Record<string, Anatomy>> = {
  giraffe: {
    inside: [
      { marks: ['spot-a', 'spot-b', 'spot-c', 'spot-d', 'spot-e', 'spot-f', 'spot-g'], parents: ['body', 'neck', 'head'] },
      { marks: ['eye', 'pupil'], parents: ['head'] },
    ],
    joins: [['body', 'neck'], ['neck', 'head'], ['body', 'leg-front'], ['body', 'leg-back'], ['body', 'tail'], ['head', 'ear-near']],
  },
  lion: {
    inside: [{ marks: ['eye', 'pupil'], parents: ['head'] }],
    joins: [['body', 'mane'], ['mane', 'head'], ['mane', 'ear-left'], ['mane', 'ear-right'], ['body', 'leg-front'], ['body', 'leg-back'], ['body', 'tail'], ['tail', 'tuft'], ['head', 'nose']],
  },
  duck: {
    inside: [{ marks: ['eye'], parents: ['head'] }],
    joins: [['body', 'head'], ['head', 'bill'], ['body', 'foot']],
  },
  dinosaur: {
    inside: [{ marks: ['eye'], parents: ['head'] }],
    joins: [['body', 'neck'], ['neck', 'head'], ['body', 'leg-front'], ['body', 'leg-back'], ['body', 'plate-a'], ['body', 'plate-b']],
  },
  rabbit: {
    inside: [{ marks: ['eye', 'nose'], parents: ['head'] }],
    joins: [['body', 'head'], ['head', 'ear-front'], ['body', 'paw-front'], ['body', 'paw-back']],
  },
  komodo: {
    inside: [
      { marks: ['eye'], parents: ['head'] },
      { marks: ['spot-a', 'spot-b', 'spot-c', 'spot-d', 'spot-e', 'spot-f'], parents: ['body'] },
    ],
    joins: [['body', 'head'], ['body', 'tail'], ['body', 'leg-1'], ['body', 'leg-2'], ['body', 'leg-3'], ['body', 'leg-4'], ['head', 'tongue']],
  },
  orangutan: {
    inside: [{ marks: ['eye-left', 'eye-right', 'face', 'muzzle'], parents: ['head'] }],
    joins: [['body', 'head'], ['body', 'arm-left'], ['body', 'arm-right'], ['body', 'leg-left'], ['body', 'leg-right'], ['head', 'tuft-mid'], ['head', 'tuft-left'], ['head', 'tuft-right']],
  },
  'ondel-ondel': {
    inside: [{ marks: ['eye-left', 'eye-right', 'pupil-left', 'moustache', 'band', 'red-band'], parents: ['head', 'sarong'] }],
    joins: [['sarong', 'collar'], ['collar', 'head'], ['head', 'crown'], ['sarong', 'arm-left'], ['sarong', 'arm-right']],
  },
  'perahu-pinisi': {
    joins: [['hull', 'mast'], ['hull', 'mast-fore'], ['mast', 'sail-main'], ['mast-fore', 'sail-front'], ['hull', 'bowsprit']],
    inside: [],
  },
  'rumah-gadang': {
    inside: [{ marks: ['door', 'window'], parents: ['walls'] }],
    joins: [['walls', 'roof']],
  },
  becak: {
    inside: [{ marks: ['seat'], parents: ['cabin'] }],
    joins: [['cabin', 'hood'], ['cabin', 'wheel-mid'], ['cabin', 'wheel-front'], ['fork', 'wheel-back'], ['post-mid', 'saddle'], ['handle', 'cabin']],
  },
  'batik-kawung': {
    inside: [{
      marks: ['a-n', 'a-e', 'a-s', 'a-w', 'a-seed', 'b-n', 'b-e', 'b-s', 'b-w', 'b-seed', 'c-n', 'c-e', 'c-s', 'c-w', 'c-seed', 'd-n', 'd-e', 'd-s', 'd-w', 'd-seed'],
      parents: ['frame'],
    }],
    joins: [],
  },
  character: {
    inside: [{ marks: ['iris-left', 'iris-right'], parents: ['face'] }],
    joins: [['neck', 'face'], ['neck', 'shirt']],
  },
  cat: {
    inside: [{ marks: ['eye-left', 'eye-right', 'nose'], parents: ['head'] }],
    joins: [['body', 'head'], ['head', 'ear-left'], ['body', 'paw-left']],
  },
  dog: {
    inside: [{ marks: ['eye'], parents: ['head'] }],
    joins: [['body', 'head'], ['head', 'snout'], ['body', 'leg-front']],
  },
  horse: {
    inside: [{ marks: ['eye'], parents: ['head'] }],
    joins: [['body', 'neck'], ['neck', 'head'], ['body', 'leg-front'], ['body', 'leg-back']],
  },
  cow: {
    inside: [{ marks: ['eye'], parents: ['head'] }],
    joins: [['body', 'head'], ['head', 'snout'], ['body', 'leg-front']],
  },
  elephant: {
    inside: [
      { marks: ['eye'], parents: ['head'] },
      { marks: ['inner-ear'], parents: ['ear'] },
    ],
    joins: [
      ['body', 'head'], ['head', 'trunk'], ['head', 'tusk'], ['head', 'ear'],
      ['body', 'leg-front'], ['body', 'leg-back'], ['body', 'leg-front-far'], ['body', 'leg-back-far'],
    ],
  },
  bird: {
    inside: [{ marks: ['eye'], parents: ['head'] }],
    joins: [['body', 'head'], ['head', 'beak'], ['body', 'tail']],
  },
  chicken: {
    inside: [{ marks: ['eye'], parents: ['head'] }],
    joins: [['body', 'head'], ['head', 'beak'], ['body', 'leg-front']],
  },
  fish: {
    joins: [['body', 'fin-top'], ['body', 'tail']],
    inside: [{ marks: ['eye'], parents: ['body'] }],
  },
  'house-front': {
    inside: [{ marks: ['door', 'window'], parents: ['walls'] }],
    joins: [['walls', 'roof'], ['roof', 'chimney']],
  },
  car: {
    inside: [{ marks: ['window'], parents: ['cabin', 'body'] }],
    joins: [['body', 'cabin'], ['body', 'wheel-left']],
  },
};

export function shapePoints(lesson: LessonPackage, id: string): Point[] | null {
  const region = lesson.colorRegions.find((item) => item.id === id);
  const guide = lesson.steps.flatMap((step) => step.guidePaths).find((path) => path.id === id);
  const d = region?.d ?? guide?.d;
  if (!d) return null;
  return flattenContours(d).flat();
}

export function pointInside(point: Point, polygon: readonly Point[]): boolean {
  let hit = false;
  for (let index = 0, previous = polygon.length - 1; index < polygon.length; previous = index, index += 1) {
    const start = polygon[previous];
    const end = polygon[index];
    if (!start || !end || (start.y > point.y) === (end.y > point.y)) continue;
    const span = end.y - start.y;
    if (span === 0) continue;
    const x = start.x + ((point.y - start.y) / span) * (end.x - start.x);
    if (x > point.x) hit = !hit;
  }
  return hit;
}

function distanceToSegment(point: Point, start: Point, end: Point): number {
  const abx = end.x - start.x;
  const aby = end.y - start.y;
  const length = abx * abx + aby * aby;
  const t = length === 0 ? 0 : Math.max(0, Math.min(1, ((point.x - start.x) * abx + (point.y - start.y) * aby) / length));
  return Math.hypot(point.x - (start.x + abx * t), point.y - (start.y + aby * t));
}

export function distanceBetween(left: readonly Point[], right: readonly Point[]): number {
  let best = Infinity;
  const segments = (points: readonly Point[]) => {
    const pairs: [Point, Point][] = [];
    for (let index = 0; index < points.length - 1; index += 1) {
      const start = points[index];
      const end = points[index + 1];
      if (start && end) pairs.push([start, end]);
    }
    return pairs;
  };
  for (const point of left) {
    for (const [start, end] of segments(right)) best = Math.min(best, distanceToSegment(point, start, end));
  }
  for (const point of right) {
    for (const [start, end] of segments(left)) best = Math.min(best, distanceToSegment(point, start, end));
  }
  return best;
}

export function coveredBy(mark: readonly Point[], parents: readonly (readonly Point[])[], slop: number): number {
  if (mark.length === 0) return 1;
  let inside = 0;
  for (const point of mark) {
    const hit = parents.some((parent) => parent.length > 2 && (
      pointInside(point, parent) || distanceBetween([point], parent) <= slop
    ));
    if (hit) inside += 1;
  }
  return inside / mark.length;
}

export function partsMeet(left: readonly Point[], right: readonly Point[], gap: number): boolean {
  if (distanceBetween(left, right) <= gap) return true;
  return left.some((point) => pointInside(point, right)) || right.some((point) => pointInside(point, left));
}
