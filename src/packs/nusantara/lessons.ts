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
const FUR = '#c46a32';
const GREEN = '#2f7d4a';
const OLIVE = '#6d7a3e';
const TONGUE = '#c45a4a';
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

const KOMODO_BODY = ellipse(520, 455, 155, 72);
const KOMODO_HEAD = 'M 650 415 C 730 365 840 375 890 420 C 820 460 730 490 655 485';
const KOMODO_TAIL = 'M 380 420 C 220 390 80 430 30 530 C 90 490 230 470 390 485';
const KOMODO_LEG_1 = 'M 400 515 C 350 555 320 590 345 620 L 400 612 C 375 575 390 545 445 520';
const KOMODO_LEG_2 = 'M 470 520 C 450 575 430 620 470 645 L 520 632 C 490 595 500 555 530 525';
const KOMODO_LEG_3 = 'M 560 515 C 590 570 620 610 670 625 L 690 595 C 650 580 620 545 590 512';
const KOMODO_LEG_4 = 'M 610 500 C 660 545 700 575 750 580 L 755 550 C 710 545 670 520 640 498';

export const KOMODO_LESSON: LessonPackage = packageLesson({
  id: 'komodo',
  title: 'Komodo',
  subtitle: 'Badan rendah, ekor panjang, lalu kaki',
  contentVersion: '1.4.0',
  colorRegions: [
    region('body', 'Badan', `${KOMODO_BODY} Z`, OLIVE),
    region('head', 'Kepala', KOMODO_HEAD, OLIVE),
    region('tail', 'Ekor', KOMODO_TAIL, OLIVE),
    region('leg-1', 'Kaki', KOMODO_LEG_1, OLIVE),
    region('leg-2', 'Kaki', KOMODO_LEG_2, OLIVE),
    region('leg-3', 'Kaki', KOMODO_LEG_3, OLIVE),
    region('leg-4', 'Kaki', KOMODO_LEG_4, OLIVE),
    region('spot-a', 'Bintik', `${ellipse(470, 440, 14, 10)} Z`, '#4e5a2c'),
    region('spot-b', 'Bintik', `${ellipse(540, 470, 12, 9)} Z`, '#4e5a2c'),
    region('eye', 'Mata', `${circle(800, 415, 7)} Z`, INK),
    region('tongue', 'Lidah', 'M 888 418 L 940 400 L 930 418 L 888 428 L 945 445 L 930 428 Z', TONGUE),
  ],
  steps: [
    outline('body', 'Gambar badan komodo yang rendah dan berat.', [
      guide('body', KOMODO_BODY),
    ], 'Lonjong, lebih panjang ke samping.'),
    outline('head', 'Gambar kepala yang pipih dan moncongnya.', [
      guide('head', KOMODO_HEAD),
    ], 'Lebar, lalu membulat di ujung.'),
    outline('tail', 'Gambar ekor yang panjang dan meruncing.', [
      guide('tail', KOMODO_TAIL),
    ], 'Sepanjang badan, ujungnya lancip.'),
    outline('legs', 'Gambar empat kaki pendek yang menekuk.', [
      guide('leg-1', KOMODO_LEG_1),
      guide('leg-2', KOMODO_LEG_2),
      guide('leg-3', KOMODO_LEG_3),
      guide('leg-4', KOMODO_LEG_4),
    ], 'Kaki belakang dulu, lalu kaki depan, dengan cakar.'),
    outline('tongue', 'Gambar lidah yang bercabang.', [
      guide('tongue', 'M 888 418 L 940 400 L 930 418 M 888 428 L 945 445 L 930 428'),
    ], 'Dua cabang dari ujung moncong.'),
    outline('eye', 'Gambar mata dan bintik di badan.', [
      guide('eye', circle(800, 415, 7)),
      guide('spot-a', ellipse(470, 440, 14, 10)),
      guide('spot-b', ellipse(540, 470, 12, 9)),
    ], 'Mata di kepala. Bintik di dalam badan.'),
    colorStep('color-body', 'Warnai komodo.', ['body', 'head', 'tail', 'leg-1', 'leg-2', 'leg-3', 'leg-4'], OLIVE, 'Satu warna zaitun untuk badan, kepala, ekor, dan kaki.', 48),
    colorStep('color-spots', 'Warnai bintik.', ['spot-a', 'spot-b'], '#4e5a2c', 'Bintik di dalam badan.', 16),
    colorStep('color-eye', 'Warnai mata.', ['eye'], INK, 'Isi mata.', 12),
    colorStep('color-tongue', 'Warnai lidah.', ['tongue'], TONGUE, 'Lidah yang bercabang.', 12),
  ],
});

export const ORANGUTAN_LESSON: LessonPackage = packageLesson({
  id: 'orangutan',
  title: 'Orangutan',
  subtitle: 'Badan duduk, lengan panjang, lalu kaki',
  contentVersion: '1.4.0',
  colorRegions: [
    region('body', 'Badan', `${ellipse(500, 450, 115, 125)} Z`, FUR),
    region('head', 'Kepala', `${circle(500, 228, 95)} Z`, FUR),
    region('tuft-left', 'Bulu', `${circle(430, 145, 16)} Z`, FUR),
    region('tuft-mid', 'Bulu', `${circle(500, 115, 16)} Z`, FUR),
    region('tuft-right', 'Bulu', `${circle(570, 145, 16)} Z`, FUR),
    region('arm-left', 'Lengan kiri', 'M 400 390 C 300 480 250 600 280 710 L 345 720 C 310 600 350 490 455 420', FUR),
    region('arm-right', 'Lengan kanan', 'M 600 390 C 700 480 750 600 720 710 L 655 720 C 690 600 650 490 545 420', FUR),
    region('leg-left', 'Kaki kiri', 'M 430 545 C 350 590 340 660 420 680 L 470 665 C 400 640 420 590 490 550', FUR),
    region('leg-right', 'Kaki kanan', 'M 570 545 C 650 590 660 660 580 680 L 530 665 C 600 640 580 590 510 550', FUR),
    region('face', 'Wajah', `${circle(500, 235, 52)} Z`, SKIN),
    region('muzzle', 'Moncong', `${ellipse(500, 268, 32, 20)} Z`, '#d7a07a'),
    region('eye-left', 'Mata kiri', `${circle(478, 225, 7)} Z`, INK),
    region('eye-right', 'Mata kanan', `${circle(522, 225, 7)} Z`, INK),
  ],
  steps: [
    outline('body', 'Gambar badan orangutan yang duduk.', [
      guide('body', ellipse(500, 450, 115, 125)),
    ], 'Badan bulat di tengah.'),
    outline('head', 'Gambar kepala bulat di atas badan.', [
      guide('head', circle(500, 228, 95)),
    ], 'Kepala menempel di atas badan.'),
    outline('arms', 'Gambar dua lengan panjang sampai ke tanah.', [
      guide('arm-left', 'M 400 390 C 300 480 250 600 280 710 L 345 720 C 310 600 350 490 455 420'),
      guide('arm-right', 'M 600 390 C 700 480 750 600 720 710 L 655 720 C 690 600 650 490 545 420'),
    ], 'Dari bahu, lalu telapak di ujungnya.'),
    outline('legs', 'Gambar dua kaki pendek yang menekuk.', [
      guide('leg-left', 'M 430 545 C 350 590 340 660 420 680 L 470 665 C 400 640 420 590 490 550'),
      guide('leg-right', 'M 570 545 C 650 590 660 660 580 680 L 530 665 C 600 640 580 590 510 550'),
    ], 'Kaki di depan badan, dengan telapak.'),
    outline('face', 'Gambar wajah dan moncong di dalam kepala.', [
      guide('face', circle(500, 235, 52)),
      guide('muzzle', ellipse(500, 268, 32, 20)),
    ], 'Wajah bulat, moncong di bawahnya.'),
    outline('eyes', 'Gambar mata dan jumbai bulu.', [
      guide('eye-left', circle(478, 225, 7)),
      guide('eye-right', circle(522, 225, 7)),
      guide('tuft-left', circle(430, 145, 16)),
      guide('tuft-mid', circle(500, 115, 16)),
      guide('tuft-right', circle(570, 145, 16)),
    ], 'Mata di wajah. Jumbai menempel di atas kepala.'),
    colorStep('color-fur', 'Warnai bulu.', ['body', 'head', 'arm-left', 'arm-right', 'leg-left', 'leg-right', 'tuft-left', 'tuft-mid', 'tuft-right'], FUR, 'Badan, kepala, lengan, kaki, dan jumbai.', 48),
    colorStep('color-face', 'Warnai wajah.', ['face', 'muzzle'], SKIN, 'Wajah, lalu moncong.', 28),
    colorStep('color-eyes', 'Warnai mata.', ['eye-left', 'eye-right'], INK, 'Isi kedua mata.', 12),
  ],
});

const BECAK_FRAME = 'M 520 400 L 748 530 L 720 490 L 520 430 Z';
const BECAK_POST = 'M 640 340 L 640 470 L 690 485 L 690 340 Z';
const BECAK_HANDLE = 'M 520 340 L 630 250 L 650 275 L 520 365 Z';
const BECAK_WHEEL = circle(800, 530, 52);

export const BECAK_LESSON: LessonPackage = packageLesson({
  id: 'becak',
  title: 'Becak',
  subtitle: 'Tempat duduk di depan, sepeda di belakang',
  contentVersion: '1.4.0',
  colorRegions: [
    region('cabin', 'Tempat duduk', box(120, 310, 400, 150), GREEN),
    region('hood', 'Kap', 'M 150 310 Q 320 70 490 310 Z', RED),
    region('seat', 'Jok penumpang', box(190, 350, 180, 55), BROWN),
    region('saddle', 'Sadel', 'M 620 300 Q 690 245 770 305 L 755 345 Q 690 328 635 345 Z', BROWN),
    region('fork', 'Rangka', BECAK_FRAME, BROWN),
    region('post-mid', 'Tiang sadel', BECAK_POST, BROWN),
    region('handle', 'Setang', BECAK_HANDLE, BROWN),
    region('wheel-mid', 'Roda depan kiri', `${circle(210, 498, 38)} Z`, '#d5d5d5'),
    region('wheel-front', 'Roda depan kanan', `${circle(390, 498, 38)} Z`, '#d5d5d5'),
    region('wheel-back', 'Roda belakang', `${BECAK_WHEEL} Z`, '#d5d5d5'),
    region('hub', 'Nap', `${circle(800, 530, 10)} Z`, INK),
  ],
  steps: [
    outline('cabin', 'Gambar kotak tempat duduk penumpang di depan.', [
      guide('cabin', box(120, 310, 400, 150)),
    ], 'Kotak besar di depan.'),
    outline('hood', 'Gambar kap yang melengkung di atas jok.', [
      guide('hood', 'M 150 310 Q 320 70 490 310 Z'),
    ], 'Atap menempel di atas kotak.'),
    outline('seat', 'Gambar jok penumpang dan sadel pengayuh.', [
      guide('seat', box(190, 350, 180, 55)),
      guide('saddle', 'M 620 300 Q 690 245 770 305 L 755 345 Q 690 328 635 345 Z'),
    ], 'Jok di dalam kotak. Sadel di belakang.'),
    outline('wheels', 'Gambar dua roda depan dan roda belakang.', [
      guide('wheel-mid', circle(210, 498, 38)),
      guide('wheel-front', circle(390, 498, 38)),
      guide('wheel-back', BECAK_WHEEL),
    ], 'Dua roda di bawah jok, satu roda di belakang.'),
    outline('fork', 'Gambar rangka sepeda yang tebal.', [
      guide('fork', BECAK_FRAME),
      guide('post-mid', BECAK_POST),
      guide('handle', BECAK_HANDLE),
    ], 'Rangka ke roda belakang, tiang sadel, dan setang di punggung jok.'),
    outline('spokes', 'Gambar jari-jari dan nap roda belakang.', [
      guide('spoke-n', 'M 800 530 L 800 478'),
      guide('spoke-s', 'M 800 530 L 800 582'),
      guide('spoke-e', 'M 800 530 L 852 530'),
      guide('spoke-w', 'M 800 530 L 748 530'),
      guide('hub', circle(800, 530, 10)),
    ], 'Empat jari-jari dari tengah ke lingkaran roda.'),
    colorStep('color-cabin', 'Warnai tempat duduk.', ['cabin'], GREEN, 'Isi kotak penumpang.', 44),
    colorStep('color-hood', 'Warnai kap.', ['hood'], RED, 'Isi atap lengkung.', 32),
    colorStep('color-seat', 'Warnai jok dan rangka.', ['seat', 'saddle', 'fork', 'post-mid', 'handle'], BROWN, 'Jok, sadel, lalu rangka.', 24),
    colorStep('color-wheels', 'Warnai roda.', ['wheel-mid', 'wheel-front', 'wheel-back'], '#d5d5d5', 'Ban yang terang, supaya jari-jari kelihatan.', 22),
    colorStep('color-hub', 'Warnai nap.', ['hub'], INK, 'Lingkaran kecil di tengah roda.', 12),
  ],
});

export const ONDEL_LESSON: LessonPackage = packageLesson({
  id: 'ondel-ondel',
  title: 'Ondel-ondel',
  subtitle: 'Topeng besar, kembang kelapa, lalu sarung',
  contentVersion: '1.4.0',
  colorRegions: [
    region('sarong', 'Sarung', 'M 370 390 L 340 710 L 660 710 L 630 390 Z', '#2f6b45'),
    region('band', 'Pita', 'M 365 630 L 635 630 L 645 665 L 355 665 Z', GOLD),
    region('collar', 'Bahu', 'M 300 340 Q 500 280 700 340 L 630 390 L 370 390 Z', GOLD),
    region('head', 'Wajah', `${circle(500, 200, 100)} Z`, RED),
    region('blossom-mid', 'Bunga', `${circle(500, 28, 11)} Z`, GOLD),
    region('blossom-l', 'Bunga', `${circle(378, 48, 10)} Z`, GOLD),
    region('blossom-r', 'Bunga', `${circle(622, 48, 10)} Z`, GOLD),
    region('blossom-ll', 'Bunga', `${circle(318, 70, 10)} Z`, GOLD),
    region('blossom-rr', 'Bunga', `${circle(682, 70, 10)} Z`, GOLD),
    region('eye-left', 'Mata kiri', `${circle(462, 190, 20)} Z`, '#f4f1ea'),
    region('eye-right', 'Mata kanan', `${circle(538, 190, 20)} Z`, '#f4f1ea'),
    region('pupil-left', 'Pupil kiri', `${circle(462, 192, 8)} Z`, INK),
    region('pupil-right', 'Pupil kanan', `${circle(538, 192, 8)} Z`, INK),
    region('arm-left', 'Lengan kiri', 'M 360 380 C 270 420 240 520 270 660 L 315 665 C 285 530 310 440 390 400', '#2f6b45'),
    region('arm-right', 'Lengan kanan', 'M 640 380 C 730 420 760 520 730 660 L 685 665 C 715 530 690 440 610 400', '#2f6b45'),
  ],
  steps: [
    outline('sarong', 'Gambar sarung panjang sampai ke bawah.', [
      guide('sarong', 'M 370 390 L 340 710 L 660 710 L 630 390 Z'),
    ], 'Badan ondel-ondel, lebar di bawah.'),
    outline('collar', 'Gambar bahu yang lebar.', [
      guide('collar', 'M 300 340 Q 500 280 700 340 L 630 390 L 370 390 Z'),
    ], 'Lebih lebar dari sarung, menempel di atasnya.'),
    outline('head', 'Gambar topeng wajah yang besar dan merah.', [
      guide('head', circle(500, 200, 100)),
    ], 'Wajah bulat menempel di atas bahu.'),
    outline('crown', 'Gambar kembang kelapa, banyak tangkai.', [
      guide('crown', 'M 500 100 L 500 39 M 455 115 L 390 55 M 545 115 L 610 55 M 420 135 L 330 78 M 580 135 L 670 78 M 390 160 L 300 115 M 610 160 L 700 115'),
      guide('blossom', circle(500, 28, 11)),
      guide('blossom-l', circle(378, 48, 10)),
      guide('blossom-r', circle(622, 48, 10)),
      guide('blossom-ll', circle(318, 70, 10)),
      guide('blossom-rr', circle(682, 70, 10)),
    ], 'Tangkai dari atas kepala, bunga di setiap ujung.'),
    outline('arms', 'Gambar dua lengan di samping sarung.', [
      guide('arm-left', 'M 360 380 C 270 420 240 520 270 660 L 315 665 C 285 530 310 440 390 400'),
      guide('arm-right', 'M 640 380 C 730 420 760 520 730 660 L 685 665 C 715 530 690 440 610 400'),
    ], 'Lengan menggantung di luar sarung.'),
    outline('eyes', 'Gambar mata, alis, kumis, dan pita sarung.', [
      guide('eye-left', circle(462, 190, 20)),
      guide('eye-right', circle(538, 190, 20)),
      guide('pupil-left', circle(462, 192, 8)),
      guide('pupil-right', circle(538, 192, 8)),
      guide('brow-left', 'M 438 162 Q 462 145 488 162'),
      guide('brow-right', 'M 512 162 Q 538 145 562 162'),
      guide('moustache', 'M 455 235 Q 500 258 545 235'),
      guide('band', 'M 365 630 L 635 630 L 645 665 L 355 665 Z'),
    ], 'Mata besar, alis, kumis. Pita di dalam sarung.'),
    colorStep('color-body', 'Warnai sarung dan lengan.', ['sarong', 'arm-left', 'arm-right'], '#2f6b45', 'Sarung dulu, lalu kedua lengan.', 48),
    colorStep('color-head', 'Warnai wajah.', ['head'], RED, 'Wajah ondel-ondel laki-laki berwarna merah.', 32),
    colorStep('color-crown', 'Warnai kembang kelapa dan bahu.', ['collar', 'blossom-mid', 'blossom-l', 'blossom-r', 'blossom-ll', 'blossom-rr', 'band'], GOLD, 'Bahu, tangkai, bunga, dan pita.', 24),
    colorStep('color-eyes', 'Warnai mata.', ['eye-left', 'eye-right'], '#f4f1ea', 'Bagian putih mata.', 16),
    colorStep('color-pupils', 'Warnai pupil.', ['pupil-left', 'pupil-right'], INK, 'Lingkaran hitam di dalam mata.', 12),
  ],
});

export const PINISI_LESSON: LessonPackage = packageLesson({
  id: 'perahu-pinisi',
  title: 'Pinisi',
  subtitle: 'Lambung dalam, dua tiang, lalu layar',
  contentVersion: '1.4.0',
  colorRegions: [
    region('hull', 'Lambung', 'M 60 540 L 360 500 L 680 470 L 860 430 Q 980 350 920 450 L 840 530 L 180 620 L 70 580 Z', BROWN),
    region('sail-main', 'Layar atas', 'M 360 120 L 620 135 L 620 250 L 360 265 Z', CREAM),
    region('sail-main-low', 'Layar bawah', 'M 360 285 L 620 300 L 620 420 L 360 430 Z', CREAM),
    region('sail-front', 'Layar haluan atas', 'M 620 110 L 900 380 L 620 200 Z', CREAM),
    region('sail-front-low', 'Layar haluan tengah', 'M 620 220 L 860 420 L 620 320 Z', CREAM),
    region('sail-jib', 'Layar haluan bawah', 'M 620 345 L 760 430 L 620 415 Z', CREAM),
  ],
  steps: [
    outline('hull', 'Gambar lambung yang dalam, dengan haluan naik.', [
      guide('hull', 'M 60 540 L 360 500 L 680 470 L 860 430 Q 980 350 920 450 L 840 530 L 180 620 L 70 580 Z'),
    ], 'Badan perahu tinggi. Haluan di kanan meruncing ke atas.'),
    outline('mast', 'Gambar dua tiang di atas geladak.', [
      guide('mast', 'M 360 500 L 360 70'),
      guide('mast-fore', 'M 620 478 L 620 60'),
    ], 'Tiang berdiri di garis geladak.'),
    outline('sail-main', 'Gambar dua layar di antara tiang.', [
      guide('sail-main', 'M 360 120 L 620 135 L 620 250 L 360 265 Z'),
      guide('sail-main-low', 'M 360 285 L 620 300 L 620 420 L 360 430 Z'),
    ], 'Layar trapesium. Satu sisi di tiap tiang. Tidak saling menumpuk.'),
    outline('sail-front', 'Gambar tiga layar segitiga ke haluan.', [
      guide('sail-front', 'M 620 110 L 900 380 L 620 200 Z'),
      guide('sail-front-low', 'M 620 220 L 860 420 L 620 320 Z'),
      guide('sail-jib', 'M 620 345 L 760 430 L 620 415 Z'),
    ], 'Dari tiang depan ke haluan, satu di atas yang lain.'),
    outline('bowsprit', 'Gambar cucur dan garis papan.', [
      guide('bowsprit', 'M 900 400 L 980 340'),
      guide('plank-1', 'M 150 560 L 620 515'),
      guide('plank-2', 'M 160 585 L 560 545'),
    ], 'Cucur di ujung haluan. Garis papan di dalam lambung.'),
    colorStep('color-hull', 'Warnai lambung.', ['hull'], BROWN, 'Isi badan perahu yang dalam.', 48),
    colorStep('color-sails', 'Warnai layar.', ['sail-main', 'sail-main-low', 'sail-front', 'sail-front-low', 'sail-jib'], CREAM, 'Lima layar, satu warna.', 32),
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
