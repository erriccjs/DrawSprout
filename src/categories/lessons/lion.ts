/**
 * Lion in side view, facing right. The mane is in front of the shoulder:
 * the body outline stops on the mane instead of running through it.
 * The head sits inside the mane. The tail is a filled shape.
 */

import { circle } from '../shapes';
import { colorStep, detail, guide, outline, packageLesson, region } from '../author';
import type { CategoryLesson } from '../types';

const FUR = '#e0b15c';
const MANE = '#a56b2a';
const NOSE = '#3a3a3a';

const MANE_PATH = circle(530, 450, 120);
/** Back of the body, from the top of the mane to the bottom. It does not enter the mane. */
const BODY = 'M 417 409 A 165 110 0 1 0 426 510';
const HEAD = circle(575, 445, 58);
const EAR = 'M 530 330 L 498 248 L 568 252';
const LEG_BACK = 'M 230 560 L 214 700 L 292 700 L 278 548';
const LEG_FRONT = 'M 360 548 L 348 708 L 430 708 L 414 540';
const TAIL = 'M 200 500 C 90 490 70 620 150 640 C 100 610 120 530 210 512';
const TUFT = circle(148, 648, 18);
const EYE = circle(590, 430, 9);
const PUPIL = circle(594, 432, 4);
const NOSE_PATH = circle(628, 462, 8);
const MOUTH = 'M 618 478 Q 590 498 568 480';

export const LION_CATEGORY: CategoryLesson = {
  id: 'lion',
  status: 'done',
  title: 'Singa',
  hint: 'a lion. Also called singa.',
  facing: 'right',
  parts: [
    { id: 'fur', label: 'bulu', regionIds: ['body', 'head', 'ear', 'leg-front', 'leg-back', 'tail'] },
    { id: 'mane', label: 'surai', regionIds: ['mane', 'tuft'] },
    { id: 'nose', label: 'hidung', regionIds: ['nose'] },
  ],
  lesson: packageLesson({
    id: 'lion',
    title: 'Singa',
    subtitle: 'Badan, surai, lalu kepala',
    contentVersion: '1.2.0',
    colorRegions: [
      region('body', 'Badan', `${BODY} Z`, FUR),
      region('leg-back', 'Kaki belakang', `${LEG_BACK} Z`, FUR),
      region('leg-front', 'Kaki depan', `${LEG_FRONT} Z`, FUR),
      region('tail', 'Ekor', `${TAIL} Z`, FUR),
      region('mane', 'Surai', `${MANE_PATH} Z`, MANE),
      region('tuft', 'Jumbai', `${TUFT} Z`, MANE),
      region('head', 'Kepala', `${HEAD} Z`, FUR),
      region('ear', 'Telinga', `${EAR} Z`, FUR),
      region('nose', 'Hidung', `${NOSE_PATH} Z`, NOSE),
    ],
    steps: [
      outline('body', 'Gambar badan singa.', [
        guide('body', BODY),
      ], 'Badan rendah. Ujungnya berhenti di tempat surai.'),
      outline('mane', 'Gambar surai yang besar.', [
        guide('mane', MANE_PATH),
      ], 'Lingkaran di depan badan. Surai menutupi pundak.'),
      outline('head', 'Gambar kepala di dalam surai.', [
        guide('head', HEAD),
      ], 'Lingkaran lebih kecil di tengah surai.'),
      outline('ear', 'Gambar telinga di atas surai.', [
        guide('ear', EAR),
      ], 'Telinga kecil menempel di atas lingkaran.'),
      outline('legs', 'Gambar dua kaki.', [
        guide('leg-back', LEG_BACK),
        guide('leg-front', LEG_FRONT),
      ], 'Kaki belakang dulu, lalu kaki depan. Menempel di perut.'),
      outline('tail', 'Gambar ekor dan jumbai.', [
        guide('tail', TAIL),
        guide('tuft', TUFT),
      ], 'Ekor terisi, lalu jumbai di ujungnya.'),
      detail('face', 'Gambar mata, hidung, dan mulut.', [
        guide('eye', EYE),
        guide('pupil', PUPIL),
        guide('nose', NOSE_PATH),
        guide('mouth', MOUTH),
      ], 'Mata di kepala, hidung di depan, mulut di bawahnya.'),
      colorStep('color-body', 'Warnai badan, kaki, dan ekor.', ['body', 'leg-back', 'leg-front', 'tail'], FUR, 'Badan dulu, lalu kaki dan ekor.', 52),
      colorStep('color-mane', 'Warnai surai.', ['mane', 'tuft'], MANE, 'Surai menutupi pundak. Jumbai di ekor sama warnanya.', 48),
      colorStep('color-head', 'Warnai kepala dan telinga.', ['head', 'ear'], FUR, 'Kepala di dalam surai, lalu telinga.', 36),
      colorStep('color-nose', 'Warnai hidung.', ['nose'], NOSE, 'Hidung kecil.', 14),
    ],
  }),
};
