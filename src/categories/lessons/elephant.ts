/**
 * Elephant in side view, facing right. The body oval comes first.
 * The trunk is its own step so it stays one long line.
 */

import { circle, ellipse } from '../shapes';
import { colorStep, detail, guide, outline, packageLesson, region } from '../author';
import type { CategoryLesson } from '../types';

const HIDE = '#8e98a3';
const EAR_PINK = '#e7b7b0';
const TUSK = '#f4f1ea';

const BODY = ellipse(360, 480, 165, 110);
const HEAD = circle(580, 400, 95);
const EAR = ellipse(500, 330, 78, 100);
const INNER_EAR = ellipse(505, 335, 42, 58);
/** A filled trunk. Both ends sit on the head, and the rest hangs in front. */
const TRUNK = 'M 652 448 C 700 490 720 560 680 620 L 640 624 C 690 555 670 500 628 468';
const TUSK_PATH = 'M 641 473 L 760 520 L 748 542 L 612 489';
const LEG_FRONT = 'M 430 575 L 415 720 L 520 720 L 500 570';
const LEG_BACK = 'M 250 585 L 230 720 L 340 720 L 325 580';
const TAIL = 'M 200 450 C 140 455 130 520 175 540';
const EYE = circle(660, 360, 10);
const PUPIL = circle(664, 362, 4);

const HIDE_REGIONS = [
  region('body', 'Badan', `${BODY} Z`, HIDE),
  region('head', 'Kepala', `${HEAD} Z`, HIDE),
  region('ear', 'Telinga', `${EAR} Z`, HIDE),
  region('leg-front', 'Kaki depan', LEG_FRONT, HIDE),
  region('leg-back', 'Kaki belakang', LEG_BACK, HIDE),
  region('trunk', 'Belalai', `${TRUNK} Z`, HIDE),
];

export const ELEPHANT_CATEGORY: CategoryLesson = {
  id: 'elephant',
  status: 'done',
  title: 'Gajah',
  hint: 'an elephant. Also called gajah.',
  facing: 'right',
  parts: [
    { id: 'hide', label: 'kulit', regionIds: HIDE_REGIONS.map((item) => item.id) },
    { id: 'inner-ear', label: 'dalam telinga', regionIds: ['inner-ear'] },
    { id: 'tusk', label: 'gading', regionIds: ['tusk'] },
  ],
  lesson: packageLesson({
    id: 'elephant',
    title: 'Gajah',
    subtitle: 'Badan besar, lalu belalai',
    contentVersion: '1.3.0',
    colorRegions: [
      ...HIDE_REGIONS,
      region('inner-ear', 'Dalam telinga', `${INNER_EAR} Z`, EAR_PINK),
      region('tusk', 'Gading', `${TUSK_PATH} Z`, TUSK),
    ],
    steps: [
      outline('body', 'Gambar lonjong besar untuk badan.', [
        guide('body', BODY),
      ], 'Badan gajah lebar dan rendah.'),
      outline('head', 'Gambar kepala bulat di depan badan.', [
        guide('head', HEAD),
      ], 'Kepala menempel di ujung depan badan.'),
      outline('ear', 'Gambar telinga besar.', [
        guide('ear', EAR),
      ], 'Telinga lonjong di belakang kepala.'),
      outline('trunk', 'Gambar belalai yang terisi.', [
        guide('trunk', TRUNK),
      ], 'Lebar di kepala, lalu menyempit ke bawah.'),
      outline('tusk', 'Gambar gading di bawah belalai.', [
        guide('tusk', TUSK_PATH),
      ], 'Gading pendek, tidak memotong belalai.'),
      outline('legs', 'Gambar dua kaki.', [
        guide('leg-back', LEG_BACK),
        guide('leg-front', LEG_FRONT),
      ], 'Kaki belakang dulu, lalu kaki depan.'),
      outline('tail', 'Gambar ekor.', [
        guide('tail', TAIL),
      ], 'Ekor pendek di belakang badan.'),
      detail('face', 'Gambar mata.', [
        guide('eye', EYE),
        guide('pupil', PUPIL),
      ], 'Mata kecil di kepala.'),
      colorStep('color-hide', 'Warnai kulit gajah.', HIDE_REGIONS.map((item) => item.id), HIDE, 'Sapukan kuas besar di badan, kepala, telinga, dan kaki.', 56),
      colorStep('color-ear', 'Warnai dalam telinga.', ['inner-ear'], EAR_PINK, 'Bagian dalam telinga, lebih kecil.', 28),
      colorStep('color-tusk', 'Warnai gading.', ['tusk'], TUSK, 'Gading yang pendek di depan.', 16),
    ],
  }),
};
