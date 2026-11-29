/**
 * A long dinosaur in side view, facing right. The neck and tail
 * keep it from reading as a round toy.
 */

import { circle, ellipse } from '../shapes';
import { colorStep, detail, guide, outline, packageLesson, region } from '../author';
import type { CategoryLesson } from '../types';

const GREEN = '#6f9b4a';
const BELLY = '#d7e6b0';

const BODY = ellipse(430, 520, 150, 90);
const NECK = 'M 545 455 C 620 380 700 300 760 250 L 800 275 C 730 340 640 430 575 500';
const HEAD = ellipse(830, 255, 48, 28);
const TAIL = 'M 300 510 C 180 520 70 600 40 700 L 110 730 C 150 620 250 560 330 555';
const LEG_FRONT = 'M 500 600 L 488 720 L 560 720 L 548 600';
const LEG_BACK = 'M 330 605 L 312 725 L 390 725 L 375 600';
const PLATE_A = 'M 370 445 L 400 340 L 430 448';
const PLATE_B = 'M 455 440 L 490 330 L 520 442';
const EYE = circle(848, 248, 6);
const PUPIL = circle(850, 249, 3);

const BODY_REGIONS = [
  region('body', 'Badan', `${BODY} Z`, GREEN),
  region('neck', 'Leher', NECK, GREEN),
  region('head', 'Kepala', `${HEAD} Z`, GREEN),
  region('leg-front', 'Kaki depan', LEG_FRONT, GREEN),
  region('leg-back', 'Kaki belakang', LEG_BACK, GREEN),
  region('plate-a', 'Pelat belakang', PLATE_A, GREEN),
  region('plate-b', 'Pelat depan', PLATE_B, GREEN),
];

export const DINOSAUR_CATEGORY: CategoryLesson = {
  id: 'dinosaur',
  status: 'done',
  title: 'Dinosaurus',
  hint: 'a dinosaur, including a long-necked dinosaur. Also called dinosaurus.',
  facing: 'right',
  parts: [
    { id: 'body', label: 'badan', regionIds: BODY_REGIONS.map((item) => item.id) },
    { id: 'belly', label: 'perut', regionIds: ['belly'] },
  ],
  lesson: packageLesson({
    id: 'dinosaur',
    title: 'Dinosaurus',
    subtitle: 'Badan, leher, lalu ekor',
    contentVersion: '1.2.0',
    colorRegions: [
      ...BODY_REGIONS,
      region('belly', 'Perut', ellipse(430, 530, 90, 36) + ' Z', BELLY),
    ],
    steps: [
      outline('body', 'Gambar badan dinosaurus.', [
        guide('body', BODY),
      ], 'Badan lonjong di tengah.'),
      outline('neck', 'Gambar leher.', [
        guide('neck', NECK),
      ], 'Leher naik ke kanan.'),
      outline('head', 'Gambar kepala.', [
        guide('head', HEAD),
      ], 'Kepala kecil di ujung leher.'),
      outline('tail', 'Gambar ekor.', [
        guide('tail', TAIL),
      ], 'Ekor panjang ke kiri, makin kecil di ujung.'),
      outline('legs', 'Gambar dua kaki.', [
        guide('leg-back', LEG_BACK),
        guide('leg-front', LEG_FRONT),
      ], 'Kaki belakang dulu, lalu kaki depan.'),
      outline('plates', 'Gambar pelat di punggung.', [
        guide('plate-a', PLATE_A),
        guide('plate-b', PLATE_B),
      ], 'Dua segitiga di atas badan.'),
      detail('face', 'Gambar mata.', [
        guide('eye', EYE),
        guide('pupil', PUPIL),
      ], 'Mata kecil di kepala.'),
      colorStep('color-body', 'Warnai badan.', BODY_REGIONS.map((item) => item.id), GREEN, 'Badan, leher, kepala, kaki, dan pelat.', 52),
      colorStep('color-belly', 'Warnai perut.', ['belly'], BELLY, 'Perut yang lebih muda di bawah badan.', 28),
    ],
  }),
};
