# Pizzeria am Medienhafen — Website Project

Static website for **Pizzeria am Medienhafen**.  
Designed for GitHub Pages or any standard static web host. Tailwind is compiled locally at build time; the published website has no Tailwind runtime dependency.

This documentation reflects the current code structure. The `assets/` folder can be large and does not need to be sent with every edit, but every referenced media file must stay in the expected path with exact casing.

## Current project structure

Keep this structure exactly as it is:

```txt
project/
├── index.html
├── about/
│   └── index.html
├── speisekarte/
│   └── index.html
├── README.md
├── DESIGN.md
├── PRODUCT.md
├── package.json
├── package-lock.json
├── tailwind.config.js
├── robots.txt
├── sitemap.xml
├── css/
│   ├── fonts.css
│   ├── tailwind-input.css
│   ├── tailwind.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   ├── responsive.css
│   └── gallery-carousel.css
├── js/
│   └── script.js
├── scripts/
│   ├── optimize-images.cjs
│   └── validate-seo.cjs
└── assets/
    ├── downloads/
    ├── images/
    ├── videos/
    └── fonts/
```

## Core editing rules

### Exact-scope rule

Only change what was explicitly requested. Do not redesign, rename, refactor, restyle, reorder, optimize, or update unrelated files.

### Whole-project consistency rule

Before editing, check the full project context. Every edit must remain plausible across:

```txt
index.html
about/index.html
speisekarte/index.html
tailwind.config.js
css/fonts.css
css/tailwind-input.css
css/tailwind.css
css/base.css
css/layout.css
css/components.css
css/responsive.css
css/gallery-carousel.css
js/script.js
README.md
DESIGN.md
PRODUCT.md
```

If one file references a class, ID, media path, modal, button, script behavior, CSS variable, or breakpoint, confirm that the related files still support it.

### No unwanted filename changes

Do **not** rename existing files unless the user explicitly requests it and all references are changed at the same time.

File names are case-sensitive on GitHub Pages and most web servers. These are different files:

```txt
glazed.jpg
glazed.JPG
Calzone.mp4
calzone.mp4
```

### Dead-code rule

Avoid dead code. If a new implementation replaces an old code structure, remove the obsolete structure instead of leaving unused selectors, duplicate logic, inactive classes, old media references, or stale comments behind.

Do not keep “backup code” inside production files. Use version control for history.

## Current HTML/CSS/JS versions

`index.html` currently loads:

```html
<link rel="stylesheet" href="css/fonts.css?v=1">
<link rel="stylesheet" href="css/tailwind.css?v=6">
<link rel="stylesheet" href="css/base.css?v=16">
<link rel="stylesheet" href="css/layout.css?v=31">
<link rel="stylesheet" href="css/components.css?v=53">
<link rel="stylesheet" href="css/responsive.css?v=69">
<link rel="stylesheet" href="css/gallery-carousel.css?v=8">
<script defer src="js/script.js?v=56"></script>
```

Increase only the version number of a file that was actually changed. Keep shared references in sync across all three pages.

## Required image files

Place these files in:

```txt
assets/images/
```

The current code expects:

```txt
assets/images/pizzeria-am-medienhafen-logo.svg
assets/images/holzofen-pizzeria-duesseldorf-medienhafen.webp
assets/images/holzofen-pizzeria-duesseldorf-medienhafen-mobil.webp
assets/images/italienisches-restaurant-medienhafen-atmosphaere.webp
assets/images/pizza-calzone-medienhafen.webp
assets/images/pizzabaecker-holzofen-duesseldorf.webp
assets/images/pizzeria-am-medienhafen-duesseldorf.webp
assets/images/holzofenpizza-frisch-gebacken-duesseldorf.webp
assets/images/holzpalette-restaurant-medienhafen.webp
assets/images/restaurant-medienhafen-detail.webp
assets/images/terrasse-pizzeria-medienhafen.webp
assets/images/italienischer-salat-nicoise-duesseldorf.webp
assets/images/restaurant-medienhafen-aussen-terrasse.webp
assets/images/terrasse-sitzplaetze-pizzeria-medienhafen.webp
assets/images/spaghetti-basilikum-pasta-duesseldorf.webp
assets/images/rucola-tomaten-salat-parmesan.webp
assets/images/caprese-tomate-mozzarella-basilikum.webp
```

## Required video files

Place these files in:

```txt
assets/videos/
```

The current code expects:

```txt
assets/videos/hero-loop.mp4
assets/videos/hero-loop-mob.mp4
assets/videos/Calzone.mp4
```

Current behavior:

```txt
hero-loop.mp4                  desktop hero video
hero-loop-mob.mp4              mobile hero video
holzofen-pizzeria-duesseldorf-medienhafen.webp
                               desktop hero poster/fallback
holzofen-pizzeria-duesseldorf-medienhafen-mobil.webp
                               mobile hero poster/fallback
Calzone.mp4                    signature dish video
```

## CSS file responsibilities

### `css/base.css`

Global foundation:

```txt
theme variables
brand colors
brand utility fallbacks
browser defaults
body/html defaults
scrollbar styling
```

### `css/layout.css`

Structural and section-level layout:

```txt
shared page width and gutters
hero grid and information row
two-column Calzone layout and video aspect ratio
menu background
gallery background
contact background and wood-texture layer
off-screen rendering hints
```

### `css/components.css`

Reusable visual components and interaction states:

```txt
fixed navbar, PAM wordmark and call button
hero overlay, oven mark, title and menu link
address, opening hours link, static Google rating and playback controls
initial fade-up animation
CSS view-timeline reveal animation
accessible menu tabs, dedicated menu layout and print styles
paired photos and text on the About page
Kontakt layout with hours before the map on mobile
OpenStreetMap styling
opening hours formatting
desktop back-to-top button
video fallback presentation
CTA styling
modal styling
```

The `.reveal` implementation uses `animation-timeline: view()` inside `@supports`. It uses opacity and a short translate only; blur is not applied. Large structural menu, gallery, map, and contact containers stay permanently sharp to prevent half-finished mobile animations. The default state keeps content visible in browsers without support. No reading-progress bar is implemented.

### `css/responsive.css`

Responsive overrides only:

```txt
mobile navbar with a persistent call button and dark dropdown
mobile hero media, visible title, menu button and compact information row
mobile Calzone video keeps its landscape aspect ratio so the complete dish remains visible
mobile Calzone description starts directly below the media with compact spacing
mobile Speisekarte 2 × 3 tabs
dedicated menu category links in three columns on mobile
mobile Kontakt wood-texture rotation
mobile modal sizing
small-phone corrections
landscape corrections
reduced-motion overrides
```

### `css/gallery-carousel.css`

Dedicated mobile and desktop gallery behavior:

```txt
horizontal flex track
mandatory scroll snapping
centered cards
mobile 4:5 cards
desktop 16:10 cards
touch and trackpad scrolling
native ::scroll-button controls where supported
native ::scroll-marker indicators where supported
JavaScript indicator fallback only where native markers are unavailable
continuous center-distance focus weighting
focused card at full size, brightness and contrast
neighboring cards progressively smaller and darker
normal scroll-snap behavior remains available without the focus script
```

`responsive.css` should stay lean. Shared reusable component styling belongs in `components.css`; only breakpoint-specific overrides belong in `responsive.css`. Carousel-specific behavior belongs only in `gallery-carousel.css`.

## JavaScript behavior

`js/script.js` controls:

```txt
navbar scroll state
mobile hamburger menu open/close behavior
desktop-only back-to-top button visibility, focus return and native scrolling
responsive menu links and legacy desktop menu redirects
Speisekarte tab switching
keyboard navigation for tabs with Arrow keys, Home and End
mobile swipe between Speisekarte tabs
Impressum and Datenschutz modals with focus management and focus trapping
hero video source selection using data-src and data-src-mobile
below-the-fold lazy video loading
video play/pause controls and poster fallback on error
automatic pause outside the viewport and while the browser tab is hidden
resume only visible videos when playback is enabled
continuous gallery focus weighting based on distance from the carousel center
four-second image rotation while the gallery is visible, with manual pause and resume
```

Content reveal is no longer controlled by JavaScript. It is implemented in `css/components.css` with CSS view timelines. JavaScript uses `IntersectionObserver` to preload media and run videos and gallery rotation while visible.

All three pages share a fixed header with the PAM wordmark, Speisekarte, Über uns, Galerie, Kontakt and a telephone order button. Below 768px, the four links move into a dark dropdown. The call button stays visible. Escape closes the dropdown and returns focus to the toggle.

## Current page structure

The project has a conversion-focused home page, a dedicated `/speisekarte/` page and one editorial SEO/GEO subpage.

### Home page

```txt
Wood oven hero with title and Speisekarte link
Hero information row with address, hours link, static Google rating (4,4 / 5) and play/pause
Signature dish / Calzone
Speisekarte (mobile only; desktop links to /speisekarte/)
Galerie
Kontakt & Öffnungszeiten
Footer
Impressum modal
Datenschutz modal
Desktop back-to-top button
```

### `/about/`

```txt
Breadcrumb and compact page heading
Family history since 1998, kitchen and location in Düsseldorf-Unterbilk
Photos of the pizza maker, wood-fired pizzas and terrace
Visible FAQ
Phone link for orders and reservations
Footer
```

## Current responsive behavior

### Desktop

```txt
full desktop navigation
desktop hero video enabled
dedicated Speisekarte with category anchors and PDF download
larger visual rhythm
wide gallery carousel with centered snapping
native CSS carousel arrows and dots where supported
map and contact information side by side from 1024px
desktop-only back-to-top button
```

### Mobile

```txt
left-aligned PAM wordmark, call button and hamburger menu
hero-loop-mob.mp4 selected by JavaScript when available
centered hero title, oven mark and Speisekarte button
Calzone.mp4 keeps its landscape aspect ratio on mobile so the complete dish remains visible
Speisekarte tabs arranged 2 columns × 3 rows
gallery uses portrait cards, touch swiping and centered snapping
Kontakt in one column with opening hours before the map
holzpalette-restaurant-medienhafen.webp rotated/scaled for mobile background fit
```

## CSS feature compatibility

The project uses progressive enhancement for newer CSS scrolling features.

```txt
animation-timeline: view()          viewport entrance animation
::scroll-button()                   generated carousel arrows
::scroll-marker / scroll-marker-group
                                    generated carousel indicators
```

Fallback behavior:

```txt
content stays visible when view timelines are unsupported
gallery remains horizontally scrollable and snap-enabled
arrows and dots may be absent in browsers without the new pseudo-elements
the lightweight focus script enhances scale and highlighting but is not required for scrolling
no JavaScript reveal fallback is required
```

Both videos autoplay muted when visible and have individual pause buttons. `prefers-reduced-motion` disables entrance animations and smooth scrolling.

## Brand color system

The project uses these CSS variables in `css/base.css` and the same values in `tailwind.config.js`:

```txt
--brand-red:        #D5391E
--brand-gold:       #F38A57
--brand-gold-light: #FFAB75
--brand-cream:      #FFF5E3
--brand-warm:       #F5E6D0
--brand-dark:       #120F0C
--brand-surface:    #1C1612
--brand-surface-2:  #241B14
--brand-muted:      #D9C6B3
```

## Video notes

For reliable browser playback:

```txt
Use .mp4
Prefer H.264 video codec
Prefer AAC audio codec, even if muted
Keep videos compressed for GitHub Pages
Use exact filenames and casing
Keep muted, loop, playsinline, and data-autoplay-video behavior aligned with script.js
```

The hero video is chosen by JavaScript:

```txt
desktop: data-src="assets/videos/hero-loop.mp4"
mobile:  data-src-mobile="assets/videos/hero-loop-mob.mp4"
```

Both home videos have individual play/pause controls. Manual pauses persist across scrolling and browser tab changes. If a video fails to load, `script.js` displays the poster and hides its control.

## Local fonts and map

The site serves Bodoni Moda and Jost from `assets/fonts/` through `css/fonts.css`. Keep both OFL licenses with the files. The contact section uses `assets/images/standort-medienhafen.svg`, a local drawing based on [OpenStreetMap data](https://www.openstreetmap.org/copyright). Keep the linked attribution directly below the map. Only opening a link requests the external map service.

## SEO and structured data

All three HTML pages contain canonical, description, robots, Open Graph and Twitter metadata. The home page exposes a linked Schema.org graph for `WebSite`, `WebPage`, `Restaurant` and `ImageObject` entries. The Restaurant links to `/speisekarte/#menu-schema`. The dedicated menu page contains `WebPage`, `BreadcrumbList`, `Menu`, `MenuSection`, all 76 `MenuItem`/`Offer` pairs and a `DigitalDocument` for the PDF download. `/about/` adds `AboutPage`, `BreadcrumbList` and visible, matching `FAQPage` data. `robots.txt` points search engines to `sitemap.xml`. Keep address, telephone number, opening hours and production URLs aligned across HTML, JSON-LD and the sitemap.

Run the local SEO consistency check after content, price, schema or asset changes:

```txt
npm run validate:seo
```

## Local CSS build

Install dependencies once and rebuild the generated Tailwind file after changing utility classes or `tailwind.config.js`:

```txt
npm install
npm run optimize:images
npm run build
```

`npm run optimize:images` regenerates production WebP files from the matching descriptive JPEG sources. Commit the generated WebP files and `css/tailwind.css`; never commit `node_modules/`. The production page must not load `cdn.tailwindcss.com`.

## Local testing

Recommended:

```txt
VS Code → Live Server → right-click index.html → Open with Live Server
```

A local server is safer than opening the file via `file://`, especially for video behavior.

## Prüfliste vor Veröffentlichung

- [ ] **Kennnummer klären.** Ist eine USt-IdNr. oder W-IdNr. vergeben, eine davon in beide Impressumstexte eintragen. Keine persönliche Steuer-ID oder Steuernummer veröffentlichen. Siehe die [FAQ des Bundeszentralamts für Steuern](https://bzst.de/DE/Unternehmen/Identifikationsnummern/Wirtschafts-Identifikationsnummer/FAQ/faq_widnr.html).
- [ ] **Registereintrag klären.** Bei Eintragung das Register und die Registernummer ergänzen. Bei einer juristischen Person auch die Rechtsform und Vertretungsberechtigten angeben. Maßgeblich ist [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html).
- [ ] Mit dem Betrieb abgleichen, ob die bisherige Angabe zur Nichtteilnahme an Verbraucherschlichtung weiter zutrifft ([§ 36 VSBG](https://www.gesetze-im-internet.de/vsbg/__36.html)).
- [ ] Tatsächliche Löschpraxis für Anfragen, Bestellungen und Reservierungen sowie die Dienstleistervereinbarungen prüfen. Falls ein Datenschutzbeauftragter bestellt ist, dessen Kontaktdaten ergänzen. Siehe [Art. 13 und 21 DSGVO](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679) und [§ 147 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html).

Die Rechtstexte stehen parallel in `index.html` und `speisekarte/index.html`. Die Seite `about/` verweist auf die Startseite. Nach Änderungen mit `npm run validate:seo` auf Übereinstimmung prüfen.

## GitHub Pages deployment

Typical workflow:

```txt
1. Run `npm run build` after Tailwind-related changes.
2. Push project files to GitHub.
3. Go to repository Settings.
4. Open Pages.
5. Select the main branch and root folder.
6. Save.
7. Wait until GitHub Pages publishes the site.
```

After updating files, hard refresh:

```txt
Ctrl + F5
```

or test in a private/incognito browser window.

## Common troubleshooting

### An image does not appear

Check:

```txt
1. Is the file inside assets/images/?
2. Does the filename match exactly?
3. Does the casing match exactly?
4. Is the path in index.html or CSS correct?
5. Was the file actually uploaded to GitHub?
```

### A video does not play

Check:

```txt
1. Is the file inside assets/videos/?
2. Is the filename exactly correct?
3. Is the MP4 encoded as H.264?
4. Is the file too large?
5. Did the browser cache an old version?
6. Does script.js select the expected desktop/mobile source?
```

### Styles look wrong after upload

Check:

```txt
1. Hard refresh with Ctrl + F5.
2. Verify CSS files are uploaded.
3. Increase only the changed file's cache-busting query version.
4. Confirm css/base.css still contains the brand fallback utilities.
5. Confirm responsive overrides are not duplicated elsewhere.
```

## Current production domain

```txt
pam-pizzeria-am-medienhafen.de
```

## Dedicated menu route

- Public route: `/speisekarte`, served by `speisekarte/index.html`. Static hosts normally redirect it to the canonical `/speisekarte/`.
- At the existing desktop breakpoint (768px and above), the home menu section is hidden and menu links open the dedicated page. Mobile retains the home menu, category tabs and swipe interaction.
- Both menus list 76 items. The dedicated page shows all items, descriptions, prices and allergen information in HTML at every width, even without JavaScript. Category links are native, shareable fragment links.
- Both menus serve `assets/downloads/Sk_Aktuell.pdf`. The home page uses `Speisekarte-Pizzeria-am-Medienhafen.pdf` as the download name and the dedicated page uses `Sk_Aktuell.pdf`. Keep the published PDF, both HTML menus and JSON-LD in sync when dishes or prices change.
- Existing desktop `#menu` links are forwarded by JavaScript to the new page. Mobile keeps scrolling to the home section.
- Sitemap, canonical metadata, social metadata and Restaurant.hasMenu reference the dedicated route. No framework, rewrite rule, backend or deployment change is required.
- Preserve the lowercase directory spelling `speisekarte` for case-sensitive hosting. The existing artwork and menu source files remain in that directory.
- Validation includes all three public pages: `npm run build` and `npm run validate:seo` (on PowerShell with restricted script execution, use `npm.cmd`).
