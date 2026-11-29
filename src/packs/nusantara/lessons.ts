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
    region('roof', 'Atap', 'M 280 420 Q 300 260 350 185 Q 400 300 450 205 Q 500 115 550 205 Q 600 300 650 185 Q 700 260 720 420 Z', RED),
    region('door', 'Pintu', box(450, 480, 100, 140), BROWN),
    region('window', 'Jendela', box(340, 470, 70, 70), BLUE),
  ],
  steps: [
    outline('walls', 'Gambar persegi besar untuk dinding.', [
      guide('walls', box(280, 420, 440, 200)),
    ], 'Ini badan rumah.'),
    outline('stilts', 'Gambar balok lantai dan dua tiang.', [
      guide('beam', 'M 360 620 L 360 655 L 640 655 L 640 620'),
      guide('stilt-left', 'M 420 655 L 420 745'),
      guide('stilt-right', 'M 580 655 L 580 745'),
    ], 'Balok di bawah rumah, lalu tiang yang menopangnya.'),
    outline('roof', 'Gambar atap gonjong yang melengkung ke atas.', [
      guide('roof', 'M 280 420 Q 300 260 350 185 Q 400 300 450 205 Q 500 115 550 205 Q 600 300 650 185 Q 700 260 720 420 Z'),
    ], 'Empat tanduk halus, ujungnya menjulang.'),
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

function kawungTile(cx: number, cy: number, name: string): { guides: ReturnType<typeof guide>[]; regions: ReturnType<typeof region>[] } {
  const north = ellipse(cx, cy - 62, 22, 40);
  const east = ellipse(cx + 62, cy, 40, 22);
  const south = ellipse(cx, cy + 62, 22, 40);
  const west = ellipse(cx - 62, cy, 40, 22);
  const seed = circle(cx, cy, 12);
  return {
    guides: [
      guide(`${name}-n`, north),
      guide(`${name}-e`, east),
      guide(`${name}-s`, south),
      guide(`${name}-w`, west),
    ],
    regions: [
      region(`${name}-n`, 'Kelopak', `${north} Z`, BROWN),
      region(`${name}-e`, 'Kelopak', `${east} Z`, BROWN),
      region(`${name}-s`, 'Kelopak', `${south} Z`, BROWN),
      region(`${name}-w`, 'Kelopak', `${west} Z`, BROWN),
      region(`${name}-seed`, 'Biji', `${seed} Z`, INK),
    ],
  };
}

const KAWUNG_A = kawungTile(320, 260, 'a');
const KAWUNG_B = kawungTile(680, 260, 'b');
const KAWUNG_C = kawungTile(320, 520, 'c');
const KAWUNG_D = kawungTile(680, 520, 'd');
const KAWUNG_SEEDS = [
  guide('a-seed', circle(320, 260, 12)),
  guide('b-seed', circle(680, 260, 12)),
  guide('c-seed', circle(320, 520, 12)),
  guide('d-seed', circle(680, 520, 12)),
];

export const KAWUNG_LESSON: LessonPackage = packageLesson({
  id: 'batik-kawung',
  title: 'Batik Kawung',
  subtitle: 'Empat buah aren, diulang empat kali',
  contentVersion: '1.3.0',
  colorRegions: [
    region('frame', 'Bingkai', box(140, 80, 720, 600), CREAM),
    ...KAWUNG_A.regions,
    ...KAWUNG_B.regions,
    ...KAWUNG_C.regions,
    ...KAWUNG_D.regions,
  ],
  steps: [
    outline('frame', 'Gambar persegi besar untuk kain.', [
      guide('frame', box(140, 80, 720, 600)),
    ], 'Ini tepi kain.'),
    outline('petals', 'Gambar empat lonjong seperti buah aren.', [
      ...KAWUNG_A.guides,
    ], 'Atas, kanan, bawah, kiri, mengelilingi satu titik.'),
    outline('tile-b', 'Ulangi di kanan atas.', [
      ...KAWUNG_B.guides,
    ], 'Motif yang sama, di samping yang pertama.'),
    outline('tile-c', 'Ulangi di kiri bawah.', [
      ...KAWUNG_C.guides,
    ], 'Motif yang sama, di bawah yang pertama.'),
    outline('tile-d', 'Ulangi di kanan bawah.', [
      ...KAWUNG_D.guides,
    ], 'Motif yang sama, di pojok terakhir.'),
    outline('seed', 'Gambar biji di tengah setiap motif.', KAWUNG_SEEDS, 'Lingkaran kecil di pusat setiap salib.'),
    colorStep('color-frame', 'Warnai kain.', ['frame'], CREAM, 'Isi di antara motif.', 56),
    colorStep('color-petals', 'Warnai kelopak.', [
      ...KAWUNG_A.regions, ...KAWUNG_B.regions, ...KAWUNG_C.regions, ...KAWUNG_D.regions,
    ].filter((item) => item.id.endsWith('-n') || item.id.endsWith('-e') || item.id.endsWith('-s') || item.id.endsWith('-w')).map((item) => item.id), BROWN, 'Satu warna untuk semua kelopak.', 28),
    colorStep('color-seed', 'Warnai biji.', ['a-seed', 'b-seed', 'c-seed', 'd-seed'], INK, 'Empat biji di pusat.', 14),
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
    region('arm-left', 'Lengan kiri', 'M 420 400 C 340 500 300 640 320 730 L 390 745 C 370 650 390 520 455 440', BROWN),
    region('arm-right', 'Lengan kanan', 'M 580 400 C 660 500 700 640 680 730 L 610 745 C 630 650 610 520 545 440', BROWN),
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
    outline('arms', 'Gambar dua lengan yang menjuntai dari bahu.', [
      guide('arm-left', 'M 420 400 C 340 500 300 640 320 730 L 390 745 C 370 650 390 520 455 440'),
      guide('arm-right', 'M 580 400 C 660 500 700 640 680 730 L 610 745 C 630 650 610 520 545 440'),
    ], 'Lengan panjang dari bahu, dengan telapak di bawah.'),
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
  contentVersion: '1.3.0',
  colorRegions: [
    region('cabin', 'Tempat duduk', box(120, 310, 400, 150), GREEN),
    region('hood', 'Kap', 'M 150 310 Q 320 80 490 310 Z', RED),
    region('seat', 'Jok penumpang', box(200, 350, 190, 55), BROWN),
    region('saddle', 'Jok pengayuh', 'M 640 285 Q 690 245 750 285 L 740 318 Q 690 305 650 318 Z', BROWN),
    region('wheel-mid', 'Roda depan kiri', `${circle(220, 500, 40)} Z`, INK),
    region('wheel-front', 'Roda depan kanan', `${circle(400, 500, 40)} Z`, INK),
    region('wheel-back', 'Roda pengayuh', `${circle(820, 530, 50)} Z`, INK),
  ],
  steps: [
    outline('cabin', 'Gambar kotak tempat duduk penumpang.', [
      guide('cabin', box(120, 310, 400, 150)),
    ], 'Kotak besar di depan.'),
    outline('hood', 'Gambar kap di atas tempat duduk.', [
      guide('hood', 'M 150 310 Q 320 80 490 310 Z'),
    ], 'Atap lengkung menempel di atas kotak.'),
    outline('seat', 'Gambar jok penumpang dan jok pengayuh.', [
      guide('seat', box(200, 350, 190, 55)),
      guide('saddle', 'M 640 285 Q 690 245 750 285 L 740 318 Q 690 305 650 318 Z'),
    ], 'Jok di dalam kotak, dan sadel pengayuh di belakang.'),
    outline('wheels', 'Gambar dua roda depan dan roda pengayuh.', [
      guide('wheel-mid', circle(220, 500, 40)),
      guide('wheel-front', circle(400, 500, 40)),
      guide('wheel-back', circle(820, 530, 50)),
    ], 'Dua roda di bawah kotak, satu roda di belakang.'),
    outline('fork', 'Gambar rangka, setang, dan tiang sadel.', [
      guide('fork', 'M 520 420 L 773 504'),
      guide('post-mid', 'M 690 318 L 690 468'),
      guide('handle', 'M 520 350 L 600 270 L 650 300'),
    ], 'Garis dari kotak ke roda, tiang ke sadel, dan setang.'),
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
  contentVersion: '1.3.0',
  colorRegions: [
    region('body', 'Badan', box(400, 305, 200, 155), RED),
    region('sarong', 'Sarung', 'M 395 460 L 320 690 L 680 690 L 605 460 Z', RED),
    region('head', 'Kepala', `${circle(500, 205, 100)} Z`, SKIN),
    region('crown', 'Kembang kelapa', 'M 500 105 L 500 42 M 460 125 L 390 55 M 540 125 L 610 55 M 430 155 L 350 100 M 570 155 L 650 100 M 500 30 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0 M 378 55 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0 M 622 55 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0 M 338 100 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0 M 662 100 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0', GOLD),
    region('eye-left', 'Mata kiri', `${circle(465, 200, 12)} Z`, INK),
    region('eye-right', 'Mata kanan', `${circle(535, 200, 12)} Z`, INK),
    region('arm-left', 'Lengan kiri', 'M 400 360 C 320 390 280 480 300 590 L 345 595 C 325 490 360 420 400 400', RED),
    region('arm-right', 'Lengan kanan', 'M 600 360 C 680 390 720 480 700 590 L 655 595 C 675 490 640 420 600 400', RED),
  ],
  steps: [
    outline('body', 'Gambar badan ondel-ondel.', [
      guide('body', box(400, 305, 200, 155)),
    ], 'Badan di bawah kepala.'),
    outline('sarong', 'Gambar sarung di bawah badan.', [
      guide('sarong', 'M 395 460 L 320 690 L 680 690 L 605 460 Z'),
    ], 'Lebar di bawah, menempel di badan.'),
    outline('head', 'Gambar wajah bulat yang besar.', [
      guide('head', circle(500, 205, 100)),
    ], 'Kepala menempel di atas badan.'),
    outline('crown', 'Gambar kembang kelapa di atas kepala.', [
      guide('crown', 'M 500 105 L 500 42 M 460 125 L 390 55 M 540 125 L 610 55 M 430 155 L 350 100 M 570 155 L 650 100 M 500 30 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0 M 378 55 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0 M 622 55 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0 M 338 100 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0 M 662 100 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0'),
    ], 'Lima tangkai dari kepala, dengan bunga kecil di ujungnya.'),
    outline('eyes', 'Gambar dua mata di wajah.', [
      guide('eye-left', circle(465, 200, 12)),
      guide('eye-right', circle(535, 200, 12)),
    ], 'Dua lingkaran di wajah yang besar.'),
    outline('arms', 'Gambar dua lengan di samping badan.', [
      guide('arm-left', 'M 400 360 C 320 390 280 480 300 590 L 345 595 C 325 490 360 420 400 400'),
      guide('arm-right', 'M 600 360 C 680 390 720 480 700 590 L 655 595 C 675 490 640 420 600 400'),
    ], 'Lengan di samping badan, bukan di dalam sarung.'),
    colorStep('color-body', 'Warnai badan, sarung, dan lengan.', ['body', 'sarong', 'arm-left', 'arm-right'], RED, 'Badan dulu, lalu sarung dan kedua lengan.', 48),
    colorStep('color-head', 'Warnai wajah.', ['head'], SKIN, 'Isi lingkaran kepala.', 32),
    colorStep('color-crown', 'Warnai mahkota.', ['crown'], GOLD, 'Isi segitiga.', 24),
    colorStep('color-eyes', 'Warnai mata.', ['eye-left', 'eye-right'], INK, 'Isi kedua mata.', 12),
  ],
});

export const PINISI_LESSON: LessonPackage = packageLesson({
  id: 'perahu-pinisi',
  title: 'Pinisi',
  subtitle: 'Lambung perahu, lalu tiang dan layar',
  contentVersion: '1.3.0',
  colorRegions: [
    region('hull', 'Lambung', 'M 70 530 C 240 575 620 575 820 490 C 940 430 990 350 930 450 C 820 530 240 600 100 565 Z', BROWN),
    region('sail-main', 'Layar atas', 'M 430 150 L 640 165 L 640 300 L 430 315 Z', CREAM),
    region('sail-main-low', 'Layar bawah', 'M 430 335 L 640 350 L 640 460 L 430 470 Z', CREAM),
    region('sail-front', 'Layar haluan atas', 'M 640 130 L 930 360 L 640 220 Z', CREAM),
    region('sail-front-low', 'Layar haluan bawah', 'M 640 250 L 880 400 L 640 340 Z', CREAM),
  ],
  steps: [
    outline('hull', 'Gambar lambung dengan haluan yang naik.', [
      guide('hull', 'M 70 530 C 240 575 620 575 820 490 C 940 430 990 350 930 450 C 820 530 240 600 100 565 Z'),
    ], 'Haluan di kanan melengkung ke atas.'),
    outline('mast', 'Gambar tiang utama.', [
      guide('mast', 'M 430 560 L 430 90'),
    ], 'Tiang tinggi, menempel di geladak.'),
    outline('mast-fore', 'Gambar tiang depan.', [
      guide('mast-fore', 'M 640 536 L 640 80'),
    ], 'Tiang kedua, lebih dekat ke haluan.'),
    outline('sail-main', 'Gambar dua layar di antara kedua tiang.', [
      guide('sail-main', 'M 430 150 L 640 165 L 640 300 L 430 315 Z'),
      guide('sail-main-low', 'M 430 335 L 640 350 L 640 460 L 430 470 Z'),
    ], 'Layar trapesium, sisi kirinya di tiang utama dan sisi kanannya di tiang depan.'),
    outline('sail-front', 'Gambar dua layar segitiga di haluan.', [
      guide('sail-front', 'M 640 130 L 930 360 L 640 220 Z'),
      guide('sail-front-low', 'M 640 250 L 880 400 L 640 340 Z'),
    ], 'Segitiga dari tiang depan ke haluan.'),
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
