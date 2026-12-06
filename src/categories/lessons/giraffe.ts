/**
 * Giraffe in side view, facing right. The neck is one curved shape,
 * wide at the shoulder and narrow under the head.
 */

import { circle, ellipse } from '../shapes';
import { colorStep, detail, guide, outline, packageLesson, region } from '../author';
import type { CategoryLesson } from '../types';

const COAT = '#e6c15a';
const SPOT = '#8a5a32';
const DARK = '#3a2e28';

const BODY = ellipse(280, 560, 130, 75);
/** Neck ribbon. Both ends sit on the body; the head closes the top. It does not enter the oval. */
const NECK = 'M 364 503 C 450 470 540 360 610 250 L 662 278 C 575 400 470 510 402 534';
const HEAD = ellipse(690, 255, 70, 36);
const EAR_FAR = 'M 640 245 L 615 175 L 660 200';
const EAR_NEAR = 'M 675 230 L 700 155 L 735 195';
const OSS_LEFT = 'M 655 230 L 648 155 L 678 150 L 672 228';
const OSS_RIGHT = 'M 720 220 L 740 145 L 768 150 L 748 222';
const LEG_FRONT = 'M 340 620 L 328 730 L 400 730 L 388 615';
const LEG_BACK = 'M 190 625 L 172 735 L 250 735 L 236 618';
const SPOT_A = `${ellipse(230, 545, 26, 18)} Z`;
const SPOT_B = `${ellipse(300, 590, 24, 16)} Z`;
const SPOT_C = `${ellipse(250, 600, 18, 14)} Z`;
const SPOT_D = `${ellipse(470, 450, 16, 22)} Z`;
const SPOT_E = `${ellipse(545, 360, 14, 20)} Z`;
const SPOT_F = `${ellipse(610, 285, 14, 18)} Z`;
const SPOT_G = `${ellipse(705, 250, 16, 12)} Z`;
const TAIL = 'M 160 540 C 90 555 80 640 140 655';
const TUFT = circle(138, 662, 14);
const EYE = circle(720, 248, 8);
const PUPIL = circle(723, 249, 3);

const COAT_REGIONS = [
  region('body', 'Badan', `${BODY} Z`, COAT),
  region('neck', 'Leher', NECK, COAT),
  region('head', 'Kepala', `${HEAD} Z`, COAT),
  region('ear-far', 'Telinga jauh', EAR_FAR, COAT),
  region('ear-near', 'Telinga dekat', EAR_NEAR, COAT),
  region('leg-front', 'Kaki depan', LEG_FRONT, COAT),
  region('leg-back', 'Kaki belakang', LEG_BACK, COAT),
];

const SPOT_IDS = ['spot-a', 'spot-b', 'spot-c', 'spot-d', 'spot-e', 'spot-f', 'spot-g'] as const;

export const GIRAFFE_CATEGORY: CategoryLesson = {
  id: 'giraffe',
  status: 'done',
  title: 'Jerapah',
  hint: 'a giraffe. Also called jerapah.',
  facing: 'right',
  parts: [
    { id: 'coat', label: 'bulu', regionIds: COAT_REGIONS.map((item) => item.id) },
    { id: 'spots', label: 'bercak', regionIds: [...SPOT_IDS] },
    { id: 'horns', label: 'tanduk', regionIds: ['oss-left', 'oss-right'] },
  ],
  lesson: packageLesson({
    id: 'giraffe',
    title: 'Jerapah',
    subtitle: 'Badan, leher panjang, lalu kepala',
    contentVersion: '1.2.0',
    colorRegions: [
      ...COAT_REGIONS,
      region('spot-a', 'Bercak belakang', SPOT_A, SPOT),
      region('spot-b', 'Bercak perut', SPOT_B, SPOT),
      region('spot-c', 'Bercak pundak', SPOT_C, SPOT),
      region('spot-d', 'Bercak leher bawah', SPOT_D, SPOT),
      region('spot-e', 'Bercak leher', SPOT_E, SPOT),
      region('spot-f', 'Bercak leher atas', SPOT_F, SPOT),
      region('spot-g', 'Bercak kepala', SPOT_G, SPOT),
      region('oss-left', 'Tanduk kiri', OSS_LEFT, DARK),
      region('oss-right', 'Tanduk kanan', OSS_RIGHT, DARK),
    ],
    steps: [
      outline('body', 'Gambar lonjong untuk badan.', [
        guide('body', BODY),
      ], 'Badan jerapah pendek dan rendah.'),
      outline('neck', 'Gambar leher yang panjang.', [
        guide('neck', NECK),
      ], 'Lebar di pundak, lalu menyempit dan melengkung ke atas.'),
      outline('head', 'Gambar kepala di ujung leher.', [
        guide('head', HEAD),
      ], 'Kepala lonjong, menempel di ujung leher.'),
      outline('ears', 'Gambar dua telinga.', [
        guide('ear-far', EAR_FAR),
        guide('ear-near', EAR_NEAR),
      ], 'Telinga kecil di samping kepala.'),
      outline('horns', 'Gambar dua tanduk kecil.', [
        guide('oss-left', OSS_LEFT),
        guide('oss-right', OSS_RIGHT),
      ], 'Batang kecil dengan ujung bulat, di atas kepala.'),
      outline('legs', 'Gambar dua kaki panjang.', [
        guide('leg-back', LEG_BACK),
        guide('leg-front', LEG_FRONT),
      ], 'Kaki belakang dulu, lalu kaki depan.'),
      outline('spots', 'Gambar bercak.', [
        guide('spot-a', SPOT_A),
        guide('spot-b', SPOT_B),
        guide('spot-c', SPOT_C),
        guide('spot-d', SPOT_D),
        guide('spot-e', SPOT_E),
        guide('spot-f', SPOT_F),
        guide('spot-g', SPOT_G),
      ], 'Bercak mengikuti badan, leher, dan kepala.'),
      outline('tail', 'Gambar ekor.', [
        guide('tail', TAIL),
        guide('tuft', TUFT),
      ], 'Ekor tipis, lalu jumbai di ujungnya.'),
      detail('face', 'Gambar mata.', [
        guide('eye', EYE),
        guide('pupil', PUPIL),
      ], 'Mata di kepala.'),
      colorStep('color-coat', 'Warnai bulu jerapah.', COAT_REGIONS.map((item) => item.id), COAT, 'Badan, leher, kepala, telinga, dan kaki.', 52),
      colorStep('color-spots', 'Warnai bercak.', [...SPOT_IDS], SPOT, 'Isi setiap bercak.', 18),
      colorStep('color-horns', 'Warnai tanduk.', ['oss-left', 'oss-right'], DARK, 'Dua tanduk kecil.', 12),
    ],
  }),
};
