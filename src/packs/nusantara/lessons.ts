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

/** A bent leg: hip, knee, foot, then three claws past the foot. */
function bentLeg(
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
  const px = -dy;
  const py = dx;
  const claws = [-16, 0, 16].flatMap((side) => {
    const bx = toe[0] + px * side;
    const by = toe[1] + py * side;
    return [
      [bx + px * 6, by + py * 6],
      [bx + dx * 24, by + dy * 24],
      [bx - px * 6, by - py * 6],
    ] as [number, number][];
  });
  const ring = [...left, ...claws, ...[...right].reverse()];
  return `${ring.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point[0].toFixed(1)} ${point[1].toFixed(1)}`).join(' ')} Z`;
}

function spokes(cx: number, cy: number, r: number, name: string): ReturnType<typeof guide>[] {
  return [
    guide(`${name}-n`, `M ${cx} ${cy} L ${cx} ${cy - r}`),
    guide(`${name}-e`, `M ${cx} ${cy} L ${cx + r} ${cy}`),
    guide(`${name}-s`, `M ${cx} ${cy} L ${cx} ${cy + r}`),
    guide(`${name}-w`, `M ${cx} ${cy} L ${cx - r} ${cy}`),
  ];
}

/** Thick sausage with a blunt neck. The belly sits close to the ground. */
const KOMODO_BODY = 'M 250 500 C 400 455, 560 460, 660 495 L 660 610 C 540 655, 380 660, 250 625 C 175 605, 165 545, 250 500 Z';
/** As tall as the neck, and only a short blunt snout past it. */
const KOMODO_HEAD = 'M 635 492 L 745 528 L 762 552 L 745 576 L 635 612 Z';
/** Starts as thick as the body and tapers to a point. */
const KOMODO_TAIL = 'M 240 510 C 130 530, 40 575, 18 630 C 55 580, 150 590, 255 640 Z';
const KOMODO_LEG_FAR_BACK = 'M 400 630 L 455 628 L 465 700 L 410 705 Z';
const KOMODO_LEG_FAR_FRONT = 'M 500 625 L 555 622 L 570 705 L 508 700 Z';
const KOMODO_LEG_NEAR_BACK = bentLeg([350, 615], [280, 660], [235, 705], 34);
const KOMODO_LEG_NEAR_FRONT = bentLeg([555, 610], [640, 660], [700, 705], 34);
const KOMODO_TONGUE = 'M 748 545 L 830 525 L 815 548 L 752 555 L 840 575 L 818 552 Z';

export const KOMODO_LESSON: LessonPackage = packageLesson({
  id: 'komodo',
  title: 'Komodo',
  subtitle: 'Badan gemuk, kepala tumpul, empat kaki',
  contentVersion: '1.5.0',
  colorRegions: [
    region('body', 'Badan', KOMODO_BODY, OLIVE),
    region('head', 'Kepala', KOMODO_HEAD, OLIVE),
    region('tail', 'Ekor', KOMODO_TAIL, OLIVE),
    region('leg-1', 'Kaki belakang jauh', KOMODO_LEG_FAR_BACK, OLIVE),
    region('leg-2', 'Kaki depan jauh', KOMODO_LEG_FAR_FRONT, OLIVE),
    region('leg-3', 'Kaki belakang', KOMODO_LEG_NEAR_BACK, OLIVE),
    region('leg-4', 'Kaki depan', KOMODO_LEG_NEAR_FRONT, OLIVE),
    region('spot-a', 'Bintik', `${ellipse(420, 545, 16, 11)} Z`, '#4e5a2c'),
    region('spot-b', 'Bintik', `${ellipse(510, 575, 14, 10)} Z`, '#4e5a2c'),
    region('eye', 'Mata', `${circle(700, 530, 7)} Z`, INK),
    region('tongue', 'Lidah', KOMODO_TONGUE, TONGUE),
  ],
  steps: [
    outline('body', 'Gambar badan komodo yang gemuk dan rendah.', [
      guide('body', KOMODO_BODY),
    ], 'Lehernya tebal, perutnya dekat tanah.'),
    outline('head', 'Gambar kepala tumpul, selebar leher.', [
      guide('head', KOMODO_HEAD),
    ], 'Bukan moncong panjang. Ujungnya tumpul.'),
    outline('tail', 'Gambar ekor yang tebal lalu meruncing.', [
      guide('tail', KOMODO_TAIL),
    ], 'Pangkalnya sama tebal dengan badan, ujungnya lancip.'),
    outline('legs', 'Gambar empat kaki. Dua kaki dekat menekuk dan bercakar.', [
      guide('leg-1', KOMODO_LEG_FAR_BACK),
      guide('leg-2', KOMODO_LEG_FAR_FRONT),
      guide('leg-3', KOMODO_LEG_NEAR_BACK),
      guide('leg-4', KOMODO_LEG_NEAR_FRONT),
    ], 'Kaki jauh pendek di bawah perut. Kaki dekat menekuk ke luar, tiga cakar di tanah.'),
    outline('tongue', 'Gambar lidah yang bercabang.', [
      guide('tongue', 'M 755 548 L 830 525 M 755 558 L 840 575'),
    ], 'Dua cabang dari ujung moncong.'),
    outline('eye', 'Gambar mata dan bintik di badan.', [
      guide('eye', circle(700, 530, 7)),
      guide('spot-a', ellipse(420, 545, 16, 11)),
      guide('spot-b', ellipse(510, 575, 14, 10)),
    ], 'Mata di kepala. Bintik di dalam badan.'),
    colorStep('color-body', 'Warnai komodo.', ['body', 'head', 'tail', 'leg-1', 'leg-2', 'leg-3', 'leg-4'], OLIVE, 'Satu warna zaitun untuk badan, kepala, ekor, dan kaki.', 48),
    colorStep('color-spots', 'Warnai bintik.', ['spot-a', 'spot-b'], '#4e5a2c', 'Bintik di dalam badan.', 16),
    colorStep('color-eye', 'Warnai mata.', ['eye'], INK, 'Isi mata.', 12),
    colorStep('color-tongue', 'Warnai lidah.', ['tongue'], TONGUE, 'Lidah yang bercabang.', 12),
  ],
});

const ORANG_BODY = ellipse(500, 480, 135, 150);
const ORANG_HEAD = ellipse(500, 205, 185, 118);
const ORANG_FACE = 'M 428 228 C 422 168, 462 148, 500 192 C 538 148, 578 168, 572 228 C 576 292, 542 316, 500 316 C 458 316, 424 292, 428 228 Z';
const ORANG_MUZZLE = ellipse(500, 285, 38, 22);
const ORANG_TUFT = ellipse(500, 78, 16, 24);
const ORANG_ARM_L = 'M 395 390 C 320 460, 265 540, 280 640 L 250 668 L 240 692 L 280 678 L 295 700 L 325 674 L 345 696 L 372 655 C 350 540, 390 460, 465 410 Z';
const ORANG_ARM_R = 'M 605 390 C 680 460, 735 540, 720 640 L 750 668 L 760 692 L 720 678 L 705 700 L 675 674 L 655 696 L 628 655 C 650 540, 610 460, 535 410 Z';
const ORANG_LEG_L = 'M 455 575 L 385 615 L 345 665 L 325 695 L 268 708 L 292 730 L 400 722 L 445 692 L 475 640 L 485 595 Z';
const ORANG_LEG_R = 'M 545 575 L 615 615 L 655 665 L 675 695 L 732 708 L 708 730 L 600 722 L 555 692 L 525 640 L 515 595 Z';

export const ORANGUTAN_LESSON: LessonPackage = packageLesson({
  id: 'orangutan',
  title: 'Orangutan',
  subtitle: 'Pipi lebar, lengan panjang, kaki pendek',
  contentVersion: '1.5.0',
  colorRegions: [
    region('body', 'Badan', `${ORANG_BODY} Z`, FUR),
    region('head', 'Kepala', `${ORANG_HEAD} Z`, FUR),
    region('tuft-mid', 'Jambul', `${ORANG_TUFT} Z`, FUR),
    region('arm-left', 'Lengan kiri', ORANG_ARM_L, FUR),
    region('arm-right', 'Lengan kanan', ORANG_ARM_R, FUR),
    region('leg-left', 'Kaki kiri', ORANG_LEG_L, FUR),
    region('leg-right', 'Kaki kanan', ORANG_LEG_R, FUR),
    region('face', 'Wajah', ORANG_FACE, SKIN),
    region('muzzle', 'Moncong', `${ORANG_MUZZLE} Z`, SKIN),
    region('eye-left', 'Mata kiri', `${circle(468, 220, 8)} Z`, INK),
    region('eye-right', 'Mata kanan', `${circle(532, 220, 8)} Z`, INK),
  ],
  steps: [
    outline('body', 'Gambar badan orangutan yang duduk.', [
      guide('body', ORANG_BODY),
    ], 'Badan bulat di tengah.'),
    outline('head', 'Gambar pipi yang lebar di atas badan.', [
      guide('head', ORANG_HEAD),
    ], 'Bentuk bulat yang lebar, mengelilingi wajah.'),
    outline('arms', 'Gambar dua lengan dari bahu, dengan telapak.', [
      guide('arm-left', ORANG_ARM_L),
      guide('arm-right', ORANG_ARM_R),
    ], 'Menggantung sampai ke tanah. Ada jari di ujungnya.'),
    outline('legs', 'Gambar dua kaki pendek yang menekuk, dengan ibu jari.', [
      guide('leg-left', ORANG_LEG_L),
      guide('leg-right', ORANG_LEG_R),
    ], 'Lutut ke samping. Telapak di bawah badan.'),
    outline('face', 'Gambar wajah cekung dan moncong di dalam kepala.', [
      guide('face', ORANG_FACE),
      guide('muzzle', ORANG_MUZZLE),
    ], 'Wajah lebar. Dahi sedikit turun di tengah. Moncong di bawah.'),
    outline('eyes', 'Gambar mata dan satu jambul kecil.', [
      guide('eye-left', circle(468, 220, 8)),
      guide('eye-right', circle(532, 220, 8)),
      guide('tuft-mid', ORANG_TUFT),
    ], 'Mata di wajah. Satu jambul di atas kepala, bukan tiga telinga.'),
    colorStep('color-fur', 'Warnai bulu.', ['body', 'head', 'arm-left', 'arm-right', 'leg-left', 'leg-right', 'tuft-mid'], FUR, 'Badan, pipi, lengan, kaki, dan jambul.', 48),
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

const ONDEL_SARONG = 'M 370 390 L 340 710 L 660 710 L 630 390 Z';
const ONDEL_BAND = 'M 368 628 L 632 628 L 640 662 L 360 662 Z';
const ONDEL_HEM = 'M 352 674 L 648 674 L 654 702 L 346 702 Z';
const ONDEL_PATTERN = 'M 388 650 L 420 636 L 452 650 L 484 636 L 516 650 L 548 636 L 580 650 L 612 636';
const ONDEL_BLOSSOMS: readonly { id: string; x: number; y: number; r: number }[] = [
  { id: 'blossom-1', x: 210, y: 168, r: 8 },
  { id: 'blossom-2', x: 270, y: 112, r: 8 },
  { id: 'blossom-3', x: 330, y: 68, r: 9 },
  { id: 'blossom-4', x: 390, y: 38, r: 9 },
  { id: 'blossom-5', x: 450, y: 20, r: 9 },
  { id: 'blossom-6', x: 510, y: 12, r: 10 },
  { id: 'blossom-7', x: 570, y: 20, r: 9 },
  { id: 'blossom-8', x: 630, y: 38, r: 9 },
  { id: 'blossom-9', x: 690, y: 68, r: 9 },
  { id: 'blossom-10', x: 750, y: 112, r: 8 },
  { id: 'blossom-11', x: 810, y: 168, r: 8 },
  { id: 'blossom-12', x: 500, y: 48, r: 8 },
];

function ondelCrown(): string {
  const originX = 500;
  const originY = 108;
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
  contentVersion: '1.5.0',
  colorRegions: [
    region('sarong', 'Sarung', ONDEL_SARONG, '#2f6b45'),
    region('hem', 'Kelim', ONDEL_HEM, '#1b4a30'),
    region('band', 'Pita', ONDEL_BAND, GOLD),
    region('collar', 'Bahu', 'M 300 340 Q 500 280 700 340 L 630 390 L 370 390 Z', GOLD),
    region('head', 'Wajah', `${circle(500, 200, 100)} Z`, RED),
    ...ONDEL_BLOSSOMS.map((blossom) => region(blossom.id, 'Bunga', `${circle(blossom.x, blossom.y, blossom.r)} Z`, GOLD)),
    region('eye-left', 'Mata kiri', `${circle(462, 190, 20)} Z`, '#f4f1ea'),
    region('eye-right', 'Mata kanan', `${circle(538, 190, 20)} Z`, '#f4f1ea'),
    region('pupil-left', 'Pupil kiri', `${circle(462, 192, 8)} Z`, INK),
    region('pupil-right', 'Pupil kanan', `${circle(538, 192, 8)} Z`, INK),
    region('arm-left', 'Lengan kiri', 'M 360 380 C 270 420 240 520 270 660 L 315 665 C 285 530 310 440 390 400', '#2f6b45'),
    region('arm-right', 'Lengan kanan', 'M 640 380 C 730 420 760 520 730 660 L 685 665 C 715 530 690 440 610 400', '#2f6b45'),
  ],
  steps: [
    outline('sarong', 'Gambar sarung panjang sampai ke bawah.', [
      guide('sarong', ONDEL_SARONG),
    ], 'Badan ondel-ondel, lebar di bawah.'),
    outline('collar', 'Gambar bahu yang lebar.', [
      guide('collar', 'M 300 340 Q 500 280 700 340 L 630 390 L 370 390 Z'),
    ], 'Lebih lebar dari sarung, menempel di atasnya.'),
    outline('head', 'Gambar topeng wajah yang besar dan merah.', [
      guide('head', circle(500, 200, 100)),
    ], 'Wajah bulat menempel di atas bahu.'),
    outline('crown', 'Gambar kembang kelapa, dua belas tangkai.', [
      guide('crown', ondelCrown()),
      ...ONDEL_BLOSSOMS.map((blossom) => guide(blossom.id, circle(blossom.x, blossom.y, blossom.r))),
    ], 'Tangkai dari atas kepala, bunga kecil di setiap ujung.'),
    outline('arms', 'Gambar dua lengan di samping sarung.', [
      guide('arm-left', 'M 360 380 C 270 420 240 520 270 660 L 315 665 C 285 530 310 440 390 400'),
      guide('arm-right', 'M 640 380 C 730 420 760 520 730 660 L 685 665 C 715 530 690 440 610 400'),
    ], 'Lengan menggantung di luar sarung.'),
    outline('eyes', 'Gambar mata, alis, kumis, pita, dan kelim.', [
      guide('eye-left', circle(462, 190, 20)),
      guide('eye-right', circle(538, 190, 20)),
      guide('pupil-left', circle(462, 192, 8)),
      guide('pupil-right', circle(538, 192, 8)),
      guide('brow-left', 'M 438 162 Q 462 145 488 162'),
      guide('brow-right', 'M 512 162 Q 538 145 562 162'),
      guide('moustache', 'M 455 235 Q 500 258 545 235'),
      guide('band', ONDEL_BAND),
      guide('pattern', ONDEL_PATTERN),
      guide('hem', ONDEL_HEM),
    ], 'Mata besar, alis, kumis. Pita berpola dan kelim di sarung.'),
    colorStep('color-body', 'Warnai sarung dan lengan.', ['sarong', 'arm-left', 'arm-right'], '#2f6b45', 'Sarung dulu, lalu kedua lengan.', 48),
    colorStep('color-hem', 'Warnai kelim.', ['hem'], '#1b4a30', 'Garis bawah sarung, lebih gelap.', 20),
    colorStep('color-head', 'Warnai wajah.', ['head'], RED, 'Wajah ondel-ondel laki-laki berwarna merah.', 32),
    colorStep('color-crown', 'Warnai kembang kelapa dan bahu.', ['collar', 'band', ...ONDEL_BLOSSOMS.map((blossom) => blossom.id)], GOLD, 'Bahu, pita, dan dua belas bunga.', 24),
    colorStep('color-eyes', 'Warnai mata.', ['eye-left', 'eye-right'], '#f4f1ea', 'Bagian putih mata.', 16),
    colorStep('color-pupils', 'Warnai pupil.', ['pupil-left', 'pupil-right'], INK, 'Lingkaran hitam di dalam mata.', 12),
  ],
});

/** Deep hull: midship height is about a quarter of the whole picture. */
const PINISI_HULL = 'M 70 400 L 200 455 L 360 500 L 520 530 L 680 500 L 820 420 L 940 300 L 905 355 Q 760 640 520 700 Q 260 690 90 540 Z';

export const PINISI_LESSON: LessonPackage = packageLesson({
  id: 'perahu-pinisi',
  title: 'Pinisi',
  subtitle: 'Lambung dalam, dua tiang, lalu layar',
  contentVersion: '1.5.0',
  colorRegions: [
    region('hull', 'Lambung', PINISI_HULL, BROWN),
    region('sail-main', 'Layar atas', 'M 360 78 L 660 100 L 660 225 L 360 240 Z', CREAM),
    region('sail-main-low', 'Layar bawah', 'M 360 268 L 660 290 L 660 420 L 360 432 Z', CREAM),
    region('sail-front', 'Layar haluan atas', 'M 680 68 L 970 248 L 680 172 Z', CREAM),
    region('sail-front-low', 'Layar haluan tengah', 'M 680 198 L 900 300 L 680 288 Z', CREAM),
    region('sail-jib', 'Layar haluan bawah', 'M 680 318 L 820 388 L 680 400 Z', CREAM),
  ],
  steps: [
    outline('hull', 'Gambar lambung yang dalam, haluan naik, buritan naik.', [
      guide('hull', PINISI_HULL),
    ], 'Perut melengkung. Haluan di kanan meruncing ke atas. Geladak buritan lebih tinggi.'),
    outline('mast', 'Gambar dua tiang di atas geladak.', [
      guide('mast', 'M 360 500 L 360 55'),
      guide('mast-fore', 'M 680 500 L 680 48'),
    ], 'Tiang berdiri di garis geladak.'),
    outline('sail-main', 'Gambar dua layar dari puncak tiang.', [
      guide('sail-main', 'M 360 78 L 660 100 L 660 225 L 360 240 Z'),
      guide('sail-main-low', 'M 360 268 L 660 290 L 660 420 L 360 432 Z'),
    ], 'Sisi atas dekat puncak tiang. Tidak saling menumpuk.'),
    outline('sail-front', 'Gambar tiga layar dari puncak tiang depan ke cucur.', [
      guide('sail-front', 'M 680 68 L 970 248 L 680 172 Z'),
      guide('sail-front-low', 'M 680 198 L 900 300 L 680 288 Z'),
      guide('sail-jib', 'M 680 318 L 820 388 L 680 400 Z'),
    ], 'Dari puncak tiang depan ke arah cucur, satu di atas yang lain.'),
    outline('bowsprit', 'Gambar cucur dan garis papan.', [
      guide('bowsprit', 'M 940 300 L 1005 200'),
      guide('plank-1', 'M 180 575 L 720 545'),
      guide('plank-2', 'M 160 625 L 620 590'),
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
