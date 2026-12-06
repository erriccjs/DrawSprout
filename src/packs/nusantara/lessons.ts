/**
 * Eight simple pictures with Indonesian subjects.
 *
 * The drawing is a how-to-draw page: one big shape, then parts, then colour.
 * A later part may overlap the one behind it. The playable outline stops at that edge.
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

function tube(x1: number, y1: number, x2: number, y2: number, width: number): string {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const px = (-(y2 - y1) / len) * (width / 2);
  const py = ((x2 - x1) / len) * (width / 2);
  const n = (value: number) => String(Math.round(value * 10) / 10);
  return `M ${n(x1 + px)} ${n(y1 + py)} L ${n(x2 + px)} ${n(y2 + py)} L ${n(x2 - px)} ${n(y2 - py)} L ${n(x1 - px)} ${n(y1 - py)} Z`;
}

/** A bent lizard leg. Three claws sit past the foot and do not fold back into the shin. */
function lizardLeg(
  hip: readonly [number, number],
  knee: readonly [number, number],
  toe: readonly [number, number],
  girth: number,
): string {
  const chain = [hip, knee, toe];
  const left: [number, number][] = [];
  const right: [number, number][] = [];
  for (let index = 0; index < chain.length; index += 1) {
    const prev = chain[Math.max(0, index - 1)]!;
    const next = chain[Math.min(chain.length - 1, index + 1)]!;
    const len = Math.hypot(next[0] - prev[0], next[1] - prev[1]) || 1;
    const nx = (-(next[1] - prev[1]) / len) * (girth / 2);
    const ny = ((next[0] - prev[0]) / len) * (girth / 2);
    const point = chain[index]!;
    left.push([point[0] + nx, point[1] + ny]);
    right.push([point[0] - nx, point[1] - ny]);
  }
  const shin = Math.hypot(toe[0] - knee[0], toe[1] - knee[1]) || 1;
  const dx = (toe[0] - knee[0]) / shin;
  const dy = (toe[1] - knee[1]) / shin;
  const toeL = left[2]!;
  const toeR = right[2]!;
  const claws: [number, number][] = [];
  for (let claw = 0; claw < 3; claw += 1) {
    const t0 = claw / 3;
    const t1 = (claw + 1) / 3;
    const ax = toeL[0] + (toeR[0] - toeL[0]) * t0;
    const ay = toeL[1] + (toeR[1] - toeL[1]) * t0;
    const bx = toeL[0] + (toeR[0] - toeL[0]) * t1;
    const by = toeL[1] + (toeR[1] - toeL[1]) * t1;
    claws.push([ax, ay], [(ax + bx) / 2 + dx * 18, (ay + by) / 2 + dy * 18], [bx, by]);
  }
  const ring = [...left, ...claws, ...[...right].reverse()];
  const n = (value: number) => value.toFixed(1);
  return `${ring.map((point, index) => `${index === 0 ? 'M' : 'L'} ${n(point[0])} ${n(point[1])}`).join(' ')} Z`;
}

function spokes(cx: number, cy: number, r: number, name: string): ReturnType<typeof guide>[] {
  return [
    guide(`${name}-n`, `M ${cx} ${cy} L ${cx} ${cy - r}`),
    guide(`${name}-e`, `M ${cx} ${cy} L ${cx + r} ${cy}`),
    guide(`${name}-s`, `M ${cx} ${cy} L ${cx} ${cy + r}`),
    guide(`${name}-w`, `M ${cx} ${cy} L ${cx - r} ${cy}`),
  ];
}

/** Low wide oval. Both ends stay thick so the tail and the head can join them. */
const KOMODO_BODY = 'M 320 448 C 470 408, 600 412, 700 448 L 700 558 C 600 602, 470 608, 320 572 C 235 548, 225 478, 320 448 Z';
/** Rounded and as tall as the body, with a short blunt snout. */
const KOMODO_HEAD = 'M 660 442 C 750 428, 840 458, 858 508 C 840 555, 750 578, 660 562 C 635 530, 635 472, 660 442 Z';
/** Thick where it leaves the body, then a point. */
const KOMODO_TAIL = 'M 300 455 C 150 468, 45 525, 22 590 C 70 530, 175 535, 315 578 Z';
const KOMODO_LEG_1 = lizardLeg([390, 545], [345, 615], [310, 670], 36);
const KOMODO_LEG_2 = lizardLeg([480, 552], [455, 628], [430, 682], 34);
const KOMODO_LEG_3 = lizardLeg([570, 548], [615, 622], [650, 675], 34);
const KOMODO_LEG_4 = lizardLeg([650, 538], [720, 605], [775, 655], 36);
const KOMODO_TONGUE = 'M 842 498 L 920 478 L 900 502 L 848 510 L 928 528 L 902 508 Z';
const KOMODO_SPOTS = [
  ['spot-a', 430, 490, 18, 12],
  ['spot-b', 510, 530, 16, 11],
  ['spot-c', 575, 485, 15, 10],
  ['spot-d', 480, 470, 13, 9],
  ['spot-e', 560, 545, 14, 9],
  ['spot-f', 390, 530, 12, 8],
] as const;

export const KOMODO_LESSON: LessonPackage = packageLesson({
  id: 'komodo',
  title: 'Komodo',
  subtitle: 'Badan gemuk, kepala tumpul, empat kaki',
  contentVersion: '1.6.0',
  colorRegions: [
    region('body', 'Badan', KOMODO_BODY, OLIVE),
    region('head', 'Kepala', KOMODO_HEAD, OLIVE),
    region('tail', 'Ekor', KOMODO_TAIL, OLIVE),
    region('leg-1', 'Kaki belakang', KOMODO_LEG_1, OLIVE),
    region('leg-2', 'Kaki belakang', KOMODO_LEG_2, OLIVE),
    region('leg-3', 'Kaki depan', KOMODO_LEG_3, OLIVE),
    region('leg-4', 'Kaki depan', KOMODO_LEG_4, OLIVE),
    ...KOMODO_SPOTS.map(([id, x, y, rx, ry]) => region(id, 'Bintik', `${ellipse(x, y, rx, ry)} Z`, '#4e5a2c')),
    region('eye', 'Mata', `${circle(790, 485, 8)} Z`, INK),
    region('tongue', 'Lidah', KOMODO_TONGUE, TONGUE),
  ],
  steps: [
    outline('body', 'Gambar badan komodo yang rendah dan lebar.', [
      guide('body', KOMODO_BODY),
    ], 'Lonjong. Perutnya dekat tanah.'),
    outline('head', 'Gambar kepala tumpul di depan badan.', [
      guide('head', KOMODO_HEAD),
    ], 'Bulat, setinggi badan, moncongnya pendek.'),
    outline('tail', 'Gambar ekor yang tebal lalu meruncing.', [
      guide('tail', KOMODO_TAIL),
    ], 'Pangkalnya sama tebal dengan badan, ujungnya lancip.'),
    outline('legs', 'Gambar empat kaki yang menekuk, masing-masing tiga cakar.', [
      guide('leg-1', KOMODO_LEG_1),
      guide('leg-2', KOMODO_LEG_2),
      guide('leg-3', KOMODO_LEG_3),
      guide('leg-4', KOMODO_LEG_4),
    ], 'Dari belakang ke depan. Lutut menekuk, cakar di tanah.'),
    outline('tongue', 'Gambar lidah yang bercabang.', [
      guide('tongue', 'M 848 500 L 920 478 M 848 512 L 928 528'),
    ], 'Dua cabang dari ujung moncong.'),
    outline('eye', 'Gambar mata, senyum, dan bintik di badan.', [
      guide('eye', circle(790, 485, 8)),
      guide('smile', 'M 800 515 Q 830 530 850 512'),
      ...KOMODO_SPOTS.map(([id, x, y, rx, ry]) => guide(id, ellipse(x, y, rx, ry))),
    ], 'Mata dan senyum di kepala. Bintik di dalam badan.'),
    colorStep('color-body', 'Warnai komodo.', ['body', 'head', 'tail', 'leg-1', 'leg-2', 'leg-3', 'leg-4'], OLIVE, 'Satu warna zaitun untuk badan, kepala, ekor, dan kaki.', 48),
    colorStep('color-spots', 'Warnai bintik.', KOMODO_SPOTS.map(([id]) => id), '#4e5a2c', 'Bintik di dalam badan.', 16),
    colorStep('color-eye', 'Warnai mata.', ['eye'], INK, 'Isi mata.', 12),
    colorStep('color-tongue', 'Warnai lidah.', ['tongue'], TONGUE, 'Lidah yang bercabang.', 12),
  ],
});

const ORANG_BODY = 'M 500 360 C 390 360, 355 450, 365 540 C 375 650, 430 700, 500 700 C 570 700, 625 650, 635 540 C 645 450, 610 360, 500 360 Z';
const ORANG_HEAD = ellipse(500, 248, 155, 108);
const ORANG_FACE = circle(500, 262, 72);
const ORANG_MUZZLE = ellipse(500, 300, 28, 18);
const ORANG_TUFT = ellipse(500, 125, 22, 28);
const ORANG_TUFT_L = ellipse(455, 145, 14, 18);
const ORANG_TUFT_R = ellipse(545, 145, 14, 18);
const ORANG_ARM_L = 'M 400 420 C 320 500, 270 600, 295 690 L 265 718 L 250 742 L 290 726 L 305 750 L 335 722 L 355 746 L 385 708 C 355 590, 385 500, 455 445 Z';
const ORANG_ARM_R = 'M 600 420 C 680 500, 730 600, 705 690 L 735 718 L 750 742 L 710 726 L 695 750 L 665 722 L 645 746 L 615 708 C 645 590, 615 500, 545 445 Z';
const ORANG_LEG_L = 'M 445 580 C 380 610, 345 660, 370 705 L 335 725 L 360 748 L 455 740 L 490 705 C 515 660, 500 615, 485 590 Z';
const ORANG_LEG_R = 'M 555 580 C 620 610, 655 660, 630 705 L 665 725 L 640 748 L 545 740 L 510 705 C 485 660, 500 615, 515 590 Z';

export const ORANGUTAN_LESSON: LessonPackage = packageLesson({
  id: 'orangutan',
  title: 'Orangutan',
  subtitle: 'Pipi lebar, lengan panjang, kaki pendek',
  contentVersion: '1.6.0',
  colorRegions: [
    region('body', 'Badan', ORANG_BODY, FUR),
    region('head', 'Kepala', `${ORANG_HEAD} Z`, FUR),
    region('tuft-mid', 'Jambul', `${ORANG_TUFT} Z`, FUR),
    region('tuft-left', 'Jambul', `${ORANG_TUFT_L} Z`, FUR),
    region('tuft-right', 'Jambul', `${ORANG_TUFT_R} Z`, FUR),
    region('arm-left', 'Lengan kiri', ORANG_ARM_L, FUR),
    region('arm-right', 'Lengan kanan', ORANG_ARM_R, FUR),
    region('leg-left', 'Kaki kiri', ORANG_LEG_L, FUR),
    region('leg-right', 'Kaki kanan', ORANG_LEG_R, FUR),
    region('face', 'Wajah', `${ORANG_FACE} Z`, SKIN),
    region('muzzle', 'Moncong', `${ORANG_MUZZLE} Z`, SKIN),
    region('eye-left', 'Mata kiri', `${circle(472, 250, 8)} Z`, INK),
    region('eye-right', 'Mata kanan', `${circle(528, 250, 8)} Z`, INK),
  ],
  steps: [
    outline('body', 'Gambar badan orangutan yang duduk.', [
      guide('body', ORANG_BODY),
    ], 'Lebar di bawah, seperti buah pir.'),
    outline('head', 'Gambar pipi yang lebar di atas badan.', [
      guide('head', ORANG_HEAD),
    ], 'Bentuk lonjong mengelilingi wajah.'),
    outline('arms', 'Gambar dua lengan panjang dari bahu, dengan telapak.', [
      guide('arm-left', ORANG_ARM_L),
      guide('arm-right', ORANG_ARM_R),
    ], 'Menggantung di samping badan. Ada jari di ujungnya.'),
    outline('legs', 'Gambar dua kaki pendek yang menekuk, dengan telapak.', [
      guide('leg-left', ORANG_LEG_L),
      guide('leg-right', ORANG_LEG_R),
    ], 'Lutut ke samping. Telapak di depan badan.'),
    outline('face', 'Gambar wajah dan moncong di dalam kepala.', [
      guide('face', ORANG_FACE),
      guide('muzzle', ORANG_MUZZLE),
      guide('smile', 'M 478 312 Q 500 328 522 312'),
    ], 'Lingkaran wajah di tengah pipi. Moncong di bawah.'),
    outline('eyes', 'Gambar mata dan sedikit jambul di atas kepala.', [
      guide('eye-left', circle(472, 250, 8)),
      guide('eye-right', circle(528, 250, 8)),
      guide('tuft-mid', ORANG_TUFT),
      guide('tuft-left', ORANG_TUFT_L),
      guide('tuft-right', ORANG_TUFT_R),
    ], 'Mata di wajah. Tiga jambul kecil di atas, bukan telinga beruang.'),
    colorStep('color-fur', 'Warnai bulu.', ['body', 'head', 'arm-left', 'arm-right', 'leg-left', 'leg-right', 'tuft-mid', 'tuft-left', 'tuft-right'], FUR, 'Badan, pipi, lengan, kaki, dan jambul.', 48),
    colorStep('color-face', 'Warnai wajah.', ['face', 'muzzle'], SKIN, 'Wajah, lalu moncong.', 28),
    colorStep('color-eyes', 'Warnai mata.', ['eye-left', 'eye-right'], INK, 'Isi kedua mata.', 12),
  ],
});

const BECAK_CABIN = box(130, 320, 390, 145);
const BECAK_HOOD = 'M 160 320 Q 330 80 500 320 Z';
const BECAK_SEAT = box(200, 355, 170, 50);
const BECAK_SADDLE = 'M 615 255 Q 685 205 755 260 L 740 305 Q 685 288 630 305 Z';
const BECAK_POST = tube(678, 300, 678, 460, 26);
const BECAK_FORK = tube(678, 448, 800, 540, 28);
const BECAK_HANDLE = tube(655, 285, 520, 390, 22);
const BECAK_PEDALS = `${tube(745, 540, 855, 540, 16)} ${box(708, 528, 42, 24)} ${box(848, 520, 42, 24)}`;
const BECAK_WHEEL_L = circle(230, 505, 42);
const BECAK_WHEEL_R = circle(400, 505, 42);
const BECAK_WHEEL = circle(800, 540, 56);

export const BECAK_LESSON: LessonPackage = packageLesson({
  id: 'becak',
  title: 'Becak',
  subtitle: 'Tempat duduk di depan, sepeda di belakang',
  contentVersion: '1.5.0',
  colorRegions: [
    region('cabin', 'Tempat duduk', BECAK_CABIN, GREEN),
    region('hood', 'Kap', BECAK_HOOD, RED),
    region('seat', 'Jok penumpang', BECAK_SEAT, BROWN),
    region('saddle', 'Sadel', BECAK_SADDLE, BROWN),
    region('post-mid', 'Tiang sadel', BECAK_POST, BROWN),
    region('fork', 'Rangka', BECAK_FORK, BROWN),
    region('handle', 'Setang', BECAK_HANDLE, BROWN),
    region('pedals', 'Pedal', BECAK_PEDALS, BROWN),
    region('wheel-mid', 'Roda depan kiri', `${BECAK_WHEEL_L} Z`, '#d5d5d5'),
    region('wheel-front', 'Roda depan kanan', `${BECAK_WHEEL_R} Z`, '#d5d5d5'),
    region('wheel-back', 'Roda belakang', `${BECAK_WHEEL} Z`, '#d5d5d5'),
    region('hub', 'Nap belakang', `${circle(800, 540, 11)} Z`, INK),
    region('hub-left', 'Nap kiri', `${circle(230, 505, 8)} Z`, INK),
    region('hub-right', 'Nap kanan', `${circle(400, 505, 8)} Z`, INK),
  ],
  steps: [
    outline('cabin', 'Gambar kotak tempat duduk penumpang di depan.', [
      guide('cabin', BECAK_CABIN),
    ], 'Kotak besar di depan.'),
    outline('hood', 'Gambar kap yang melengkung di atas jok.', [
      guide('hood', BECAK_HOOD),
    ], 'Atap menempel di atas kotak.'),
    outline('seat', 'Gambar jok penumpang dan sadel pengayuh.', [
      guide('seat', BECAK_SEAT),
      guide('saddle', BECAK_SADDLE),
    ], 'Jok di dalam kotak. Sadel di atas tiang.'),
    outline('wheels', 'Gambar dua roda depan dan roda belakang.', [
      guide('wheel-mid', BECAK_WHEEL_L),
      guide('wheel-front', BECAK_WHEEL_R),
      guide('wheel-back', BECAK_WHEEL),
    ], 'Dua roda di bawah jok, satu roda di belakang.'),
    outline('fork', 'Gambar sepeda: tiang sadel, rangka, setang, dan pedal.', [
      guide('post-mid', BECAK_POST),
      guide('fork', BECAK_FORK),
      guide('handle', BECAK_HANDLE),
      guide('pedals', BECAK_PEDALS),
    ], 'Tiang di bawah sadel. Tabung miring ke nap. Setang ke punggung jok. Pedal di nap.'),
    outline('spokes', 'Gambar jari-jari dan nap di ketiga roda.', [
      ...spokes(230, 505, 42, 'spoke-l'),
      ...spokes(400, 505, 42, 'spoke-r'),
      ...spokes(800, 540, 56, 'spoke'),
      guide('hub-left', circle(230, 505, 8)),
      guide('hub-right', circle(400, 505, 8)),
      guide('hub', circle(800, 540, 11)),
    ], 'Empat jari-jari dari tengah ke lingkaran setiap roda.'),
    colorStep('color-cabin', 'Warnai tempat duduk.', ['cabin'], GREEN, 'Isi kotak penumpang.', 44),
    colorStep('color-hood', 'Warnai kap.', ['hood'], RED, 'Isi atap lengkung.', 32),
    colorStep('color-seat', 'Warnai jok dan sepeda.', ['seat', 'saddle', 'post-mid', 'fork', 'handle', 'pedals'], BROWN, 'Jok, sadel, tiang, rangka, setang, dan pedal.', 24),
    colorStep('color-wheels', 'Warnai roda.', ['wheel-mid', 'wheel-front', 'wheel-back'], '#d5d5d5', 'Ban yang terang, supaya jari-jari kelihatan.', 22),
    colorStep('color-hub', 'Warnai nap.', ['hub', 'hub-left', 'hub-right'], INK, 'Lingkaran kecil di tengah setiap roda.', 12),
  ],
});

const ONDEL_SARONG = 'M 370 400 L 335 710 L 665 710 L 630 400 Z';
const ONDEL_BAND = 'M 358 600 L 642 600 L 650 648 L 350 648 Z';
const ONDEL_RED_BAND = 'M 362 548 L 638 548 L 646 582 L 354 582 Z';
const ONDEL_HEM = 'M 348 668 L 652 668 L 658 700 L 342 700 Z';
const ONDEL_COLLAR = 'M 275 360 Q 500 250 725 360 L 650 430 L 350 430 Z';
const ONDEL_MOUSTACHE = 'M 440 238 Q 500 275 560 238 Q 500 258 440 238 Z';
const ONDEL_ARM_L = 'M 360 410 C 275 460, 255 540, 285 640 L 320 658 C 295 545, 315 470, 400 430 Z';
const ONDEL_ARM_R = 'M 640 410 C 725 460, 745 540, 715 640 L 680 658 C 705 545, 685 470, 600 430 Z';
const ONDEL_PATTERN = [
  400, 440, 480, 520, 560, 600,
].map((x) => `M ${x} 612 L ${x + 14} 624 L ${x} 636 L ${x - 14} 624 Z`).join(' ');

/** A tight fan sitting on the head, not long sparse sticks. */
const ONDEL_BLOSSOMS: readonly { id: string; x: number; y: number; r: number }[] = Array.from({ length: 18 }, (_, index) => {
  const spread = -82 + (index / 17) * 164;
  const angle = ((-90 + spread) * Math.PI) / 180;
  const distance = 112;
  return {
    id: `blossom-${index + 1}`,
    x: Math.round(500 + Math.cos(angle) * distance),
    y: Math.round(122 + Math.sin(angle) * distance),
    r: 6,
  };
});

function ondelCrown(): string {
  const originX = 500;
  const originY = 125;
  return ONDEL_BLOSSOMS.map((blossom) => {
    const dx = blossom.x - originX;
    const dy = blossom.y - originY;
    const len = Math.hypot(dx, dy) || 1;
    const ex = blossom.x - (dx / len) * (blossom.r + 2);
    const ey = blossom.y - (dy / len) * (blossom.r + 2);
    return `M ${originX} ${originY} L ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  }).join(' ');
}

export const ONDEL_LESSON: LessonPackage = packageLesson({
  id: 'ondel-ondel',
  title: 'Ondel-ondel',
  subtitle: 'Topeng besar, kembang kelapa, lalu sarung',
  contentVersion: '1.6.0',
  colorRegions: [
    region('sarong', 'Sarung', ONDEL_SARONG, '#2f6b45'),
    region('red-band', 'Pita merah', ONDEL_RED_BAND, RED),
    region('hem', 'Kelim', ONDEL_HEM, '#1b4a30'),
    region('band', 'Pita', ONDEL_BAND, GOLD),
    region('collar', 'Bahu', ONDEL_COLLAR, GOLD),
    region('head', 'Wajah', `${circle(500, 220, 100)} Z`, RED),
    ...ONDEL_BLOSSOMS.map((blossom) => region(blossom.id, 'Bunga', `${circle(blossom.x, blossom.y, blossom.r)} Z`, GOLD)),
    region('eye-left', 'Mata kiri', `${circle(462, 205, 20)} Z`, '#f4f1ea'),
    region('eye-right', 'Mata kanan', `${circle(538, 205, 20)} Z`, '#f4f1ea'),
    region('pupil-left', 'Pupil kiri', `${circle(462, 207, 8)} Z`, INK),
    region('pupil-right', 'Pupil kanan', `${circle(538, 207, 8)} Z`, INK),
    region('moustache', 'Kumis', ONDEL_MOUSTACHE, INK),
    region('arm-left', 'Lengan kiri', ONDEL_ARM_L, BROWN),
    region('arm-right', 'Lengan kanan', ONDEL_ARM_R, BROWN),
  ],
  steps: [
    outline('sarong', 'Gambar badan panjang, lebar di bawah.', [
      guide('sarong', ONDEL_SARONG),
    ], 'Ini pakaian ondel-ondel.'),
    outline('collar', 'Gambar bahu emas yang lebar.', [
      guide('collar', ONDEL_COLLAR),
    ], 'Lebih lebar dari badan, menempel di atasnya.'),
    outline('head', 'Gambar topeng wajah yang besar.', [
      guide('head', circle(500, 220, 100)),
    ], 'Wajah bulat menempel di atas bahu.'),
    outline('crown', 'Gambar kembang kelapa yang rapat.', [
      guide('crown', ondelCrown()),
      ...ONDEL_BLOSSOMS.map((blossom) => guide(blossom.id, circle(blossom.x, blossom.y, blossom.r))),
    ], 'Banyak tangkai pendek dari atas kepala, bunga kecil di setiap ujung.'),
    outline('arms', 'Gambar dua lengan di samping badan.', [
      guide('arm-left', ONDEL_ARM_L),
      guide('arm-right', ONDEL_ARM_R),
    ], 'Lengan menggantung di luar pakaian.'),
    outline('eyes', 'Gambar mata, kumis, dan pita berpola.', [
      guide('eye-left', circle(462, 205, 20)),
      guide('eye-right', circle(538, 205, 20)),
      guide('pupil-left', circle(462, 207, 8)),
      guide('pupil-right', circle(538, 207, 8)),
      guide('brow-left', 'M 438 175 Q 462 158 488 175'),
      guide('brow-right', 'M 512 175 Q 538 158 562 175'),
      guide('moustache', ONDEL_MOUSTACHE),
      guide('smile', 'M 470 250 Q 500 268 530 250'),
      guide('red-band', ONDEL_RED_BAND),
      guide('band', ONDEL_BAND),
      guide('pattern', ONDEL_PATTERN),
      guide('hem', ONDEL_HEM),
    ], 'Mata besar dan kumis tebal. Pita dan kelim di badan.'),
    colorStep('color-body', 'Warnai pakaian.', ['sarong'], '#2f6b45', 'Isi badan yang panjang.', 48),
    colorStep('color-arms', 'Warnai lengan.', ['arm-left', 'arm-right'], BROWN, 'Kedua lengan.', 28),
    colorStep('color-hem', 'Warnai kelim.', ['hem'], '#1b4a30', 'Garis bawah pakaian, lebih gelap.', 20),
    colorStep('color-head', 'Warnai wajah dan pita merah.', ['head', 'red-band'], RED, 'Wajah merah, lalu pita di badan.', 32),
    colorStep('color-crown', 'Warnai kembang kelapa dan bahu.', ['collar', 'band', ...ONDEL_BLOSSOMS.map((blossom) => blossom.id)], GOLD, 'Bahu, pita emas, dan bunga.', 24),
    colorStep('color-eyes', 'Warnai mata.', ['eye-left', 'eye-right'], '#f4f1ea', 'Bagian putih mata.', 16),
    colorStep('color-pupils', 'Warnai pupil dan kumis.', ['pupil-left', 'pupil-right', 'moustache'], INK, 'Pupil, lalu kumis.', 12),
  ],
});

/**
 * Deep hull with a raised stern and a raised pointed bow.
 * No gunports, flags, or stern castle: those belong to a galleon, not a pinisi.
 */
const PINISI_HULL = 'M 60 385 L 150 455 L 340 500 L 520 520 L 680 490 L 820 400 L 960 275 L 925 340 Q 780 640 520 695 Q 250 705 80 530 Z';

export const PINISI_LESSON: LessonPackage = packageLesson({
  id: 'perahu-pinisi',
  title: 'Pinisi',
  subtitle: 'Lambung dalam, dua tiang, lalu layar',
  contentVersion: '1.6.0',
  colorRegions: [
    region('hull', 'Lambung', PINISI_HULL, BROWN),
    region('sail-main', 'Layar atas', 'M 340 70 L 660 90 L 660 205 L 340 222 Z', CREAM),
    region('sail-main-low', 'Layar bawah', 'M 340 248 L 660 268 L 660 415 L 340 430 Z', CREAM),
    region('sail-front', 'Layar haluan atas', 'M 680 55 L 1005 210 L 680 150 Z', CREAM),
    region('sail-front-low', 'Layar haluan tengah', 'M 680 175 L 945 285 L 680 270 Z', CREAM),
    region('sail-jib', 'Layar haluan bawah', 'M 680 295 L 860 380 L 680 385 Z', CREAM),
  ],
  steps: [
    outline('hull', 'Gambar lambung yang dalam, haluan naik, buritan naik.', [
      guide('hull', PINISI_HULL),
    ], 'Perut melengkung. Haluan di kanan meruncing ke atas. Geladak buritan lebih tinggi.'),
    outline('mast', 'Gambar dua tiang di atas geladak.', [
      guide('mast', 'M 340 500 L 340 45'),
      guide('mast-fore', 'M 680 490 L 680 40'),
    ], 'Tiang berdiri di garis geladak.'),
    outline('sail-main', 'Gambar dua layar dari puncak tiang.', [
      guide('sail-main', 'M 340 70 L 660 90 L 660 205 L 340 222 Z'),
      guide('sail-main-low', 'M 340 248 L 660 268 L 660 415 L 340 430 Z'),
    ], 'Sisi atas dekat puncak tiang. Tidak saling menumpuk.'),
    outline('sail-front', 'Gambar tiga layar dari puncak tiang depan ke cucur.', [
      guide('sail-front', 'M 680 55 L 1005 210 L 680 150 Z'),
      guide('sail-front-low', 'M 680 175 L 945 285 L 680 270 Z'),
      guide('sail-jib', 'M 680 295 L 860 380 L 680 385 Z'),
    ], 'Dari puncak tiang depan ke cucur, satu di atas yang lain.'),
    outline('bowsprit', 'Gambar cucur dan garis papan.', [
      guide('bowsprit', 'M 960 275 L 1035 190'),
      guide('plank-1', 'M 220 560 L 700 530'),
      guide('plank-2', 'M 200 615 L 620 580'),
    ], 'Cucur menempel di ujung haluan. Garis papan di dalam lambung.'),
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
