/**
 * Digital Asset Links for a Trusted Web Activity.
 * https://developers.google.com/digital-asset-links/v1/getting-started
 */

import { DEFAULT_TWA_PACKAGE, fingerprintForAssetLinks } from './site';

export interface AssetLinkStatement {
  readonly relation: readonly string[];
  readonly target: {
    readonly namespace: 'android_app';
    readonly package_name: string;
    readonly sha256_cert_fingerprints: readonly string[];
  };
}

export function assetLinks(packageName: string | undefined, fingerprint: string | undefined): AssetLinkStatement[] {
  const name = packageName?.trim() || DEFAULT_TWA_PACKAGE;
  return [{
    relation: ['delegate_permission/common.handle_all_urls'],
    target: {
      namespace: 'android_app',
      package_name: name,
      sha256_cert_fingerprints: [fingerprintForAssetLinks(fingerprint)],
    },
  }];
}
