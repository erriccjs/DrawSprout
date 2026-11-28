# Play Store (Trusted Web Activity)

DrawSprout stays a website. The Play Store package is a thin Android wrapper
(a Trusted Web Activity) that opens `https://drawsprout.erriccjs.cloud`. This
file is the recipe. Nothing here publishes the app. Eric does the Play Console
steps himself, and he never commits a keystore.

The suggested package name is `id.drawsprout.app`. `cloud.erriccjs.drawsprout`
is the other name that matches the site's domain written backwards. Pick one
before the first upload. Play does not let it change later.

## What is already in the repo

- `public/manifest.webmanifest` and `public/manifest-en.webmanifest`: name,
  short name, 192 and 512 icons, a maskable 512 icon, theme `#1f2933`,
  background `#f7f5f0`, `display: standalone`, `start_url` and `scope` `/`,
  `id` `/`, screenshots, categories `education` and `kids`.
- The production service worker precaches the shell. The first install takes
  control so the next load works offline. An update still waits until the
  child is back on the picture list.
- `/.well-known/assetlinks.json` is served by the Worker from
  `TWA_PACKAGE_NAME` and `TWA_SHA256_FINGERPRINT` in `wrangler.jsonc`. The
  fingerprint value in git is the placeholder
  `REPLACE_WITH_PLAY_APP_SIGNING_SHA256`.
- `twa/twa-manifest.json` is the Bubblewrap project. `android.keystore` is
  gitignored.
- `/privacy` is the public privacy policy, Indonesian then English.
- `/flyer` is a one-page poster for PAUD, TK, and schools, with a QR code and
  a WhatsApp link. The same links are on the grown-up page in the app.
- Store installs are not an analytics event. Pair them later with `app_open`
  by week, not by person. See `docs/analytics.md`.

## 1. Play Console account

1. Sign in at [Google Play Console](https://play.google.com/console) with the
   account that will own the app.
2. Pay the one-time registration fee (USD 25).
3. Create an app. Default language Indonesian. App name DrawSprout. Type App.
   Free. Turn on the Families declaration when the form asks, because the app
   is for children. See the Families section below.

## 2. Keystore

On a machine that is not this repo's CI:

```bash
keytool -genkeypair -v \
  -keystore android.keystore \
  -alias drawsprout \
  -keyalg RSA -keysize 2048 -validity 10000
```

Put `android.keystore` in `twa/` (that path is gitignored) or anywhere else
outside git. Back it up offline. Losing it does not block Play App Signing
updates, but losing it before the first upload means starting over.

Do not commit `android.keystore`, any `*.jks`, or the keystore password.

## 3. Play App Signing and the fingerprint

Play App Signing is on by default. Google holds the app signing key. The
keystore above is the upload key. Digital Asset Links must list the **app
signing** certificate, not only the upload certificate. Using the upload
fingerprint is the usual reason a TWA opens in a browser tab instead of
fullscreen.

After the first app bundle is uploaded to an internal track:

1. Play Console → the app → Test and release → App integrity → App signing.
2. Copy the SHA-256 certificate fingerprint under **App signing key certificate**.
   It looks like `AB:CD:EF:...` (32 bytes).
3. Set it on the Worker, without putting the keystore anywhere:

```bash
npx wrangler secret put TWA_SHA256_FINGERPRINT
```

Wrangler secrets override the placeholder var. A var change in
`wrangler.jsonc` also works, because the fingerprint is public once it is in
`assetlinks.json`. Confirm:

```bash
curl -s https://drawsprout.erriccjs.cloud/.well-known/assetlinks.json
```

The `package_name` must be the one chosen above. To use
`cloud.erriccjs.drawsprout`, change `TWA_PACKAGE_NAME` and `twa/twa-manifest.json`
`packageId` before the first upload, then deploy the Worker.

## 4. Build the Android App Bundle

Install the wrapper tools once (`bubblewrap` needs a JDK):

```bash
npm install -g @bubblewrap/cli
```

From `twa/`, with `android.keystore` beside the manifest:

```bash
bubblewrap update --manifest=https://drawsprout.erriccjs.cloud/manifest.webmanifest
bubblewrap build
```

`bubblewrap update` rewrites `twa-manifest.json` from the live manifest. Keep
`packageId`, `host`, and `display` as they are. The build asks for the keystore
password and writes an `.aab`. That file is the upload. It is not committed.

If the CLI adds fields this copy does not have, keep those fields. The
committed file is the starting point, not a frozen schema.

## 5. Internal testing, then production

1. Play Console → Test and release → Internal testing → create a release →
   upload the `.aab`.
2. Add tester email addresses and open the opt-in link on an Android phone.
3. Install from Play. The icon should open DrawSprout without a browser bar.
   If a bar appears, the asset link fingerprint is the upload key or the
   Worker has not been updated. The statement file must be HTTPS, HTTP 200,
   and `Content-Type: application/json`.
4. When internal testing looks right, promote the same bundle to production.
   Review for a children's app takes longer than a normal app.

## Families, Designed for Families, and Teacher Approved

The app is made for children. Complete the families declaration.

- Target age group includes children under 13. Ads: **No**. DrawSprout does
  not show ads and does not use an ad SDK.
- The app does not sell data and does not share personal data with a data
  broker.
- There is no account, no name, and no precise location.
- Drawings stay on the device. The only upload of a child's picture is Doodle
  from a photo, which a grown-up starts, and that photo is not kept after
  Replicate returns the line drawing.
- In-app purchases: **No** today. Do not turn on a product until Play Billing
  exists, and then only behind the grown-up page. The child's screen must not
  show a price. The freemium flag stays off.
- Designed for Families: answer that the app is primarily child-directed.
- Teacher Approved (optional, after Families): the listing should describe a
  drawing lesson, not a game, and the screenshots should show the lesson.

COPPA / GDPR-K style rule used here: do not collect a child's name, contact,
or a persistent identifier. The anonymous counts in `docs/analytics.md` are
the whole of what leaves the device, plus the one-shot doodle photo and
Cloudflare's page-visit count.

### Data safety form

Answer from `docs/analytics.md` and `/privacy`. Do not add a collection the
app does not do.

| Question | Answer |
| --- | --- |
| Does the app collect or share user data? | Yes. Anonymous app activity and, only when a grown-up uses Doodle from a photo, photos. |
| Is all of the collected data encrypted in transit? | Yes (HTTPS). |
| Do you provide a way for users to request that their data be deleted? | Drawings are deleted by clearing site data on the device. Photos sent for a doodle are not kept after the line drawing is made. The counts cannot be tied to a person, so there is no per-person record to delete. |
| Data types: Photos | Collected, only if the grown-up uses Doodle from a photo. Not shared with an advertiser. Sent to Replicate to make the line drawing. Not kept. |
| Data types: App activity (app interactions) | Collected. The event names in `docs/analytics.md`. Not linked to identity. Not used for ads. |
| Data types: Device or other IDs | Not collected. There is no device id. Phone / tablet / desktop is a coarse label, not an identifier. |
| Location, personal info, financial info, contacts, messages | Not collected. |
| Ads | No. |

### Content rating questionnaire

In Play Console, start the rating questionnaire (IARC).

- Category: reference, education, or casual, not a violent game.
- Violence, fear, sexuality, language, controlled substances, gambling: none.
- User interaction: children can draw. They cannot communicate with other
  users, and there is no public gallery.
- Shares location: no.
- Digital purchases: no, until Play Billing exists. Then say purchases are
  possible and restricted to a grown-up.
- The result should be for everyone / ages 3+. If a question is ambiguous,
  answer from the behaviour above, not from a hoped-for feature.

## Store listing (id / en)

Short description (80 characters or fewer).

- id: `Belajar menggambar langkah demi langkah di tablet.`
- en: `Learn to draw, one step at a time, on a tablet.`

Full description.

- id: `DrawSprout mengajari anak menggambar satu langkah pada satu waktu. Pilih gambar, ikuti garisnya, lalu warnai. Gambar tersimpan di perangkat ini. Tidak ada akun dan tidak ada iklan. Orang tua dapat mencetak, membagikan, dan membaca kebijakan privasi.`
- en: `DrawSprout teaches a child to draw one step at a time. Choose a picture, follow the lines, then colour. Drawings stay on this device. There is no account and there are no ads. A grown-up can print, share, and read the privacy policy.`

Feature list for the listing and the "what's new" note of the first release:

- Satu langkah pada satu waktu, lalu warna.
- Gambar tersimpan di tablet, tanpa akun.
- Tantangan hari ini dan buku gambar.
- Tidak ada iklan.
- One step at a time, then colour.
- Drawings stay on the device, with no account.
- A daily challenge and a picture book.
- No ads.

Privacy policy URL to paste into Play: `https://drawsprout.erriccjs.cloud/privacy`

## Screenshot sizes

Play accepts JPEG or 24-bit PNG (no alpha on phone screenshots). Each side
between 320 and 3840 pixels. Aspect ratio no more extreme than 1:2 or 2:1.
Minimum two phone screenshots. A feature graphic is required.

| Asset | Size | File in this repo |
| --- | --- | --- |
| Phone portrait | 1080 × 1920 | `public/screenshots/home-narrow.png` |
| Phone / tablet landscape | 1920 × 1080 | `public/screenshots/home-wide.png` |
| Feature graphic | 1024 × 500 | `public/screenshots/feature-1024x500.png` |
| Hi-res icon | 512 × 512 | `public/icon-512.png` |
| Maskable icon | 512 × 512 | `public/icon-maskable-512.png` |

The wide and narrow shots are also in the web manifest, so the install prompt
and the store can use the same pictures. Retake them from a preview if the
home screen changes: open the site, set the window to that size, and replace
the file. 7-inch and 10-inch tablet slots can reuse the landscape shot.

## Play Billing later

Not in this release. When a premium pack is charged for:

- Use Play Billing inside the TWA, not the web Payment Request API. The site
  sends `Permissions-Policy: payment=()`, and that stays.
- The child's screen still never shows a price. The freemium flag stays off
  until the billing path exists and a grown-up has completed a purchase.
- A purchase unlocks "this device may open these packs", the same local flag
  the app already has. It does not create an account.
- The data safety form and `/privacy` get one new sentence: a grown-up can
  buy a pack through Google Play, and Play, not DrawSprout, holds the payment.
- Add the product in Play Console, then wire the purchase in the wrapper.
  Do not add a card form to the website.

## Parents in Indonesia

- WhatsApp: the grown-up page has "Bagikan lewat WhatsApp". The message is
  the site link and one sentence. It does not attach a child's drawing.
- Schools and PAUD/TK: open `/flyer`, print it, and put it on a notice board.
  The QR code opens the site. The page says there is no account.
- The site's front door has a title, description, canonical URL, and an Open
  Graph image (`/og.png`) so a chat preview shows DrawSprout instead of a
  blank card.
