/**
 * Pages Play and a school printer can open without the drawing app.
 * Indonesian first, then English. The claims match docs/analytics.md and the
 * parent note in the app.
 */

import { SITE_QR_SVG } from './site-qr';
import { SITE_ORIGIN, whatsAppShareUrl } from './site';

export function privacyPageHtml(contact: string | undefined): string {
  const address = contact?.trim() ?? '';
  const contactId = address.length > 0
    ? `Pertanyaan privasi: ${escapeText(address)}.`
    : 'Pertanyaan privasi: lewat kontak pengembang di halaman Google Play, atau lewat situs ini.';
  const contactEn = address.length > 0
    ? `Privacy questions: ${escapeText(address)}.`
    : 'Privacy questions: use the developer contact on the Google Play listing, or this site.';
  return `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Kebijakan privasi — DrawSprout</title>
  <meta name="description" content="DrawSprout tidak punya akun, tidak menayangkan iklan, dan tidak menjual data. Gambar tinggal di perangkat." />
  <link rel="canonical" href="${SITE_ORIGIN}/privacy" />
  <style>
    body { margin: 0; background: #f7f5f0; color: #1f2933; font-family: system-ui, sans-serif; line-height: 1.5; }
    main { max-width: 40rem; margin: 0 auto; padding: 1.5rem 1.25rem 3rem; }
    a { color: #1d4ed8; }
    h1 { font-size: 1.8rem; line-height: 1.2; }
    h2 { font-size: 1.25rem; margin-top: 2rem; }
    .lang { margin-top: 3rem; padding-top: 1rem; border-top: 1px solid #d9d3c7; }
  </style>
</head>
<body>
<main>
  <p><a href="/">DrawSprout</a></p>
  <h1>Kebijakan privasi</h1>
  <p>DrawSprout adalah aplikasi belajar menggambar untuk anak, dipakai bersama orang tua. Halaman ini menjelaskan data yang benar-benar ada. Tidak ada akun. Tidak ada iklan. Data tidak dijual.</p>
  <h2>Di perangkat ini</h2>
  <p>Gambar, goresan, stempel, bahasa, dan hari tantangan tersimpan di perangkat ini (IndexedDB dan localStorage). Tidak ada nama anak. Menghapus data situs di peramban menghapus simpanan itu.</p>
  <h2>Hitungan tanpa nama</h2>
  <p>Kalau ada internet, aplikasi mengirim hitungan tanpa nama: pelajaran atau paket yang dibuka, ponsel atau tablet atau desktop, bahasa, dan apakah peramban ini sudah membuka aplikasi pada minggu yang sama. Tidak ada foto, tidak ada teks bebas, dan tidak ada identitas perangkat di hitungan itu. Alamat jaringan hanya dipakai untuk membatasi jumlah permintaan, dan tidak ditulis ke hitungan. Cloudflare Web Analytics dapat menghitung kunjungan halaman, juga tanpa nama dan tanpa foto.</p>
  <h2>Foto</h2>
  <p>Jiplak foto tidak meninggalkan perangkat. Doodle dari foto mengunggah foto ke server DrawSprout, yang mengirimnya ke Replicate untuk membuat gambar garis. Foto tidak disimpan setelah itu, dan tidak masuk ke hitungan.</p>
  <h2>Berbagi dan mencetak</h2>
  <p>Membagikan atau mencetak gambar dilakukan di perangkat ini. Aplikasi tidak mengunggah gambar itu. Lembar berbagi menyerahkan file ke aplikasi yang dipilih orang tua, misalnya WhatsApp. Saat anak menggambar, aplikasi tidak membuka tautan ke situs lain. Dari halaman orang tua, tautan aplikasi bisa dibagikan lewat WhatsApp.</p>
  <h2>Pembelian</h2>
  <p>Tidak ada pembelian di dalam aplikasi hari ini. Paket premium masih dimatikan. Kalau nanti ada pembayaran, itu lewat Google Play Billing dan hanya untuk orang tua, bukan dari layar anak.</p>
  <h2>Anak-anak</h2>
  <p>Aplikasi ini dibuat untuk anak. DrawSprout tidak meminta nama, umur, lokasi, atau kontak anak. Orang tua yang memasang aplikasi dan yang membuka halaman ini.</p>
  <p>${contactId}</p>
  <p><a href="/flyer">Poster untuk sekolah</a></p>

  <section class="lang" lang="en">
    <h1>Privacy policy</h1>
    <p>DrawSprout is a drawing app for children, used with a grown-up. This page describes the data that actually exists. There is no account. There are no ads. Data is not sold.</p>
    <h2>On this device</h2>
    <p>Pictures, strokes, stamps, the language, and the challenge day stay on this device (IndexedDB and localStorage). There is no child's name. Clearing site data in the browser removes that store.</p>
    <h2>Anonymous counts</h2>
    <p>When online, the app sends anonymous counts: which lesson or pack was opened, phone or tablet or desktop, language, and whether this browser already opened the app in the same week. Those counts include no photo, no free text, and no device id. The network address is used only to limit how many requests are accepted, and it is not written into the counts. Cloudflare Web Analytics may count page visits, also with no name and no photo.</p>
    <h2>Photos</h2>
    <p>Tracing a photo does not leave this device. Doodle from a photo uploads the photo to the DrawSprout server, which sends it to Replicate to make the line drawing. The photo is not kept after that, and it is not part of the counts.</p>
    <h2>Share and print</h2>
    <p>Sharing or printing a picture happens on this device. The app does not upload that picture. The share sheet hands the file to the app a grown-up picks, such as WhatsApp. While a child is drawing, the app does not open links to other sites. From the grown-up page, the app link can be shared on WhatsApp.</p>
    <h2>Purchases</h2>
    <p>There are no in-app purchases today. Premium packs stay switched off. If payment comes later, it is Google Play Billing and only for a grown-up, not from the child's screen.</p>
    <h2>Children</h2>
    <p>The app is made for children. DrawSprout does not ask for a child's name, age, location, or contact. A grown-up installs the app and opens this page.</p>
    <p>${contactEn}</p>
  </section>
</main>
</body>
</html>`;
}

export function flyerPageHtml(): string {
  const share = escapeText(whatsAppShareUrl());
  return `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Poster DrawSprout</title>
  <meta name="description" content="Poster untuk PAUD, TK, dan rumah. Pindai kode untuk membuka DrawSprout." />
  <style>
    body { margin: 0; background: #f7f5f0; color: #1f2933; font-family: system-ui, sans-serif; }
    main { max-width: 36rem; margin: 0 auto; padding: 1.5rem 1.25rem 3rem; }
    h1 { font-size: 2.4rem; margin-bottom: 0.2rem; }
    .qr { width: 280px; height: 280px; background: #fff; padding: 12px; border-radius: 16px; }
    .url { font-size: 1.25rem; }
    a.share { display: inline-block; margin-top: 1rem; background: #1d4ed8; color: #fff; text-decoration: none; padding: 0.8rem 1.1rem; border-radius: 999px; font-size: 1.1rem; }
    .en { margin-top: 2rem; color: #3d4a57; }
    @media print {
      a.share { display: none; }
      body { background: #fff; }
    }
  </style>
</head>
<body>
<main>
  <h1>DrawSprout</h1>
  <p>Belajar menggambar langkah demi langkah. Untuk PAUD, TK, sekolah, dan rumah.</p>
  <div class="qr">${SITE_QR_SVG}</div>
  <p class="url">${SITE_ORIGIN.replace('https://', '')}</p>
  <p>Pindai kode, atau buka alamat di atas. Gratis di peramban. Tidak ada akun.</p>
  <p><a class="share" href="${share}">Bagikan lewat WhatsApp</a></p>
  <p><a href="/privacy">Kebijakan privasi</a></p>
  <p class="en" lang="en">Learn to draw, one step at a time. Scan the code to open DrawSprout. No account. Print this page for a classroom.</p>
</main>
</body>
</html>`;
}

function escapeText(value: string): string {
  return value.replace(/[&<>"]/g, (char) => {
    if (char === '&') return '&amp;';
    if (char === '<') return '&lt;';
    if (char === '>') return '&gt;';
    return '&quot;';
  });
}
