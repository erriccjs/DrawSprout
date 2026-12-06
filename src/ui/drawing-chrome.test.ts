import { describe, expect, it } from 'vitest';
import { drawingChrome, PHONE_PORTRAIT_SIDE } from './drawing-chrome';

describe('drawing chrome', () => {
  function band(width: number, height: number, layout: 'tablet' | 'phone-portrait' | 'phone-landscape', notice = false) {
    const chrome = drawingChrome(layout, notice);
    return { chrome, inner: height - chrome.top - chrome.bottom, width };
  }

  it('leaves a band for the paper on a tablet, a portrait phone, and a landscape phone', () => {
    for (const sample of [
      band(1024, 768, 'tablet'),
      band(768, 1024, 'tablet'),
      band(390, 844, 'phone-portrait'),
      band(844, 390, 'phone-landscape'),
    ]) {
      expect(sample.inner).toBeGreaterThan(120);
      expect(sample.chrome.top).toBeGreaterThan(0);
      expect(sample.chrome.bottom).toBeGreaterThan(0);
    }
  });

  it('fits a portrait phone to the screen width under the step card', () => {
    const chrome = drawingChrome('phone-portrait', false);
    expect(chrome.side).toBe(PHONE_PORTRAIT_SIDE);
    expect(chrome.top).toBe(8);
    expect(chrome.bottom).toBe(8);
    const fittedWidth = 390 - chrome.side * 2;
    const fittedHeight = fittedWidth * 0.75;
    expect(fittedHeight).toBeLessThan(844 - chrome.top - chrome.bottom);
  });

  it('keeps the paper inset when the phone note is open, because that note is outside the stage', () => {
    expect(drawingChrome('phone-portrait', true)).toEqual(drawingChrome('phone-portrait', false));
    expect(drawingChrome('tablet', true)).toEqual(drawingChrome('tablet', false));
  });
});
