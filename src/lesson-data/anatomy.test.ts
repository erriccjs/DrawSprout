import { describe, expect, it } from 'vitest';
import { CATEGORY_LESSONS } from '../categories/library';
import { NUSANTARA_LESSONS } from '../packs/nusantara/lessons';
import {
  ANATOMY,
  coveredBy,
  INSIDE_SLOP,
  JOIN_GAP,
  partsMeet,
  shapePoints,
} from './anatomy';
import { BUNDLED_LESSONS } from './index';
import { auditLesson, cleanLessonOutlines } from './outline-crossings';
import type { LessonPackage } from './schema';

const lessons = new Map<string, LessonPackage>([
  ...CATEGORY_LESSONS.map((entry) => [entry.lesson.id, entry.lesson] as const),
  ...BUNDLED_LESSONS.map((lesson) => [lesson.id, lesson] as const),
  ...NUSANTARA_LESSONS.map((lesson) => [lesson.id, lesson] as const),
]);

describe('lesson parts stay attached', () => {
  it('keeps every declared mark inside its parent and every declared joint touching', () => {
    const problems: string[] = [];
    for (const [id, rules] of Object.entries(ANATOMY)) {
      const lesson = lessons.get(id);
      if (!lesson) {
        problems.push(`${id} is not a shipped lesson`);
        continue;
      }
      const playable = cleanLessonOutlines(lesson);
      expect(auditLesson(playable).filter((issue) => issue.kind === 'crossing'), id).toEqual([]);
      for (const rule of rules.inside) {
        const parents = rule.parents.map((parent) => shapePoints(playable, parent));
        if (parents.some((points) => points === null)) {
          problems.push(`${id} missing parent ${rule.parents.join(',')}`);
          continue;
        }
        for (const mark of rule.marks) {
          const points = shapePoints(playable, mark);
          if (!points) {
            problems.push(`${id} missing mark ${mark}`);
            continue;
          }
          const share = coveredBy(points, parents.filter((item): item is NonNullable<typeof item> => item !== null), INSIDE_SLOP);
          if (share < 0.85) problems.push(`${id} ${mark} only ${(share * 100).toFixed(0)}% inside ${rule.parents.join('+')}`);
        }
      }
      for (const [left, right] of rules.joins) {
        const a = shapePoints(playable, left);
        const b = shapePoints(playable, right);
        if (!a || !b) {
          problems.push(`${id} missing joint ${left}-${right}`);
          continue;
        }
        if (!partsMeet(a, b, JOIN_GAP)) problems.push(`${id} ${left} does not meet ${right}`);
      }
    }
    expect(problems).toEqual([]);
  });
});
