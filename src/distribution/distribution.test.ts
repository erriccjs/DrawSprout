import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import worker from '../worker';
import { assetLinks } from './assetlinks';
import { flyerPageHtml, privacyPageHtml } from './public-pages';
import { DEFAULT_TWA_PACKAGE, FINGERPRINT_PLACEHOLDER, SITE_ORIGIN, fingerprintForAssetLinks, whatsAppShareUrl } from './site';

const env = {
  ASSETS: { fetch: () => Promise.resolve(new Response('asset')) },
  PAID_RATE_LIMIT: { idFromName: (name: string) => ({ name }), get: () => ({ allow: () => Promise.resolve(true) }) },
};

describe('Play distribution', () => {
  it('serves a placeholder asset link until Eric sets the Play fingerprint', async () => {
    expect(assetLinks(undefined, undefined)[0]?.target.package_name).toBe(DEFAULT_TWA_PACKAGE);
    expect(assetLinks(undefined, undefined)[0]?.target.sha256_cert_fingerprints).toEqual([FINGERPRINT_PLACEHOLDER]);
    expect(fingerprintForAssetLinks('aa'.repeat(32))).toBe(Array.from({ length: 32 }, () => 'AA').join(':'));
    expect(FINGERPRINT_PLACEHOLDER).not.toMatch(/^[0-9A-F]{2}(:[0-9A-F]{2}){31}$/);

    const response = await worker.fetch(new Request('https://drawsprout.erriccjs.cloud/.well-known/assetlinks.json'), env);
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('application/json');
    const body = await response.json() as { relation: string[]; target: { namespace: string; package_name: string; sha256_cert_fingerprints: string[] } }[];
    expect(body[0]?.relation).toEqual(['delegate_permission/common.handle_all_urls']);
    expect(body[0]?.target.namespace).toBe('android_app');
    expect(body[0]?.target.package_name).toBe('id.drawsprout.app');
    expect(body[0]?.target.sha256_cert_fingerprints).toEqual([FINGERPRINT_PLACEHOLDER]);

    const named = await worker.fetch(new Request('https://drawsprout.erriccjs.cloud/.well-known/assetlinks.json'), {
      ...env,
      TWA_PACKAGE_NAME: 'cloud.erriccjs.drawsprout',
      TWA_SHA256_FINGERPRINT: 'ab'.repeat(32),
    });
    const filled = await named.json() as { target: { package_name: string; sha256_cert_fingerprints: string[] } }[];
    expect(filled[0]?.target.package_name).toBe('cloud.erriccjs.drawsprout');
    expect(filled[0]?.target.sha256_cert_fingerprints[0]).toBe(Array.from({ length: 32 }, () => 'AB').join(':'));
  });

  it('publishes a privacy page and a school poster in Indonesian and English', async () => {
    const privacy = await worker.fetch(new Request('https://drawsprout.erriccjs.cloud/privacy'), env);
    expect(privacy.status).toBe(200);
    expect(privacy.headers.get('content-type')).toContain('text/html');
    const html = await privacy.text();
    expect(html).toContain('Kebijakan privasi');
    expect(html).toContain('Privacy policy');
    expect(html).toContain('Tidak ada iklan');
    expect(html).toContain('There are no ads');
    expect(html).toContain('tidak dijual');
    expect(html).toContain('not sold');
    expect(html).toContain('Replicate');
    expect(html).toContain('IndexedDB');
    expect(html).toContain(SITE_ORIGIN);
    expect(html).not.toMatch(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);

    const withContact = privacyPageHtml('orangtua@example.com');
    expect(withContact).toContain('orangtua@example.com');

    const flyer = await worker.fetch(new Request('https://drawsprout.erriccjs.cloud/flyer'), env);
    const poster = await flyer.text();
    expect(poster).toContain('PAUD');
    expect(poster).toContain(whatsAppShareUrl());
    expect(poster).toContain('wa.me');
    expect(poster).toContain(SITE_ORIGIN.replace('https://', ''));
    expect(poster).toContain('<svg');
    expect(flyerPageHtml()).toContain('lang="en"');
  });

  it('does not keep a Play keystore in the repo', () => {
    const ignore = readFileSync(path.join(process.cwd(), '.gitignore'), 'utf8');
    expect(ignore).toContain('*.keystore');
    expect(ignore).toContain('*.jks');
    const twa = JSON.parse(readFileSync(path.join(process.cwd(), 'twa/twa-manifest.json'), 'utf8')) as {
      packageId: string;
      host: string;
      display: string;
      signingKey: { path: string };
    };
    expect(twa.packageId).toBe(DEFAULT_TWA_PACKAGE);
    expect(twa.host).toBe('drawsprout.erriccjs.cloud');
    expect(twa.display).toBe('standalone');
    expect(twa.signingKey.path).toBe('android.keystore');
    expect(walk(process.cwd()).some((file) => file.endsWith('.keystore') || file.endsWith('.jks'))).toBe(false);
  });
});

function walk(dir: string): string[] {
  const found: string[] = [];
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'dist' || name === '.git') continue;
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) found.push(...walk(full));
    else found.push(full);
  }
  return found;
}
