/**
 * Elephant in side view, facing right.
 * A big round body, four column legs under it, a head with an ear flap,
 * and a trunk that hangs and curls.
 */

import { circle, ellipse } from '../shapes';
import { colorStep, detail, guide, outline, packageLesson, region } from '../author';
import type { CategoryLesson } from '../types';

const HIDE = '#8e98a3';
const HIDE_NEAR = '#6a7380';
const EAR_PINK = '#e7b7b0';
const TUSK = '#f4f1ea';

/** Round back and top, flat belly so the four legs can stand on it. */
const BODY = 'M 210 390 C 180 300, 280 230, 400 230 C 540 230, 630 300, 640 390 L 640 530 L 220 530 C 170 530, 160 460, 210 390 Z';
const HEAD = circle(710, 400, 120);
const EAR = ellipse(545, 325, 85, 120);
const INNER_EAR = ellipse(500, 300, 32, 52);
/** Wide at the face, hanging down, curling inward at the tip. */
const TRUNK = 'M 790 455 C 870 510, 880 630, 820 710 C 770 770, 700 755, 725 695 C 785 650, 800 560, 760 500 Z';
/** A short curved tusk beside the trunk, not a long stick. */
const TUSK_PATH = 'M 735 490 C 790 500, 805 530, 775 548 C 765 520, 750 505, 725 498 Z';
/** Shorter, set behind the near pair so only part of each far leg shows. */
const LEG_BACK_FAR = 'M 248 505 L 318 508 L 308 655 L 258 652 Z';
const LEG_FRONT_FAR = 'M 455 505 L 525 508 L 532 650 L 448 648 Z';
/** Longer and shifted forward, so they stand in front of the far pair. */
const LEG_BACK = 'M 300 488 L 395 485 L 388 718 L 312 715 Z';
const LEG_FRONT = 'M 530 482 L 640 478 L 652 718 L 518 715 Z';
const TAIL = 'M 205 410 Q 155 430 165 485';
const EYE = circle(770, 355, 12);
const PUPIL = circle(776, 357, 5);

const HIDE_REGIONS = [
  region('body', 'Badan', `${BODY}`, HIDE),
  region('head', 'Kepala', `${HEAD} Z`, HIDE),
  region('ear', 'Telinga', `${EAR} Z`, HIDE),
  region('leg-back-far', 'Kaki belakang jauh', LEG_BACK_FAR, HIDE),
  region('leg-front-far', 'Kaki depan jauh', LEG_FRONT_FAR, HIDE),
  region('leg-back', 'Kaki belakang', LEG_BACK, HIDE_NEAR),
  region('leg-front', 'Kaki depan', LEG_FRONT, HIDE_NEAR),
  region('trunk', 'Belalai', `${TRUNK}`, HIDE),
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
    subtitle: 'Badan bulat, empat kaki, lalu belalai',
    contentVersion: '1.5.0',
    colorRegions: [
      ...HIDE_REGIONS,
      region('inner-ear', 'Dalam telinga', `${INNER_EAR} Z`, EAR_PINK),
      region('tusk', 'Gading', TUSK_PATH, TUSK),
    ],
    steps: [
      outline('body', 'Gambar badan bulat yang besar.', [
        guide('body', BODY),
      ], 'Punggung melengkung. Perutnya rata, tempat kaki berdiri.'),
      outline('ear', 'Gambar telinga lebar di depan badan.', [
        guide('ear', EAR),
      ], 'Kepak lonjong di sambungan kepala dan badan.'),
      outline('head', 'Gambar kepala bulat di depan telinga.', [
        guide('head', HEAD),
      ], 'Kepala menutupi bagian depan telinga.'),
      outline('trunk', 'Gambar belalai panjang yang melengkung di ujung.', [
        guide('trunk', TRUNK),
      ], 'Lebar di wajah, lalu menggantung dan menggulung.'),
      outline('tusk', 'Gambar gading kecil yang melengkung.', [
        guide('tusk', TUSK_PATH),
      ], 'Pendek, di samping pangkal belalai.'),
      outline('legs', 'Gambar empat kaki yang gemuk.', [
        guide('leg-back-far', LEG_BACK_FAR),
        guide('leg-front-far', LEG_FRONT_FAR),
        guide('leg-back', LEG_BACK),
        guide('leg-front', LEG_FRONT),
      ], 'Kaki jauh lebih pendek di belakang. Kaki dekat lebih panjang di depannya.'),
      outline('tail', 'Gambar ekor pendek.', [
        guide('tail', TAIL),
      ], 'Ekor menggantung di belakang badan.'),
      detail('face', 'Gambar mata.', [
        guide('eye', EYE),
        guide('pupil', PUPIL),
      ], 'Mata kecil di kepala.'),
      colorStep('color-hide', 'Warnai kulit gajah.', HIDE_REGIONS.filter((item) => item.suggestedColor === HIDE).map((item) => item.id), HIDE, 'Badan, kepala, telinga, belalai, dan kaki yang jauh.', 56),
      colorStep('color-near', 'Warnai kaki yang dekat.', ['leg-back', 'leg-front'], HIDE_NEAR, 'Kaki di depan, sedikit lebih gelap.', 36),
      colorStep('color-ear', 'Warnai dalam telinga.', ['inner-ear'], EAR_PINK, 'Bagian dalam telinga, lebih kecil.', 28),
      colorStep('color-tusk', 'Warnai gading.', ['tusk'], TUSK, 'Gading pendek yang melengkung.', 16),
    ],
  }),
};
