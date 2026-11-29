/**
 * Eight simple pictures with Indonesian subjects.
 *
 * The drawing is a how-to-draw page: one big shape, then parts, then colour.
 * Shapes sit apart or meet only at an endpoint, so the outline check stays clear.
 * Wayang here is the gunungan mountain, a scenic frame, not a sacred figure.
 * Ondel-ondel is the tall Jakarta costume, drawn gently.
 */

import { circle, ellipse } from '../../categories/shapes';
import { colorStep, guide, outline, packageLesson, region } from '../../categories/author';
import type { LessonPackage } from '../../lesson-data/schema';

const GOLD = '#e6b84a';
const RED = '#c23b3b';
const BROWN = '#8b5a2b';
const GREEN = '#2f7d4a';
const CREAM = '#f3e2b3';
const BLUE = '#7eb6e8';
const INK = '#3a3a3a';
const SKIN = '#e0b080';

function box(x: number, y: number, w: number, h: number): string {
  return `M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`;
}

export const GUNUNGAN_LESSON: LessonPackage = packageLesson({
  id: 'wayang-gunungan',
  title: 'Gunungan',
  subtitle: 'Gunung wayang, lalu pohon di dalamnya',
  colorRegions: [
    region('mountain', 'Gunung', 'M 500 80 L 190 640 L 810 640 Z', GOLD),
    region('panel', 'Panel', box(430, 430, 140, 140), RED),
    region('trunk', 'Batang', box(470, 250, 60, 150), BROWN),
    region('jewel', 'Hiasan', `${circle(500, 500, 22)} Z`, GREEN),
  ],
  steps: [
    outline('mountain', 'Gambar gunung besar, lancip di atas.', [
      guide('mountain', 'M 500 80 L 190 640 L 810 640 Z'),
    ], 'Dua sisi miring, lalu garis bawah.'),
    outline('panel', 'Gambar panel di tengah gunung.', [
      guide('panel', box(430, 430, 140, 140)),
    ], 'Persegi di dalam gunung.'),
    outline('trunk', 'Gambar batang pohon di atas panel.', [
      guide('trunk', box(470, 250, 60, 150)),
    ], 'Persegi panjang yang berdiri.'),
    outline('branches', 'Gambar dua cabang dari batang.', [
      guide('branch-left', 'M 470 300 L 430 270'),
      guide('branch-right', 'M 530 300 L 570 270'),
    ], 'Satu ke kiri, satu ke kanan.'),
    outline('jewel', 'Gambar lingkaran hiasan di panel.', [
      guide('jewel', circle(500, 500, 22)),
    ], 'Lingkaran kecil di tengah panel.'),
    colorStep('color-mountain', 'Warnai gunung.', ['mountain'], GOLD, 'Isi bentuk gunung.', 56),
    colorStep('color-panel', 'Warnai panel.', ['panel'], RED, 'Isi persegi di tengah.', 36),
    colorStep('color-trunk', 'Warnai batang.', ['trunk'], BROWN, 'Isi batang pohon.', 28),
    colorStep('color-jewel', 'Warnai hiasan.', ['jewel'], GREEN, 'Isi lingkaran kecil.', 16),
  ],
});

export const RUMAH_GADANG_LESSON: LessonPackage = packageLesson({
  id: 'rumah-gadang',
  title: 'Rumah Gadang',
  subtitle: 'Atap melengkung, lalu dinding',
  contentVersion: '1.2.0',
  colorRegions: [
    region('walls', 'Dinding', box(280, 420, 440, 200), CREAM),
    region('roof', 'Atap', 'M 280 420 L 330 250 L 390 160 L 450 280 L 500 120 L 550 280 L 610 160 L 670 250 L 720 420 Z', RED),
    region('door', 'Pintu', box(450, 480, 100, 140), BROWN),
    region('window', 'Jendela', box(340, 470, 70, 70), BLUE),
  ],
  steps: [
    outline('walls', 'Gambar persegi besar untuk dinding.', [
      guide('walls', box(280, 420, 440, 200)),
    ], 'Ini badan rumah.'),
    outline('stilts', 'Gambar dua tiang di bawah dinding.', [
      guide('stilt-left', 'M 360 620 L 360 720'),
      guide('stilt-right', 'M 640 620 L 640 720'),
    ], 'Tiang lurus menopang rumah.'),
    outline('roof', 'Gambar atap gonjong yang menjulang.', [
      guide('roof', 'M 280 420 L 330 250 L 390 160 L 450 280 L 500 120 L 550 280 L 610 160 L 670 250 L 720 420 Z'),
    ], 'Ujungnya melengkung ke atas seperti tanduk.'),
    outline('door', 'Gambar pintu di dinding.', [
      guide('door', box(450, 480, 100, 140)),
    ], 'Persegi panjang di tengah bawah.'),
    outline('window', 'Gambar jendela di samping pintu.', [
      guide('window', box(340, 470, 70, 70)),
    ], 'Persegi kecil di kiri.'),
    colorStep('color-walls', 'Warnai dinding.', ['walls'], CREAM, 'Isi persegi dinding.', 52),
    colorStep('color-roof', 'Warnai atap.', ['roof'], RED, 'Isi atap yang melengkung.', 40),
    colorStep('color-door', 'Warnai pintu.', ['door'], BROWN, 'Isi pintu.', 28),
    colorStep('color-window', 'Warnai jendela.', ['window'], BLUE, 'Isi jendela.', 20),
  ],
});

export const KAWUNG_LESSON: LessonPackage = packageLesson({
  id: 'batik-kawung',
  title: 'Batik Kawung',
  subtitle: 'Empat kelopak di dalam lingkaran',
  colorRegions: [
    region('frame', 'Bingkai', box(180, 70, 640, 620), CREAM),
    region('ring', 'Lingkaran', `${circle(500, 380, 230)} Z`, GOLD),
    region('petal-n', 'Kelopak atas', `${ellipse(500, 270, 36, 28)} Z`, BROWN),
    region('petal-e', 'Kelopak kanan', `${ellipse(610, 380, 36, 28)} Z`, BROWN),
    region('petal-s', 'Kelopak bawah', `${ellipse(500, 490, 36, 28)} Z`, BROWN),
    region('petal-w', 'Kelopak kiri', `${ellipse(390, 380, 36, 28)} Z`, BROWN),
    region('seed', 'Biji', `${circle(500, 380, 18)} Z`, INK),
    region('dot-ne', 'Titik', `${circle(575, 310, 10)} Z`, INK),
    region('dot-se', 'Titik', `${circle(575, 450, 10)} Z`, INK),
    region('dot-sw', 'Titik', `${circle(425, 450, 10)} Z`, INK),
    region('dot-nw', 'Titik', `${circle(425, 310, 10)} Z`, INK),
  ],
  steps: [
    outline('frame', 'Gambar persegi besar untuk bingkai.', [
      guide('frame', box(180, 70, 640, 620)),
    ], 'Ini tepi kain.'),
    outline('ring', 'Gambar lingkaran di tengah bingkai.', [
      guide('ring', circle(500, 380, 230)),
    ], 'Lingkaran besar.'),
    outline('petals', 'Gambar empat kelopak di dalam lingkaran.', [
      guide('petal-n', ellipse(500, 270, 36, 28)),
      guide('petal-e', ellipse(610, 380, 36, 28)),
      guide('petal-s', ellipse(500, 490, 36, 28)),
      guide('petal-w', ellipse(390, 380, 36, 28)),
    ], 'Atas, kanan, bawah, kiri. Mereka tidak saling menempel.'),
    outline('seed', 'Gambar biji kecil di tengah.', [
      guide('seed', circle(500, 380, 18)),
    ], 'Lingkaran kecil di pusat.'),
    outline('dots', 'Gambar empat titik di antara kelopak.', [
      guide('dot-ne', circle(575, 310, 10)),
      guide('dot-se', circle(575, 450, 10)),
      guide('dot-sw', circle(425, 450, 10)),
      guide('dot-nw', circle(425, 310, 10)),
    ], 'Titik kecil di sela kelopak.'),
    colorStep('color-frame', 'Warnai bingkai.', ['frame'], CREAM, 'Isi di luar lingkaran juga boleh, yang di dalam bingkai.', 56),
    colorStep('color-ring', 'Warnai lingkaran.', ['ring'], GOLD, 'Isi lingkaran besar.', 48),
    colorStep('color-petals', 'Warnai empat kelopak.', ['petal-n', 'petal-e', 'petal-s', 'petal-w'], BROWN, 'Satu warna untuk semua kelopak.', 24),
    colorStep('color-seed', 'Warnai biji dan titik.', ['seed', 'dot-ne', 'dot-se', 'dot-sw', 'dot-nw'], INK, 'Isi biji, lalu empat titik.', 14),
  ],
});

export const KOMODO_LESSON: LessonPackage = packageLesson({
  id: 'komodo',
  title: 'Komodo',
  subtitle: 'Badan lonjong, kepala, lalu ekor',
  contentVersion: '1.2.0',
  colorRegions: [
    region('body', 'Badan', `${ellipse(470, 400, 150, 70)} Z`, GREEN),
    region('head', 'Kepala', 'M 620 400 C 660 360 760 350 820 390 C 780 420 700 450 640 430', GREEN),
    region('tail', 'Ekor', 'M 330 380 C 180 360 80 420 40 500 C 90 470 200 440 340 430', GREEN),
    region('leg-1', 'Kaki', 'M 400 460 C 370 500 340 540 360 570 L 410 565 C 390 530 400 500 430 468', GREEN),
    region('leg-2', 'Kaki', 'M 500 465 C 490 520 470 560 500 590 L 545 580 C 520 545 530 510 540 470', GREEN),
    region('eye', 'Mata', `${circle(790, 385, 7)} Z`, INK),
  ],
  steps: [
    outline('body', 'Gambar badan lonjong untuk komodo.', [
      guide('body', ellipse(470, 400, 150, 70)),
    ], 'Lebih panjang ke samping.'),
    outline('head', 'Gambar kepala berhidung di depan badan.', [
      guide('head', 'M 620 400 C 660 360 760 350 820 390 C 780 420 700 450 640 430'),
    ], 'Moncong menempel di depan badan.'),
    outline('tail', 'Gambar ekor panjang di belakang.', [
      guide('tail', 'M 330 380 C 180 360 80 420 40 500 C 90 470 200 440 340 430'),
    ], 'Ekor menyempit, warna sama dengan badan.'),
    outline('legs', 'Gambar dua kaki yang menekuk.', [
      guide('leg-1', 'M 400 460 C 370 500 340 540 360 570 L 410 565 C 390 530 400 500 430 468'),
      guide('leg-2', 'M 500 465 C 490 520 470 560 500 590 L 545 580 C 520 545 530 510 540 470'),
    ], 'Kaki belakang dan kaki depan, dengan telapak.'),
    outline('eye', 'Gambar mata di kepala.', [
      guide('eye', circle(790, 385, 7)),
    ], 'Lingkaran kecil di dekat moncong.'),
    colorStep('color-body', 'Warnai komodo.', ['body', 'head', 'tail', 'leg-1', 'leg-2'], GREEN, 'Satu warna untuk badan, kepala, ekor, dan kaki.', 48),
    colorStep('color-eye', 'Warnai mata.', ['eye'], INK, 'Isi mata.', 12),
  ],
});

export const ORANGUTAN_LESSON: LessonPackage = packageLesson({
  id: 'orangutan',
  title: 'Orangutan',
  subtitle: 'Kepala bulat, lalu badan dan lengan',
  contentVersion: '1.2.0',
  colorRegions: [
    region('head', 'Kepala', `${circle(500, 260, 100)} Z`, BROWN),
    region('body', 'Badan', `${ellipse(500, 490, 110, 130)} Z`, BROWN),
    region('arm-left', 'Lengan kiri', 'M 395 430 C 250 500 160 640 190 740 L 245 745 C 210 630 300 520 420 455', BROWN),
    region('arm-right', 'Lengan kanan', 'M 605 430 C 750 500 840 640 810 740 L 755 745 C 790 630 700 520 580 455', BROWN),
    region('face', 'Wajah', `${circle(500, 270, 46)} Z`, SKIN),
    region('eye-left', 'Mata kiri', `${circle(480, 262, 8)} Z`, INK),
    region('eye-right', 'Mata kanan', `${circle(520, 262, 8)} Z`, INK),
  ],
  steps: [
    outline('head', 'Gambar lingkaran besar untuk kepala.', [
      guide('head', circle(500, 260, 100)),
    ], 'Kepala di atas.'),
    outline('body', 'Gambar badan di bawah kepala.', [
      guide('body', ellipse(500, 490, 110, 130)),
    ], 'Badan menempel di bawah kepala.'),
    outline('arms', 'Gambar dua lengan panjang ke bawah.', [
      guide('arm-left', 'M 395 430 C 250 500 160 640 190 740 L 245 745 C 210 630 300 520 420 455'),
      guide('arm-right', 'M 605 430 C 750 500 840 640 810 740 L 755 745 C 790 630 700 520 580 455'),
    ], 'Lengan orangutan lebih panjang dari badan.'),
    outline('face', 'Gambar wajah di dalam kepala.', [
      guide('face', circle(500, 270, 46)),
    ], 'Lingkaran lebih kecil di dalam kepala.'),
    outline('eyes', 'Gambar dua mata.', [
      guide('eye-left', circle(480, 262, 8)),
      guide('eye-right', circle(520, 262, 8)),
    ], 'Dua lingkaran kecil.'),
    outline('mouth', 'Gambar senyum kecil.', [
      guide('mouth', 'M 478 292 Q 500 310 522 292'),
    ], 'Satu lengkung pendek.'),
    colorStep('color-fur', 'Warnai bulu.', ['head', 'body', 'arm-left', 'arm-right'], BROWN, 'Kepala, badan, lalu kedua lengan.', 48),
    colorStep('color-face', 'Warnai wajah.', ['face'], SKIN, 'Isi lingkaran wajah.', 28),
    colorStep('color-eyes', 'Warnai mata.', ['eye-left', 'eye-right'], INK, 'Isi kedua mata.', 12),
  ],
});

export const BECAK_LESSON: LessonPackage = packageLesson({
  id: 'becak',
  title: 'Becak',
  subtitle: 'Tempat duduk, kap, lalu tiga roda',
  contentVersion: '1.2.0',
  colorRegions: [
    region('cabin', 'Tempat duduk', box(150, 280, 420, 170), GREEN),
    region('hood', 'Kap', 'M 180 280 Q 360 70 540 280 Z', RED),
    region('seat', 'Jok penumpang', box(230, 330, 200, 60), BROWN),
    region('saddle', 'Jok pengayuh', 'M 690 300 Q 760 270 800 310 L 790 340 Q 740 330 700 340 Z', BROWN),
    region('wheel-mid', 'Roda depan kiri', `${circle(250, 490, 40)} Z`, INK),
    region('wheel-front', 'Roda depan kanan', `${circle(450, 490, 40)} Z`, INK),
    region('wheel-back', 'Roda pengayuh', `${circle(820, 500, 48)} Z`, INK),
  ],
  steps: [
    outline('cabin', 'Gambar kotak tempat duduk penumpang.', [
      guide('cabin', box(150, 280, 420, 170)),
    ], 'Kotak besar di depan.'),
    outline('hood', 'Gambar kap di atas tempat duduk.', [
      guide('hood', 'M 180 280 Q 360 70 540 280 Z'),
    ], 'Atap lengkung menempel di atas kotak.'),
    outline('seat', 'Gambar jok penumpang dan jok pengayuh.', [
      guide('seat', box(230, 330, 200, 60)),
      guide('saddle', 'M 690 300 Q 760 270 800 310 L 790 340 Q 740 330 700 340 Z'),
    ], 'Jok di dalam kotak, dan sadel di belakang.'),
    outline('wheels', 'Gambar dua roda depan dan roda pengayuh.', [
      guide('wheel-mid', circle(250, 490, 40)),
      guide('wheel-front', circle(450, 490, 40)),
      guide('wheel-back', circle(820, 500, 48)),
    ], 'Dua roda di bawah kotak, satu roda di belakang.'),
    outline('fork', 'Gambar rangka sepeda di belakang.', [
      guide('fork', 'M 570 400 L 820 452'),
      guide('post-mid', 'M 740 340 L 740 420'),
    ], 'Garis dari kotak ke roda pengayuh, dan tiang sadel.'),
    colorStep('color-cabin', 'Warnai tempat duduk.', ['cabin'], GREEN, 'Isi kotak penumpang.', 44),
    colorStep('color-hood', 'Warnai kap.', ['hood'], RED, 'Isi atap lengkung.', 32),
    colorStep('color-seat', 'Warnai jok.', ['seat', 'saddle'], BROWN, 'Jok penumpang, lalu sadel.', 24),
    colorStep('color-wheels', 'Warnai roda.', ['wheel-mid', 'wheel-front', 'wheel-back'], INK, 'Dua roda depan dan roda pengayuh.', 28),
  ],
});

export const ONDEL_LESSON: LessonPackage = packageLesson({
  id: 'ondel-ondel',
  title: 'Ondel-ondel',
  subtitle: 'Badan tinggi, kepala bulat, lalu mahkota',
  contentVersion: '1.2.0',
  colorRegions: [
    region('body', 'Sarung', 'M 500 360 L 330 660 L 670 660 Z', RED),
    region('head', 'Kepala', `${circle(500, 250, 110)} Z`, SKIN),
    region('crown', 'Kembang kelapa', 'M 500 140 L 420 40 L 470 70 M 500 140 L 500 20 L 545 55 M 500 140 L 590 45 L 545 80', GOLD),
    region('eye-left', 'Mata kiri', `${circle(460, 245, 12)} Z`, INK),
    region('eye-right', 'Mata kanan', `${circle(540, 245, 12)} Z`, INK),
    region('arm-left', 'Lengan kiri', 'M 455 420 C 320 450 250 540 270 640 L 315 645 C 295 545 360 470 490 450', RED),
    region('arm-right', 'Lengan kanan', 'M 545 420 C 680 450 750 540 730 640 L 685 645 C 705 545 640 470 510 450', RED),
  ],
  steps: [
    outline('body', 'Gambar sarung yang melebar ke bawah.', [
      guide('body', 'M 500 360 L 330 660 L 670 660 Z'),
    ], 'Lebar di bawah, lancip di pinggang.'),
    outline('head', 'Gambar wajah bulat yang besar.', [
      guide('head', circle(500, 250, 110)),
    ], 'Kepala ondel-ondel lebih besar dari badan.'),
    outline('crown', 'Gambar kembang kelapa di atas kepala.', [
      guide('crown', 'M 500 140 L 420 40 L 470 70 M 500 140 L 500 20 L 545 55 M 500 140 L 590 45 L 545 80'),
    ], 'Tiga daun menempel di atas kepala.'),
    outline('eyes', 'Gambar dua mata di wajah.', [
      guide('eye-left', circle(460, 245, 12)),
      guide('eye-right', circle(540, 245, 12)),
    ], 'Dua lingkaran di wajah yang besar.'),
    outline('arms', 'Gambar dua lengan di samping sarung.', [
      guide('arm-left', 'M 455 420 C 320 450 250 540 270 640 L 315 645 C 295 545 360 470 490 450'),
      guide('arm-right', 'M 545 420 C 680 450 750 540 730 640 L 685 645 C 705 545 640 470 510 450'),
    ], 'Lengan di luar sarung, menempel di samping.'),
    colorStep('color-body', 'Warnai pakaian dan lengan.', ['body', 'arm-left', 'arm-right'], RED, 'Isi badan, lalu kedua lengan.', 48),
    colorStep('color-head', 'Warnai wajah.', ['head'], SKIN, 'Isi lingkaran kepala.', 32),
    colorStep('color-crown', 'Warnai mahkota.', ['crown'], GOLD, 'Isi segitiga.', 24),
    colorStep('color-eyes', 'Warnai mata.', ['eye-left', 'eye-right'], INK, 'Isi kedua mata.', 12),
  ],
});

export const PINISI_LESSON: LessonPackage = packageLesson({
  id: 'perahu-pinisi',
  title: 'Pinisi',
  subtitle: 'Lambung perahu, lalu tiang dan layar',
  contentVersion: '1.2.0',
  colorRegions: [
    region('hull', 'Lambung', 'M 80 520 L 900 400 L 840 510 L 140 570 Z', BROWN),
    region('sail-main', 'Layar utama atas', 'M 520 120 L 340 145 L 340 250 L 520 235 Z', CREAM),
    region('sail-main-low', 'Layar utama bawah', 'M 520 260 L 360 285 L 360 400 L 520 385 Z', CREAM),
    region('sail-front', 'Layar haluan atas', 'M 700 100 L 860 140 L 860 230 L 700 210 Z', CREAM),
    region('sail-front-low', 'Layar haluan bawah', 'M 700 250 L 850 285 L 850 370 L 700 350 Z', CREAM),
  ],
  steps: [
    outline('hull', 'Gambar lambung perahu yang melengkung.', [
      guide('hull', 'M 80 520 L 900 400 L 840 510 L 140 570 Z'),
    ], 'Haluan di kanan lebih tinggi.'),
    outline('mast', 'Gambar tiang utama.', [
      guide('mast', 'M 520 456 L 520 80'),
    ], 'Tiang tinggi di tengah, menempel di geladak.'),
    outline('mast-fore', 'Gambar tiang haluan.', [
      guide('mast-fore', 'M 700 429 L 700 60'),
    ], 'Tiang kedua, lebih ke depan.'),
    outline('sail-main', 'Gambar dua layar pada tiang utama.', [
      guide('sail-main', 'M 520 120 L 340 145 L 340 250 L 520 235 Z'),
      guide('sail-main-low', 'M 520 260 L 360 285 L 360 400 L 520 385 Z'),
    ], 'Layar tinggi, satu di atas dan satu di bawah.'),
    outline('sail-front', 'Gambar dua layar pada tiang haluan.', [
      guide('sail-front', 'M 700 100 L 860 140 L 860 230 L 700 210 Z'),
      guide('sail-front-low', 'M 700 250 L 850 285 L 850 370 L 700 350 Z'),
    ], 'Layar di depan, tidak menembus tiang.'),
    colorStep('color-hull', 'Warnai lambung.', ['hull'], BROWN, 'Isi badan perahu.', 48),
    colorStep('color-sails', 'Warnai layar.', ['sail-main', 'sail-main-low', 'sail-front', 'sail-front-low'], CREAM, 'Empat layar, satu warna.', 32),
  ],
});

export function packLesson(id: string): LessonPackage | undefined {
  return NUSANTARA_LESSONS.find((lesson) => lesson.id === id);
}

export const NUSANTARA_LESSONS: readonly LessonPackage[] = [
  GUNUNGAN_LESSON,
  RUMAH_GADANG_LESSON,
  KAWUNG_LESSON,
  KOMODO_LESSON,
  ORANGUTAN_LESSON,
  BECAK_LESSON,
  ONDEL_LESSON,
  PINISI_LESSON,
];
