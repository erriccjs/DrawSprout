/**
 * A sitting rabbit, side view, facing right. The body oval is step 1
 * because it is bigger than the head. Both ears are one step.
 */

import { circle, ellipse } from '../shapes';
import { colorStep, detail, guide, outline, packageLesson, region } from '../author';
import type { CategoryLesson } from '../types';

const FUR = '#d7b48a';
const PINK = '#f2a6b3';

const BODY = ellipse(430, 530, 150, 125);
const HEAD = circle(590, 420, 82);
const EAR_FRONT = 'M 620 350 C 660 200 720 120 735 170 C 720 250 670 330 640 355';
const EAR_BACK = 'M 560 345 C 540 200 590 100 620 150 C 640 210 620 320 585 350';
const INNER_FRONT = 'M 630 345 C 660 230 700 170 710 200 C 695 260 665 330 645 348';
const INNER_BACK = 'M 570 340 C 555 230 590 160 610 190 C 620 240 610 320 590 345';
const TAIL = circle(340, 490, 40);
const PAW_FRONT = ellipse(530, 648, 50, 22);
const PAW_BACK = ellipse(400, 662, 78, 26);
const EYE = circle(615, 410, 11);
const PUPIL = circle(619, 412, 5);
const NOSE = circle(655, 445, 10);
const MOUTH = 'M 648 460 Q 620 482 598 462';

const FUR_REGIONS = ['body', 'head', 'ear-front', 'ear-back', 'tail', 'paw-front', 'paw-back'];
const PINK_REGIONS = ['inner-front', 'inner-back', 'nose'];

export const RABBIT_CATEGORY: CategoryLesson = {
  id: 'rabbit',
  status: 'done',
  title: 'Kelinci',
  hint: 'a rabbit or bunny, sitting',
  facing: 'right',
  parts: [
    { id: 'fur', label: 'bulu', regionIds: FUR_REGIONS },
    { id: 'pink', label: 'telinga dan hidung', regionIds: PINK_REGIONS },
  ],
  lesson: packageLesson({
    id: 'rabbit',
    title: 'Kelinci',
    subtitle: 'Badan bulat, kepala, lalu telinga panjang',
    contentVersion: '1.2.0',
    colorRegions: [
      region('body', 'Badan', `${BODY} Z`, FUR),
      region('head', 'Kepala', `${HEAD} Z`, FUR),
      region('ear-back', 'Telinga belakang', EAR_BACK, FUR),
      region('ear-front', 'Telinga depan', EAR_FRONT, FUR),
      region('tail', 'Ekor', `${TAIL} Z`, FUR),
      region('paw-back', 'Kaki belakang', `${PAW_BACK} Z`, FUR),
      region('paw-front', 'Kaki depan', `${PAW_FRONT} Z`, FUR),
      region('inner-back', 'Dalam telinga belakang', INNER_BACK, PINK),
      region('inner-front', 'Dalam telinga depan', INNER_FRONT, PINK),
      region('nose', 'Hidung', `${NOSE} Z`, PINK),
    ],
    steps: [
      outline('body', 'Gambar bentuk lonjong besar untuk badan.', [
        guide('body', BODY),
      ], 'Badan kelinci duduk, lebih besar dari kepalanya.'),
      outline('head', 'Gambar kepala bulat di depan badan.', [
        guide('head', HEAD),
      ], 'Lingkaran yang menempel di atas badan.'),
      outline('ears', 'Gambar dua telinga panjang.', [
        guide('ear-back', EAR_BACK),
        guide('ear-front', EAR_FRONT),
      ], 'Telinga belakang dulu, lalu telinga depan yang lebih besar.'),
      outline('tail', 'Gambar ekor di belakang badan.', [
        guide('tail', TAIL),
      ], 'Lingkaran kecil yang menempel di punggung.'),
      outline('paws', 'Gambar dua kaki di bawah badan.', [
        guide('paw-back', PAW_BACK),
        guide('paw-front', PAW_FRONT),
      ], 'Kaki belakang yang pipih, lalu kaki depan.'),
      detail('face', 'Gambar mata, hidung, dan mulut.', [
        guide('eye', EYE),
        guide('pupil', PUPIL),
        guide('nose', NOSE),
        guide('mouth', MOUTH),
      ], 'Mata di kepala, hidung di ujung muka, mulut di bawahnya.'),
      colorStep('color-fur', 'Warnai bulu kelinci.', FUR_REGIONS, FUR, 'Sapukan kuas besar. Warna dari fotomu juga boleh.', 52),
      colorStep('color-pink', 'Warnai dalam telinga dan hidung.', PINK_REGIONS, PINK, 'Bagian dalam kedua telinga, lalu hidung.', 20),
    ],
  }),
};
