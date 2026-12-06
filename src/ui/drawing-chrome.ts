/**
 * How much of the stage the paper must stay out of.
 *
 * The step reference (instruction, dots, example) sits under the header.
 * Lanjut and Kembali sit on the bottom edge. These numbers match the
 * positions in `src/styles.css` so the fitted paper, and its guides, land
 * in the band between them.
 */

import { EDGE_DEAD_ZONE_PX } from '../input/edge-guard';
import type { LayoutTier } from './layout-tier';

export interface DrawingChrome {
  readonly top: number;
  readonly bottom: number;
  /** Paper stays this far from the left and right screen edges. */
  readonly side: number;
}

/**
 * Landscape-tablet sample card. The pad slides the sheet right of this edge.
 * The width matches `.step-reference--card` in `src/styles.css`.
 */
export const TABLET_REFERENCE_CARD_RIGHT = 8 + 200 + 12;

/** Visual margin on a portrait phone. Finger strokes still stop 28px from the screen edge. */
export const PHONE_PORTRAIT_SIDE = 8;

export function drawingChrome(layout: LayoutTier, _noticeOpen: boolean): DrawingChrome {
  // The instruction bar, header and Lanjut sit outside the stage, so the
  // paper only needs a small margin inside the area it already owns.
  const side = layout === 'phone-portrait' ? PHONE_PORTRAIT_SIDE : EDGE_DEAD_ZONE_PX;
  return { top: 8, bottom: 8, side };
}
