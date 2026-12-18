# Sri Eminent Tech Solutions — Website

Premium static website for **Sri Eminent Tech Solutions** — home automation, gate
automation and smart security in Rajahmundry, Andhra Pradesh.

Built with plain **HTML5, CSS3 and vanilla JavaScript**. There is no framework,
no build step and no server-side code, so the site can be opened directly from
disk or uploaded to any static host or cPanel account.

---

## 1. Quick start

- **Preview locally:** open `index.html` in a browser, or serve the folder with
  any static server (recommended, so relative paths and media behave exactly as
  they will online).
- **Edit business details:** `assets/js/config.js` is the single source of truth
  for the phone number, email, address, WhatsApp number, form endpoint, map and
  social links used by the JavaScript.
- **Deploy:** upload the contents of this folder (not the folder itself) to your
  web root. See [Deployment](#10-deployment-cpanel) below.

---

## 2. Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Home: hero, intro, 6 product cards, gate-automation video showcase, why choose us, process, service area, CTA |
| `about.html` | Company story, approach, values and service area |
| `products.html` | Overview of all six product categories |
| `products/automatic-gates.html` | Gate automation: features, benefits, applications, supplied range images, project photos, project videos, FAQ |
| `products/smart-locks.html` | Smart door locks: features, benefits, applications, supplied lock-model images, FAQ |
| `products/video-doorbells.html` | Video doorbells |
| `products/security-cameras.html` | Indoor/outdoor security cameras |
| `products/door-window-sensors.html` | Door and window sensors |
| `products/smoke-co-alarms.html` | Smoke and CO alarms |
| `solutions.html` | Six solution bundles for typical homes and businesses |
| `gallery.html` | Project videos, project photos, smart lock models and a clearly-labelled demonstration gallery |
| `testimonials.html` | Sample testimonials (placeholders — see the note on the page) |
| `contact.html` | Contact details, map, enquiry form, WhatsApp |

Each page is standalone HTML. Shared header, footer and CTA markup is repeated
in every file (there are no includes), so a global change such as a new phone
number must be applied to all pages — see [Editing content](#5-editing-content).

---

## 3. Folder structure

```
sri-eminent-website/
├── index.html, about.html, products.html, solutions.html,
│   gallery.html, testimonials.html, contact.html
├── products/                 6 product detail pages
├── assets/
│   ├── css/
│   │   ├── style.css         design system, layout and components
│   │   ├── responsive.css    breakpoints (1024 / 960 / 860 / 640 / 520 px)
│   │   └── animations.css    reveal transitions, hover motion, reduced motion
│   ├── js/
│   │   ├── config.js         business details + integration settings
│   │   ├── main.js           header, nav, dropdown, reveal, video, WhatsApp, map
│   │   ├── contact.js        enquiry form validation + submission
│   │   ├── gallery.js        demo-gallery filtering + lightbox
│   │   └── vendor/lucide.min.js  local icon bundle (Lucide 0.468.0)
│   ├── fonts/README.txt      optional self-hosting notes for Sora/Manrope
│   ├── images/
│   │   ├── logo.webp / logo.png, favicon-32.png, favicon-192.png,
│   │   │   apple-touch-icon.png
│   │   ├── hero/, about/     demo photography
│   │   ├── products/         demo photography, supplied gate-type images
│   │   │   └── gate-automation/, smart-locks/
│   │   ├── projects/         supplied project photos (2)
│   │   └── gallery/          14 demo gallery images
│   └── media/
│       ├── videos/           14 MP4 clips (13 project clips + 1 homepage demo)
│       └── posters/          14 matching WebP poster images
├── sitemap.xml
├── robots.txt
└── README.md                 (this file — not required on the server)
```

**Raw supplied media is deliberately kept outside this folder** in
`../sri-eminent-source-media/` (about 121 MB, 32 files). Do **not** upload that
folder; it is the master archive, not part of the deployable website.

---

## 4. Company details used

- **Name:** Sri Eminent Tech Solutions
- **Address:** ANU Enclave, 2nd Floor, D.No: 14-194/F2, Sai Brundawan Layout,
  Rajahmundry, Andhra Pradesh – 533107, India
- **Phone:** 86392 15918 (`tel:+918639215918`)
- **Email:** srieminenttechsolutions2020@gmail.com
- **Service area:** Rajahmundry, East Godavari, Andhra Pradesh, India

These values appear in the page markup (header/footer/JSON-LD) and in
`assets/js/config.js`. If they change, update both.

---

## 5. Editing content

- **Text and images:** edit the HTML directly. Sections are marked with comments
  such as `<!-- Product cards -->` or `<!-- Project videos -->`.
- **Colors, spacing, cards:** `assets/css/style.css` (design tokens are at the
  top: `--blue`, `--green`, `--navy`, `--light-blue`, etc.).
- **Breakpoints:** `assets/css/responsive.css`.
- **Motion / reduced motion:** `assets/css/animations.css`.
- **Phone/email/address:** search all HTML files, plus `config.js`. For example,
  in PowerShell from this folder:

  ```powershell
  Get-ChildItem -Recurse -Include *.html,*.js |
    Select-String -Pattern '86392 15918|srieminenttechsolutions2020@gmail.com'
  ```

- **Products dropdown and footer links:** repeated in every page's header/footer;
  keep the six product links in sync.
- **Enquiry form options:** `config.js` → `formOptions`, and the `<select>` in
  `contact.html`. Keep both lists identical.

---

## 6. Supplied project media (images and videos)

The client supplied photographs and videos, which have been optimised and
integrated into the site. **Derived, web-ready copies only** are inside
`assets/`; the originals live in `../sri-eminent-source-media/`.

### 6.1 Homepage showcase

| Website file | Source (raw archive) | Notes |
| --- | --- | --- |
| `assets/media/videos/home-gate-demo.mp4` | `home-page-images/hero_gate_open-2.mp4` | 864×480, ~1.2 MB, muted, loops in the “See It in Action” section |
| `assets/media/posters/home-gate-demo.webp` | frame from the same clip | Poster shown before playback |

The homepage clip starts muted automatically only when the visitor allows
motion. It pauses off-screen, has a visible Play/Pause button, and does not
autoplay at all for visitors who prefer reduced motion.

### 6.2 Project videos (13)

`gallery.html#project-videos` shows all 13 clips. The Automatic Gates page shows
a selection of six. Every clip has controls, `preload="none"` and a poster, so
nothing downloads until the visitor presses play.

| Clip | Website file | Raw source file |
| --- | --- | --- |
| 01 | `assets/media/videos/gate-video-01.mp4` | `media-CIHM0ogKEICAgIDeuvrbsQE.mp4` |
| 02 | `assets/media/videos/gate-video-02.mp4` | `media-CIHM0ogKEICAgIDu4IWChwE.mp4` |
| 03 | `assets/media/videos/gate-video-03.mp4` | `media-CIHM0ogKEICAgIDu4IXTYw.mp4` |
| 04 | `assets/media/videos/gate-video-04.mp4` | `media-CIHM0ogKEICAgIDu4LmfPQ.mp4` |
| 05 | `assets/media/videos/gate-video-05.mp4` | `media-CIHM0ogKEICAgIDu4LmzTg.mp4` |
| 06 | `assets/media/videos/gate-video-06.mp4` | `media-CIHM0ogKEICAgIDu4LnGrQE.mp4` |
| 07 | `assets/media/videos/gate-video-07.mp4` | `media-CIHM0ogKEICAgIDu4MWsmQE.mp4` |
| 08 | `assets/media/videos/gate-video-08.mp4` | `media-CIHM0ogKEICAgIDu4MXV1QE.mp4` |
| 09 | `assets/media/videos/gate-video-09.mp4` | `media-CIHM0ogKEICAgIDu4MXzWQ.mp4` |
| 10 | `assets/media/videos/gate-video-10.mp4` | `media-CIHM0ogKEICAgIDu4PmKxAE.mp4` |
| 11 | `assets/media/videos/gate-video-11.mp4` | `media-CIHM0ogKEICAgIDu4PmbbA.mp4` |
| 12 | `assets/media/videos/gate-video-12.mp4` | `media-CIHM0ogKEICAgIDu4PmvpgE.mp4` |
| 13 | `assets/media/videos/gate-video-13.mp4` | `media-CIHM0ogKEICAgIDu4PnxgQE.mp4` |

Posters: `assets/media/posters/gate-video-01.webp` … `gate-video-13.webp`
(WebP, taken from a clear frame of each clip).

**Encoding:** H.264 MP4, 960 px wide (clips 01 and 12 are 640×352), CRF 30
(clips 01 and 12: CRF 27), audio removed (`-an`), `faststart` enabled. Total
video weight is about 24 MB; posters about 700 KB.

### 6.3 Project photos (2)

| Website file | Raw source | Used on |
| --- | --- | --- |
| `assets/images/projects/gate-photo-white-sliding.webp` | `media-CIHM0ogKEICAgIDBwaGo9wE.jpeg` | Gallery, Automatic Gates page, social preview image |
| `assets/images/projects/gate-photo-wooden-sliding.webp` | `media-CIHM0ogKEICAgIDu4MWj6gE.jpeg` | Gallery, Automatic Gates page |

Both are labelled **“Project photo”** in the interface.

### 6.4 Supplied gate-type images (8)

`assets/images/products/gate-automation/` — shown on the Automatic Gates page
under “Explore the Gate Automation Range”, each labelled **“Supplied image”**:

| Website file | Raw source |
| --- | --- |
| `type-retractable-gate.webp` | `alumina-retractable-gate-500x500.jpg.jpeg` |
| `type-ms-sliding-main-gate.webp` | `automatic-ms-sliding-main-gate-designs-for-home-500x500.jpg.jpeg` |
| `type-motorized-sliding-gate.webp` | `motorized-sliding-gate-250x250.jpeg` |
| `type-gi-rolling-shutter.webp` | `automatic-gi-rolling-shutters-500x500.jpg.jpeg` |
| `type-industrial-rolling-shutter.webp` | `automatic-industrial-rolling-shutter-500x500.jpg.jpeg` |
| `type-boom-barrier.webp` | `automatic-boom-barriers-500x500.jpeg` |
| `type-articulated-boom-barrier.webp` | `articulated-boom-barrier-500x500.jpg.jpeg` |
| `type-road-barrier.webp` | `bft-road-barrier-500x500.jpg.jpeg` |

`assets/images/products/automatic-gates-car.webp` is the supplied
`cargate.jpg` image (a car entering an automated gate), labelled
**“Supplied company photo”** on the gates page.

### 6.5 Supplied smart lock images (6)

`assets/images/products/smart-locks/` — cropped from six supplied phone
screenshots (760×1253 each), shown on the Smart Locks page and in the gallery
under “Smart Lock Models”, labelled **“Supplied image”**:

| Website file | Raw source |
| --- | --- |
| `model-fingerprint-keypad.webp` | `media-CIHM0ogKEICAgIDurNTifw.jpeg` |
| `model-touch-keypad.webp` | `media-CIHM0ogKEICAgIDurNTizwE.jpeg` |
| `model-feature-diagram.webp` | `media-CIHM0ogKEICAgIDurNTi_AE.jpeg` |
| `model-reversible-handle.webp` | `media-CIHM0ogKEICAgIDurNS8Ig.jpeg` |
| `model-keypad-lifestyle.webp` | `media-CIHM0ogKEICAgIDurNSSLA.jpeg` |
| `model-lever-keypad.webp` | `media-CIHM0ogKEICAgIDurNTi0wE.jpeg` |

Some supplied product images include third-party brand markings (for example
Yale). They are used as supplied product examples; confirm usage permission
with the supplier before publishing if required.

### 6.6 Honesty labels

The interface distinguishes media sources on purpose:

- **Project video** — clip supplied by the company.
- **Project photo** — photograph supplied by the company.
- **Supplied image / Supplied company photo** — product/company image supplied
  by the company (not a photo of an installed project unless stated).
- **Demo image** — stock photograph for illustration only; the gallery and
  lightbox state clearly that these are *not* completed Sri Eminent Tech
  Solutions projects.

Keep these labels when replacing or adding media. If a stock photo is replaced
with a real project photo, update its badge and alt text accordingly.

### 6.7 Replacing media

- Keep the same file names to avoid editing HTML, or update the `src`/`poster`
  attributes where the file is referenced.
- Recommended: WebP for images, MP4 (H.264) for video, plus a poster image for
  every video.
- Keep the `width` and `height` attributes in the HTML in sync with the real
  dimensions to prevent layout shift.
- Videos on the gallery and product pages intentionally have **no autoplay**;
  keep `controls`, `preload="none"`, `playsinline` and a `poster`.
- The homepage showcase video is controlled by `initShowcaseVideo()` in
  `main.js`. It relies on `[data-showcase-video]` and `[data-video-toggle]`.

## 7. Before you go live

### 7.1 Set your domain

The site ships with the placeholder **`https://your-domain.com`** in canonical
links, Open Graph/Twitter tags, JSON-LD, `sitemap.xml` and `robots.txt`, and in
`websiteUrl` inside `assets/js/config.js`.

1. Replace the placeholder everywhere (from this folder):

   ```powershell
   Get-ChildItem -Recurse -Include *.html,*.xml,*.txt,*.js |
     ForEach-Object {
       $p = $_.FullName
       (Get-Content $p -Raw) -replace 'https://your-domain\.com','https://www.yourdomain.com' |
         Set-Content $p -NoNewline -Encoding UTF8
     }
   ```

   (Exclude `README.md` — it only mentions the placeholder in documentation.)

2. Update `<lastmod>` dates in `sitemap.xml` if you want fresh dates.
3. Re-check one page's `<link rel="canonical">` and `og:url` afterwards.

### 7.2 WhatsApp number

Open `assets/js/config.js`:

```js
whatsapp: {
  number: '', // e.g. '919876543210'
  ...
}
```

Enter the full international number, digits only (country code + number, no
`+`, spaces or dashes — e.g. `918639215918`). Every WhatsApp button then opens
`wa.me` with the prefilled message. **While empty**, clicking WhatsApp opens a
polite dialog with call/email options instead of a broken link — it never
pretends a chat is available.

### 7.3 Enquiry form endpoint

The form is real HTML with client-side validation, but it needs a destination.
Create a form at [Formspree](https://formspree.io) (or use your own HTTPS
endpoint that accepts JSON `POST`) and paste the public URL into:

```js
enquiry: {
  endpoint: 'https://formspree.io/f/xxxxxxxx',
  timeoutMs: 15000
}
```

- The payload includes `name`, `phone`, `email`, `product`, `message`, `page`
  and a honeypot field `_gotcha`.
- While `endpoint` is empty, the form shows an honest “not configured / not
  sent” message with phone and email alternatives. It **never fakes success**.
- Never put API secrets in `config.js`; a public form endpoint is all that is
  needed.
- After configuring, submit a test enquiry and confirm it arrives.

### 7.4 Map pin (optional)

`SITE.map.coordinates` is empty by default, so the map and directions use an
address search for the Rajahmundry office. Once the exact pin is verified, set
coordinates as `'latitude,longitude'` (e.g. `'17.00050,81.80400'`) and both the
embedded map and the “Get Directions” links use them automatically.

### 7.5 Social links (optional)

Fill any of `facebook`, `instagram`, `youtube`, `linkedin`, `twitter` in
`SITE.social`. Empty networks stay hidden in the footer — no dead icons.

---

## 8. Demo stock images

The demonstration photography (hero, about, product cards, gallery demo items)
comes from **Unsplash** and **Pexels** and is used for illustration only. It is
downloaded, cropped and converted to WebP; no attribution is required by their
licences, but sources are listed here for traceability.

- Unsplash images use IDs of the form `photo-…` on `images.unsplash.com`.
- Pexels images use numeric photo IDs on `images.pexels.com`.

| Website image(s) | Source |
| --- | --- |
| `hero/hero-main.webp` | Unsplash `photo-1728721529009-bfaab6fcc8e6` |
| `about/about-main.webp` | Unsplash `photo-1757478558261-74c6476c6bf5` |
| `about/about-home.webp` | Unsplash `photo-1706164971309-fb4785fe6ceb` |
| `about/about-monitoring.webp` | Unsplash `photo-1794941709658-3bbe8a1ef96e` |
| `products/automatic-gates.webp`, `gallery/automatic-gate-01.webp` | Unsplash `photo-1790212763348-dc86d1820b6a` |
| `products/automatic-gates-sliding.webp`, `gallery/automatic-gate-02.webp` | Unsplash `photo-1790249194835-55d918557f79` |
| `gallery/automatic-gate-03.webp` | Unsplash `photo-1645005049035-c35644b627ba` |
| `products/smart-locks.webp`, `gallery/smart-door-lock-01.webp` | Unsplash `photo-1655194826649-33a197c6cb2f` |
| `products/smart-locks-ecosystem.webp`, `gallery/home-security-01.webp` | Unsplash `photo-1558002038-1055907df827` |
| `gallery/smart-door-lock-02.webp` | Pexels `6689288` |
| `products/video-doorbells.webp`, `gallery/video-doorbell-01.webp` | Unsplash `photo-1646753002835-74296cb27a83` |
| `products/video-doorbells-device.webp` | Unsplash `photo-1665065203076-580dd2364b2d` |
| `products/video-doorbells-install.webp`, `gallery/video-doorbell-02.webp` | Unsplash `photo-1726471751243-adcc6e586479` |
| `products/security-cameras.webp`, `gallery/outdoor-camera-01.webp` | Unsplash `photo-1635348740027-008b4b86aaf0` |
| `products/security-cameras-outdoor.webp` | Unsplash `photo-1510849911856-cdc9335e5597` |
| `products/security-cameras-indoor.webp`, `gallery/indoor-camera-01.webp` | Pexels `27505236` |
| `products/security-cameras-smart-home.webp`, `gallery/indoor-camera-02.webp` | Pexels `30170004` |
| `products/door-window-sensors.webp`, `gallery/home-security-02.webp` | Unsplash `photo-1474926136673-20f4d627b833` |
| `products/door-window-sensors-frame.webp` | Unsplash `photo-1616307193065-dbcd2f763552` |
| `products/door-window-sensors-door.webp` | Unsplash `photo-1722348675220-ad796b88b724` |
| `products/smoke-co-alarms.webp` | Unsplash `photo-1689307177495-fea6058b7366` |
| `products/smoke-co-alarms-ceiling.webp`, `gallery/home-security-03.webp` | Unsplash `photo-1665655034446-1536f6de3fe6` |
| `products/smoke-co-alarms-alert.webp` | Pexels `39183052` |
| `gallery/outdoor-camera-02.webp` | Unsplash `photo-1496368077930-c1e31b4e5b44` |

All demo images are labelled **“Demo image”** in the gallery and product photo
captions. When you replace them with real project photos, change the label and
alt text to match reality, and confirm the photographer/model permissions for
any people shown.

Two unused stock files were removed from the site after the supplied media was
integrated and are archived in `../sri-eminent-source-media/removed-stock/`.

---

## 9. Testimonials

`testimonials.html` contains **sample placeholder testimonials** so the layout
can be reviewed. They are marked as samples on the page. Replace them with real,
permission-granted customer feedback (name, location, quote) before publishing,
and remove the sample notice. No review markup (Review/AggregateRating) is
included in the structured data, so search engines will not treat the samples as
real ratings.

---

## 10. Deployment (cPanel)

1. Optionally update the domain and settings above, and re-test locally.
2. Zip the **contents** of `sri-eminent-website/` (all HTML pages, `assets/`,
   `sitemap.xml`, `robots.txt`). Do **not** include
   `../sri-eminent-source-media/`.
3. In cPanel → **File Manager**, open `public_html` (or the add-on domain's
   document root) and upload the zip, then **Extract**.
4. Confirm `index.html` sits directly in the document root and that the
   `assets/` and `products/` folders keep their structure and exact names
   (Linux hosting is case-sensitive).
5. File permissions: files `644`, folders `755`.
6. Enable HTTPS (AutoSSL / Let's Encrypt), then update the domain placeholder
   and re-check that all URLs use `https://`.
7. Test the live site: navigation, all six product pages, gallery filters and
   lightbox, video playback, WhatsApp behaviour, enquiry form, map link, and
   the site on a phone.

No PHP, database or special server modules are required. If the form endpoint
is an external service, the host only needs outbound HTTPS from the visitor's
browser (the request is sent by JavaScript, not by the server).

---

## 11. SEO, accessibility and performance

**SEO**

- Unique `<title>`, meta description, canonical and Open Graph/Twitter tags on
  every page (replace the domain placeholder before launch).
- JSON-LD: `LocalBusiness` + `WebSite` (home), `Service` + `FAQPage` +
  `BreadcrumbList` (product pages), `CollectionPage` + `ImageGallery` (gallery),
  `ContactPage` (contact). No invented reviews, ratings, awards or history.
- `sitemap.xml` lists all 13 pages; `robots.txt` allows everything and points
  to the sitemap.
- Demo gallery images are labelled as illustrations in visible text, not just
  metadata.

**Accessibility**

- Skip link, landmark elements, one `<h1>` per page, labelled forms and buttons.
- Keyboard support: mobile menu, Products dropdown, gallery lightbox (Esc,
  arrow keys, focus trap), WhatsApp dialog (Esc, focus return), back-to-top.
- Videos: native controls, accessible names, visible Play/Pause toggle on the
  homepage, no autoplay on gallery/product pages.
- `prefers-reduced-motion`: reveal/hover animations are disabled and the
  homepage video does not autoplay (it can still be started manually).
- Focus styles, sufficient colour contrast for text on navy/white, descriptive
  alt text and honest captions.

**Performance**

- No frameworks; one small local icon bundle; deferred scripts.
- Images are WebP, sized and lazy-loaded below the fold (`loading="lazy"`,
  explicit `width`/`height`).
- Gallery videos use `preload="none"` + posters, so the page stays light until
  a visitor chooses to watch (total video weight ≈ 24 MB if all are played).
- Total deployable site size is about 28 MB, dominated by the 14 video clips.
- Fonts load from Google Fonts; see `assets/fonts/README.txt` for optional
  self-hosting if you need to avoid third-party requests.

**Browser support:** current Chrome, Edge, Firefox and Safari (including iOS
and Android). Older browsers without `IntersectionObserver` or `aspect-ratio`
still show all content; reveal animations are skipped gracefully.

---

## 12. Verification checklist

- [ ] Domain placeholder replaced in HTML, `sitemap.xml`, `robots.txt` and
      `config.js`.
- [ ] WhatsApp number set (or the fallback dialog accepted as intentional).
- [ ] Enquiry endpoint set and a live test submission received.
- [ ] Map pin verified (optional) and directions open correctly.
- [ ] All header/footer phone and email links tested on desktop and mobile.
- [ ] Six product pages open from the Products dropdown and footer.
- [ ] Gallery: filters, lightbox, jump links (`#project-videos`,
      `#project-photos`, `#lock-models`, `#demo-gallery`), all 13 videos play,
      all 2 project photos and 6 lock images load.
- [ ] Homepage showcase video autoplays muted, pauses via the button and when
      scrolled away, and stays paused under reduced-motion settings.
- [ ] No horizontal scrolling at 1920, 1366, 1024, 768, 430 and 375 px.
- [ ] No broken images or console errors; icons all render.
- [ ] Testimonials replaced or sample notice retained intentionally.
- [ ] HTTPS active; sitemap submitted in Google Search Console (optional).

---

## 13. Credits and licences

- **Design and build:** custom static site for Sri Eminent Tech Solutions.
- **Logo and supplied project media:** © Sri Eminent Tech Solutions; used with
  the company's permission. Raw masters are archived outside the website.
- **Demo photography:** Unsplash (unsplash.com) and Pexels (pexels.com) under
  their respective free licences; see the source list in section 8.
- **Fonts:** Sora and Manrope via Google Fonts, SIL Open Font License.
- **Icons:** [Lucide](https://lucide.dev) 0.468.0, ISC licence, self-hosted at
  `assets/js/vendor/lucide.min.js`.

---

## 14. Known limitations

- The **domain** and **exact map coordinates** were not supplied; placeholders
  are used until you set them.
- The **WhatsApp number** and **form endpoint** were not supplied; the site
  falls back honestly instead of showing broken links or fake success.
- Testimonials are **samples**, not real customer reviews.
- Stock demonstration images are illustrative and are labelled as such.
- Video quality was reduced for the web (960 px wide, no audio). The original
  clips remain in `../sri-eminent-source-media/` if higher-quality versions are
  needed later.
- Some supplied lock images contain third-party brand markings; confirm usage
  rights with the supplier before publication if required.

