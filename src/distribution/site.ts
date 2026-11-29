/**
 * The public site a Play listing, a QR poster, and a WhatsApp message point at.
 * Store installs are not an analytics event. See docs/play-store.md.
 */

export const SITE_ORIGIN = 'https://drawsprout.erriccjs.cloud';

/** Suggested application id. It cannot change after the first Play upload. */
export const DEFAULT_TWA_PACKAGE = 'id.drawsprout.app';

/**
 * Not a certificate. Eric replaces this with the Play App Signing SHA-256,
 * which is public once it is in assetlinks.json. No keystore belongs in git.
 */
export const FINGERPRINT_PLACEHOLDER = 'REPLACE_WITH_PLAY_APP_SIGNING_SHA256';

export function whatsAppShareUrl(): string {
  const text = `DrawSprout, belajar menggambar langkah demi langkah. ${SITE_ORIGIN}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/** Colon-separated SHA-256, or the placeholder when Eric has not set one yet. */
export function fingerprintForAssetLinks(value: string | undefined): string {
  const raw = (value ?? '').trim();
  if (raw.length === 0 || raw === FINGERPRINT_PLACEHOLDER) return FINGERPRINT_PLACEHOLDER;
  const hex = raw.replace(/[:\s]/g, '');
  const pairs = /^[0-9a-fA-F]{64}$/.test(hex) ? hex.toUpperCase().match(/.{2}/g) : null;
  if (pairs) return pairs.join(':');
  return raw;
}
