import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

interface WebManifest {
  id: string;
  name: string;
  short_name: string;
  start_url: string;
  scope: string;
  display: string;
  background_color: string;
  theme_color: string;
  categories: string[];
  icons: { src: string; sizes: string; type: string; purpose: string }[];
  screenshots: { src: string; sizes: string; form_factor: string }[];
}

function readManifest(name: string): WebManifest {
  return JSON.parse(readFileSync(path.join(process.cwd(), 'public', name), 'utf8')) as WebManifest;
}

describe('web app manifest', () => {
  it('is a standalone PWA in both languages, with a maskable icon', () => {
    for (const name of ['manifest.webmanifest', 'manifest-en.webmanifest']) {
      const manifest = readManifest(name);
      expect(manifest.id).toBe('/');
      expect(manifest.short_name).toBe('DrawSprout');
      expect(manifest.name.length).toBeGreaterThan(manifest.short_name.length);
      expect(manifest.start_url).toBe('/');
      expect(manifest.scope).toBe('/');
      expect(manifest.display).toBe('standalone');
      expect(manifest.background_color).toBe('#f7f5f0');
      expect(manifest.theme_color).toBe('#1f2933');
      expect(manifest.categories).toEqual(['education', 'kids']);
      expect(manifest.icons).toEqual(expect.arrayContaining([
        expect.objectContaining({ src: '/icon-192.png', sizes: '192x192', purpose: 'any' }),
        expect.objectContaining({ src: '/icon-512.png', sizes: '512x512', purpose: 'any' }),
        expect.objectContaining({ src: '/icon-maskable-512.png', sizes: '512x512', purpose: 'maskable' }),
      ]));
      expect(manifest.screenshots.map((shot) => shot.form_factor).sort()).toEqual(['narrow', 'wide']);
      for (const icon of manifest.icons) {
        if (icon.type === 'image/svg+xml') continue;
        expect(readFileSync(path.join(process.cwd(), 'public', icon.src.replace(/^\//, ''))).byteLength).toBeGreaterThan(200);
      }
    }
  });
});
