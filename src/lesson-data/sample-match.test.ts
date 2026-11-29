/**
 * The sample a child sees is the colour steps, not a second drawing.
 *
 * The finished preview, the step example, and a doodle built from a photo all
 * fill the same regions with the same colours the steps name.
 */

import { describe, expect, it } from 'vitest';
import { CATEGORY_LESSONS } from '../categories/library';
import { buildDoodleLesson } from '../doodle/steps';
import type { RgbaImage } from '../photo/png';
import { NUSANTARA_LESSONS } from '../packs/nusantara/lessons';
import { BUNDLED_LESSONS } from './index';
import { auditLesson, cleanLessonOutlines } from './outline-crossings';
import type { LessonPackage } from './schema';
import { colourStepFills, finishedSample } from './step-preview';

const shipped: readonly LessonPackage[] = [
  ...CATEGORY_LESSONS.map((entry) => entry.lesson),
  ...BUNDLED_LESSONS,
  ...NUSANTARA_LESSONS,
];

describe('the sample matches the colour steps', () => {
  it('paints every shipped lesson from the colour steps alone', () => {
    for (const lesson of shipped) {
      expect(sampleMatchesSteps(cleanLessonOutlines(lesson)), lesson.id).toBe(true);
    }
  });

  it('stops an earlier outline at a shape drawn in front of it', () => {
    for (const lesson of shipped) {
      const playable = cleanLessonOutlines(lesson);
      const crossings = auditLesson(playable).filter((issue) => issue.kind === 'crossing');
      expect(crossings, lesson.id).toEqual([]);
      for (const step of playable.steps) {
        for (const guide of step.guidePaths) {
          if (guide.role !== 'final-outline') continue;
          expect(guide.d.trim().length, `${lesson.id}:${guide.id}`).toBeGreaterThan(4);
        }
      }
    }
  });

  it('paints a doodle from the colours of its own steps', () => {
    const lesson = buildDoodleLesson(ringDoodle(), ringPhoto());
    expect(sampleMatchesSteps(cleanLessonOutlines(lesson))).toBe(true);
    expect(lesson.steps.filter((step) => step.phase === 'color').length).toBeGreaterThan(0);
  });
});

function sampleMatchesSteps(lesson: LessonPackage): boolean {
  const sample = finishedSample(lesson);
  const fills = colourStepFills(lesson, lesson.steps.length - 1);
  if (sample.fills.length !== fills.length) return false;
  const coloured = new Map<string, string>();
  for (const step of lesson.steps) {
    if (step.phase !== 'color') continue;
    const seen = new Set<string>();
    for (const id of step.colorRegionIds) {
      if (seen.has(id)) return false;
      seen.add(id);
      const region = lesson.colorRegions.find((item) => item.id === id);
      if (!region) return false;
      if (region.suggestedColor.toLowerCase() !== step.toolPreset.color.toLowerCase()) return false;
      if (coloured.has(id)) return false;
      coloured.set(id, step.toolPreset.color.toLowerCase());
    }
  }
  if (coloured.size !== lesson.colorRegions.length) return false;
  return sample.fills.every((fill, index) => {
    const expected = fills[index];
    return expected !== undefined
      && fill.id === expected.id
      && fill.d === expected.d
      && fill.fill === expected.fill
      && fill.fill !== 'paper';
  });
}

function ringDoodle(): RgbaImage {
  const image = blank(160, 160);
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      const distance = Math.hypot(x - 80, y - 80);
      if (distance <= 58 && distance >= 52) paint(image, x, y, 0, 0, 0);
    }
  }
  return image;
}

function ringPhoto(): RgbaImage {
  const image = blank(160, 160);
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      const inside = Math.hypot(x - 80, y - 80) < 58;
      paint(image, x, y, inside ? 210 : 230, inside ? 50 : 236, inside ? 45 : 220);
    }
  }
  return image;
}

function blank(width: number, height: number): RgbaImage {
  const data = new Uint8Array(width * height * 4);
  data.fill(255);
  return { width, height, data };
}

function paint(image: RgbaImage, x: number, y: number, r: number, g: number, b: number): void {
  const offset = (y * image.width + x) * 4;
  image.data[offset] = r;
  image.data[offset + 1] = g;
  image.data[offset + 2] = b;
  image.data[offset + 3] = 255;
}
