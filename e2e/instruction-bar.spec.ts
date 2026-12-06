import { expect, test, type Locator, type Page } from '@playwright/test';

const VIEWPORTS = [
  { name: 'phone', width: 390, height: 844 },
  { name: 'ipad-portrait', width: 820, height: 1180 },
  { name: 'ipad-landscape', width: 1180, height: 820 },
  { name: 'android-tablet', width: 800, height: 1280 },
] as const;

function boxesOverlap(a: { x: number; y: number; width: number; height: number }, b: { x: number; y: number; width: number; height: number }): boolean {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

async function expectClearOfCanvas(page: Page, instruction: Locator, canvas: Locator): Promise<void> {
  const instructionBox = await instruction.boundingBox();
  const canvasBox = await canvas.boundingBox();
  expect(instructionBox).not.toBeNull();
  expect(canvasBox).not.toBeNull();
  expect(boxesOverlap(instructionBox!, canvasBox!)).toBe(false);
}

test('the instruction bar stays off the canvas while drawing and colouring', async ({ page }) => {
  for (const viewport of VIEWPORTS) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/');
    await page.locator('.lesson-picker__choice').first().click();
    const canvas = page.locator('.stage__canvas');
    const instruction = page.getByTestId('step-instruction');
    const bar = page.getByTestId('instruction-bar');
    await expect(canvas).toBeVisible();
    await expect(instruction).toBeVisible();
    await expectClearOfCanvas(page, instruction, canvas);
    await expectClearOfCanvas(page, bar, canvas);
    const instructionBox = await instruction.boundingBox();
    const canvasBox = await canvas.boundingBox();
    if (viewport.name === 'phone') {
      expect(instructionBox!.y + instructionBox!.height).toBeLessThanOrEqual(canvasBox!.y + 1);
    } else {
      expect(instructionBox!.x + instructionBox!.width).toBeLessThanOrEqual(canvasBox!.x + 1);
    }

    const next = page.getByRole('button', { name: /Lanjut|Next/ });
    for (let step = 0; step < 12; step += 1) {
      if (await next.count() === 0) break;
      await next.click();
      await expect(canvas).toBeVisible();
      await expectClearOfCanvas(page, page.getByTestId('step-instruction'), canvas);
      await expectClearOfCanvas(page, page.getByTestId('instruction-bar'), canvas);
    }

    await instruction.click({ force: true }).catch(() => undefined);
    const toggle = page.getByRole('button', { name: /Tampilkan langkah|Sembunyikan langkah|Show step|Hide step/ });
    if (await toggle.count() > 0) await toggle.click();
    await expectClearOfCanvas(page, page.getByTestId('instruction-bar'), canvas);
  }
});
