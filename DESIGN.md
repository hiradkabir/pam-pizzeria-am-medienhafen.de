---
version: "1.9"
generated: "2026-07-16"
project: "Pizzeria am Medienhafen"
register: brand
source_files:
  - index.html
  - about/index.html
  - speisekarte/index.html
  - tailwind.config.js
  - css/tailwind-input.css
  - css/tailwind.css
  - css/base.css
  - css/layout.css
  - css/components.css
  - css/responsive.css
  - css/gallery-carousel.css
  - js/script.js
  - README.md
  - DESIGN.md
  - PRODUCT.md
---

# Design System — Pizzeria am Medienhafen

## Design intent

The site should feel like a warm, established neighbourhood pizzeria in Düsseldorf's Medienhafen: dark, firelit, wood-influenced, authentic, and direct.

The visual system should suggest:

```txt
wood oven
warm restaurant light
handmade food
Mediterranean restraint
local familiarity
```

It should not look like:

```txt
a generic delivery app
a SaaS landing page
an Italian flag template
a neon food startup
```

## Implementation summary

The design is implemented as a static home page, a dedicated `/speisekarte/` page and an editorial `/about/` subpage.

```txt
index.html                 content, SEO/Restaurant metadata, section order, media references, modals
about/index.html           family history, kitchen, location, FAQ, breadcrumb and call button
speisekarte/index.html     complete menu, category anchors, PDF download and Menu metadata
tailwind.config.js         build-time utility theme and content scanning
css/tailwind.css           generated, locally hosted Tailwind utilities
css/base.css               brand variables, color fallbacks, browser defaults
css/layout.css             structural helpers and section backgrounds
css/components.css         navigation, story sections, menu, CSS view reveals, map and video controls
css/responsive.css         breakpoint-specific mobile/desktop overrides only
css/gallery-carousel.css   scroll-snap gallery styling and distance-weighted focus presentation
js/script.js               required interaction behavior, visibility-based video playback and fallback
```

`responsive.css` should stay lean and contain breakpoint-specific overrides only. Shared component styling belongs in `components.css`. Carousel behavior is isolated in `gallery-carousel.css` so it does not conflict with general gallery-image styling.

## Palette

The color system is defined in `:root` in `css/base.css` and mirrored in `tailwind.config.js`. Tailwind is compiled locally; no runtime CDN is used.

| Token | Hex | Role | Usage |
|---|---:|---|---|
| `--brand-red` | `#D5391E` | Primary action | Telephone order buttons |
| `--brand-gold` | `#F38A57` | Main accent | Labels, dividers and borders |
| `--brand-gold-light` | `#FFAB75` | Warm highlight | Hover and focus states |
| `--brand-cream` | `#FFF5E3` | Main text | Wordmark, headings, menu button and active tab |
| `--brand-warm` | `#F5E6D0` | Soft warm tone | Tints and secondary warmth |
| `--brand-dark` | `#120F0C` | Deep base | Page background and fixed navigation |
| `--brand-surface` | `#1C1612` | Primary surface | Menu and signature section |
| `--brand-surface-2` | `#241B14` | Secondary surface | Footer |
| `--brand-muted` | `#D9C6B3` | Muted text | Descriptions, labels, supporting copy |

## Typography

All three pages load Bodoni Moda and Jost locally via css/fonts.css. The WOFF2 files and OFL licenses are in assets/fonts/.

```txt
Display/headings: Bodoni Moda
Body/navigation:  Jost
Base html size:   19px
```

### Current type hierarchy

```txt
PAM wordmark:
italic Bodoni Moda with a curved red underline

Hero title:
components.css → #hero-title → bold Pizzeria above italic am Medienhafen

Mobile hero title:
responsive.css → #hero-title → scales with viewport width and height

Section headings:
bold Bodoni Moda with an italic Calzone heading

Labels:
Jost, uppercase, tracked, small size

Body:
Jost, muted warm text, relaxed line-height
```

Use Bodoni Moda for emotional emphasis and section identity.  
Use Jost for functional navigation, labels, prices, buttons, and paragraph text.

## Layout principles

```txt
dark page base
large atmospheric hero
section rhythm with generous vertical padding
compact mobile sections
home section anchors plus dedicated menu navigation on desktop
Kontakt with hours before the map on mobile
no separate mobile HTML
```

Desktop allows more atmosphere and hover detail.  
Mobile prioritizes speed, visible CTAs, reduced vertical space, and readable interaction.

## Section design

### About page

Short sections about the family, kitchen and neighbourhood pair with photos of the pizza maker, wood-fired pizzas and terrace. The visible FAQ and a phone link for orders and reservations follow the story.

### Navigation

All pages share a fixed header with the PAM wordmark on the left and a red telephone order button on the right. The home header is transparent over the hero and turns dark after scrolling. The links appear in the same order everywhere — Speisekarte, Über uns, Galerie, Kontakt. Below 768px they move into a dark dropdown beside the always-visible order button.

### Hero

Purpose: immediate atmosphere and identity.

Current behavior:

```txt
desktop hero video: hero-loop.mp4
mobile hero video: hero-loop-mob.mp4
desktop hero poster/fallback: holzofen-pizzeria-duesseldorf-medienhafen.webp
mobile hero poster/fallback: holzofen-pizzeria-duesseldorf-medienhafen-mobil.webp
dark gradient overlay behind centered text
oven mark between Holzofenpizza and Seit 1998
two-line Bodoni title and cream Speisekarte button on all screens
address, opening hours link, Google rating and playback button along the bottom
```

JavaScript selects the matching `data-src` or `data-src-mobile` video. On phones, the information links stack beside the play/pause button. The address opens Apple Maps and the opening hours link goes to `#contact`.

The manually maintained Google Maps link shows 4,4 out of 5 stars, with the fifth star 40% filled. It uses no review count, widget, API request or tracking script.

### Signature dish

The Calzone video sits beside its description, menu number, price and link to the full menu.

```txt
video: assets/videos/Calzone.mp4
poster/fallback: assets/images/pizza-calzone-medienhafen.webp
```

On mobile, the landscape video spans the screen above the description. Its play/pause button sits in the lower right corner.

### Speisekarte

Below 768px, the home menu has six tabs in two columns over a warm gradient. From 768px, links open `/speisekarte/`. Both layouts list the same 76 items.

### Galerie

Gallery images should feel tactile and real while remaining easy to browse.

The gallery is one horizontal scroll-snap carousel on mobile and desktop:

```txt
horizontal swipe / trackpad scrolling
mandatory scroll snapping
one centered card per stop
automatic advance after four seconds on screen, with a pause button on the photo
part of the next card remains visible
native CSS scroll buttons and markers where supported
lightweight center-distance focus calculation
no carousel library
```

The focused card is automatically brought forward at full scale, brightness and contrast. Cards become progressively smaller, darker and less prominent as their distance from the center increases.

Desktop:

```txt
wide 16:10 cards
larger centered viewport
hover image zoom and warm border emphasis
mouse, trackpad and horizontal scrolling
```

Mobile:

```txt
portrait-oriented 4:5 cards
touch swiping with momentum
mandatory centered snapping
compact spacing without a separate mobile grid
```

Browsers without support for the new `::scroll-button()` and `::scroll-marker` pseudo-elements still retain a functional swipe-and-snap carousel.
The JavaScript dot row is a fallback only and is hidden when native scroll markers are supported.

### Kontakt

```txt
local SVG map with linked OpenStreetMap attribution
address and opening hours nearby
phone/order CTA
single-column flow with opening hours before the map on mobile
two columns from 1024px
```

`holzpalette-restaurant-medienhafen.webp` is used as a warm background layer in the Kontakt section and is adjusted in `responsive.css` for mobile.

## Components

### Action buttons

```txt
telephone orders: white text on --brand-red
hero menu and PDF download: --brand-dark text on --brand-cream
rounded ends with brief hover and press feedback
mobile header call button and menu toggle: at least 44px tall
```

### Desktop back-to-top button

```txt
desktop only
brand-toned circular control
appears after scrolling
returns focus to main content and uses native scrolling
```

### Menu tabs

```txt
uppercase Jost
muted default
cream active state with dark text
ARIA tab/tabpanel semantics
Arrow Left/Right, Home and End keyboard navigation
mobile 2 × 3 grid
```

### Opening hours

The outer Kontakt block provides the visual surface. Inner rows should stay simple and readable.

## Motion

Motion should be warm and restrained.

Allowed:

```txt
initial fade-up entrance
CSS view-timeline reveal as content enters the viewport
tab fade
subtle carousel image zoom
desktop back-to-top animation
```

The general `.reveal` behavior is implemented in CSS with `animation-timeline: view()`. It does not use a JavaScript scroll observer and does not create a reading-progress bar. The reveal uses only opacity and a short vertical translation—never blur. Large menu, gallery, map, and contact containers are excluded so long mobile sections remain fully sharp and readable. Unsupported browsers use the visible-content fallback.

Avoid:

```txt
bouncy UI
large rotating elements
aggressive hover effects
motion that blocks reading
scroll listeners used only for decorative entrance animation
```

Honor `prefers-reduced-motion` wherever motion is decorative.

## Media direction

Use real restaurant photos/videos only.

Current media assumptions:

```txt
hero video: oven/fire/food atmosphere
Calzone video: signature dish
gallery: actual restaurant and food images
holzpalette-restaurant-medienhafen.webp: background texture for Kontakt
```

Assets are large and may not be included in every edit request, but the documented paths must remain stable.

Both home videos pause outside the viewport or in a hidden browser tab. A manual pause survives scrolling and switching tabs. Both videos loop muted and start when they enter the viewport, including with reduced motion enabled.

## Mobile design constraints

Mobile is a primary use case.

Mobile rules:

```txt
fixed PAM wordmark, call button and hamburger menu
visible hero title, menu action and playback control
touch-driven gallery carousel with centered snapping
Speisekarte tabs in 2 × 3 layout
Kontakt readable in one column
```

## Design guardrails

Do not introduce:

```txt
Italian-flag palette
clipart pizza graphics
neon delivery-app styling
generic SaaS gradients
unrequested redesigns
duplicate responsive blocks
duplicate carousel implementations
dead selectors
unused media references
```

All design edits must stay consistent with `README.md` and `PRODUCT.md`.

## Dedicated menu page

The centered `/speisekarte/` heading and PDF download lead straight to native category links. These links wrap into three columns on phones. All categories, prices and allergen details remain visible as HTML without JavaScript. An underline and `aria-current="page"` identify the active navigation link. Category anchors leave room for the fixed header.
