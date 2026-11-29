/**
 * How a lesson step is drawn in the example.
 *
 * A how-to-draw page shows what is already drawn in dark ink, the lines of
 * this step in red, and a dashed construction guide only while it is useful.
 * Later steps drop that guide. Colour steps fill flat regions and keep every
 * final outline, with no construction left on the page.
 *
 * The example panel and the contact-sheet renderer both read this model, so
 * a photo lesson and a bundled lesson cannot drift apart.
 */

import type { LessonPackage, LessonStep } from './schema';

export const PREVIEW_INK = {
  new: '#e23b3b',
  earlier: '#2c2c2c',
  construction: '#b5b5b5',
} as const;

export type PreviewKind = keyof typeof PREVIEW_INK;

export interface PreviewStroke {
  readonly id: string;
  readonly d: string;
  readonly kind: PreviewKind;
}

export interface PreviewFill {
  readonly id: string;
  readonly d: string;
  /** A #rrggbb colour, or `paper` for a region that is still to come. */
  readonly fill: string;
}

export interface StepPreview {
  readonly strokes: readonly PreviewStroke[];
  readonly fills: readonly PreviewFill[];
  readonly activeOutlines: readonly PreviewStroke[];
}

const PAPER = 'paper';

export function stepPreview(
  lesson: Pick<LessonPackage, 'steps' | 'colorRegions'> & { id?: string },
  stepIndex: number,
): StepPreview {
  const step = lesson.steps[stepIndex];
  if (!step) return { strokes: [], fills: [], activeOutlines: [] };

  return {
    strokes: strokesFor(lesson.steps, stepIndex, step),
    fills: fillsFor(lesson, stepIndex, step),
    activeOutlines: step.phase === 'color'
      ? lesson.colorRegions
        .filter((region) => step.colorRegionIds.includes(region.id))
        .map((region) => ({ id: `active-${region.id}`, d: region.d, kind: 'new' as const }))
      : [],
  };
}

/**
 * The finished example on the choosing screen and in a pack.
 * Its fills are the colour steps, in order: one step colour, that step's regions.
 */
export function finishedSample(
  lesson: Pick<LessonPackage, 'steps' | 'colorRegions'> & { id?: string },
): StepPreview {
  return stepPreview(lesson, Math.max(0, lesson.steps.length - 1));
}

/** Colour already laid down by the steps up to and including `throughIndex`. */
export function colourStepFills(
  lesson: Pick<LessonPackage, 'steps' | 'colorRegions'> & { id?: string },
  throughIndex: number,
): PreviewFill[] {
  const rows: { fill: PreviewFill; depth: number }[] = [];
  for (const item of lesson.steps.slice(0, throughIndex + 1)) {
    if (item.phase !== 'color') continue;
    for (const region of lesson.colorRegions) {
      if (!item.colorRegionIds.includes(region.id)) continue;
      rows.push({
        depth: outlineDepth(lesson, region.id),
        fill: { id: `${item.id}-${region.id}`, d: region.d, fill: item.toolPreset.color },
      });
    }
  }
  rows.sort((left, right) => left.depth - right.depth);
  return rows.map((row) => row.fill);
}

function outlineDepth(lesson: Pick<LessonPackage, 'steps'>, regionId: string): number {
  const names = [regionId, regionId.replace(/^fur-/, '')];
  let depth = -1;
  lesson.steps.forEach((step, index) => {
    if (step.guidePaths.some((guide) => names.includes(guide.id))) depth = index;
  });
  return depth;
}

function strokesFor(steps: readonly LessonStep[], stepIndex: number, step: LessonStep): PreviewStroke[] {
  const strokes: PreviewStroke[] = [];
  const through = step.phase === 'color' ? steps.length : stepIndex + 1;
  for (let index = 0; index < through; index += 1) {
    const earlier = steps[index];
    if (!earlier || earlier.phase === 'color') continue;
    const current = step.phase !== 'color' && index === stepIndex;
    for (const guide of earlier.guidePaths) {
      if (guide.role !== 'final-outline') continue;
      strokes.push({ id: guide.id, d: guide.d, kind: current ? 'new' : 'earlier' });
    }
  }
  if (step.phase !== 'color') {
    for (const guide of step.guidePaths) {
      if (guide.role === 'construction') {
        strokes.push({ id: guide.id, d: guide.d, kind: 'construction' });
      }
    }
  }
  return strokes;
}

function fillsFor(
  lesson: Pick<LessonPackage, 'steps' | 'colorRegions'> & { id?: string },
  stepIndex: number,
  step: LessonStep,
): PreviewFill[] {
  if (step.phase !== 'color') return [];
  const fills: PreviewFill[] = colourStepFills(lesson, stepIndex);
  const later = new Set(lesson.steps.slice(stepIndex + 1).flatMap((item) => item.colorRegionIds));
  for (const region of lesson.colorRegions) {
    if (!later.has(region.id)) continue;
    fills.push({ id: `future-${region.id}`, d: region.d, fill: PAPER });
  }
  return fills;
}

export function previewStrokeWidth(kind: PreviewKind, lessonId = ''): number {
  // A doodle line is traced around both sides of the ink. A wider stroke
  // covers the paper that would otherwise show between those two edges.
  if (lessonId.startsWith('doodle-')) return kind === 'construction' ? 4 : 64;
  if (kind === 'new') return 10;
  if (kind === 'earlier') return 6;
  return 4;
}
