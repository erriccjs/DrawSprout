/**
 * A local house, drawn as ink plus flat photo colours.
 * Contact sheets use this so the doodle tile is obviously a house.
 * No network call and no model.
 */

import type { RgbaImage } from '../photo/png';
import { buildDoodleLesson } from './steps';
import type { LessonPackage } from '../lesson-data/schema';

function blank(width: number, height: number): RgbaImage {
  const data = new Uint8Array(width * height * 4);
  data.fill(255);
  return { width, height, data };
}

function paint(image: RgbaImage, x: number, y: number, r: number, g: number, b: number): void {
  if (x < 0 || y < 0 || x >= image.width || y >= image.height) return;
  const offset = (y * image.width + x) * 4;
  image.data[offset] = r;
  image.data[offset + 1] = g;
  image.data[offset + 2] = b;
  image.data[offset + 3] = 255;
}

function inkLine(image: RgbaImage, x0: number, y0: number, x1: number, y1: number, thickness: number): void {
  const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let step = 0; step <= steps; step += 1) {
    const x = Math.round(x0 + ((x1 - x0) * step) / steps);
    const y = Math.round(y0 + ((y1 - y0) * step) / steps);
    for (let dy = -thickness; dy <= thickness; dy += 1) {
      for (let dx = -thickness; dx <= thickness; dx += 1) {
        if (dx * dx + dy * dy <= thickness * thickness) paint(image, x + dx, y + dy, 20, 20, 20);
      }
    }
  }
}

function fillRect(image: RgbaImage, x: number, y: number, w: number, h: number, rgb: readonly [number, number, number]): void {
  for (let row = y; row < y + h; row += 1) {
    for (let col = x; col < x + w; col += 1) paint(image, col, row, rgb[0], rgb[1], rgb[2]);
  }
}

/** Walls, a pointed roof, and a door. The photo colours sit inside the ink. */
export function sampleHouseLesson(): LessonPackage {
  const doodle = blank(180, 160);
  const photo = blank(180, 160);
  fillRect(photo, 0, 0, 180, 160, [232, 228, 216]);
  fillRect(photo, 48, 70, 84, 70, [240, 196, 70]);
  fillRect(photo, 70, 100, 28, 40, [150, 90, 40]);
  for (let y = 28; y <= 70; y += 1) {
    const half = Math.round(((y - 28) / 42) * 48);
    fillRect(photo, 90 - half, y, half * 2, 1, [196, 64, 54]);
  }
  inkLine(doodle, 48, 70, 132, 70, 2);
  inkLine(doodle, 48, 70, 48, 140, 2);
  inkLine(doodle, 132, 70, 132, 140, 2);
  inkLine(doodle, 48, 140, 132, 140, 2);
  inkLine(doodle, 48, 70, 90, 28, 2);
  inkLine(doodle, 132, 70, 90, 28, 2);
  inkLine(doodle, 70, 100, 98, 100, 2);
  inkLine(doodle, 70, 100, 70, 140, 2);
  inkLine(doodle, 98, 100, 98, 140, 2);
  return buildDoodleLesson(doodle, photo);
}
