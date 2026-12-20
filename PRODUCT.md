# Product — Pizzeria am Medienhafen

## Register

brand

## Product type

Static restaurant website for **Pizzeria am Medienhafen** in Düsseldorf.

The site is a first-impression and conversion surface, not a complex web app. Its purpose is to make a visitor feel the atmosphere, understand the food, find the location, and act quickly.

## Primary users

New and returning visitors deciding where to eat in the Düsseldorf Medienhafen area.

They commonly arrive through:

```txt
Google search
map-style discovery
a friend's recommendation
direct domain visit
nearby mobile browsing
```

They are often on mobile and scan for:

```txt
atmosphere
menu and prices
location
opening hours
phone/order action
```

The decision window is short. The website must answer: “Does this feel good, and can I act now?” within seconds.

## Product purpose

Convert a curious visitor into a guest or caller.

Success means:

```txt
the restaurant feels warm and authentic
the user reaches the menu quickly
prices and food categories are clear
the user can call easily on mobile
the user can find the location without friction
```

## Current product structure

The website consists of a conversion-focused home page, a dedicated menu page and one editorial SEO/GEO subpage.

```txt
Shared header:
PAM wordmark, Speisekarte, Über uns, Galerie, Kontakt and a telephone order button

Home page:
Wood oven hero with title and Speisekarte button
Address, opening hours link, Google rating and playback control in the hero
Signature dish / Calzone
Speisekarte on mobile
Galerie
Kontakt & Öffnungszeiten
Footer
Impressum modal
Datenschutz modal
Desktop back-to-top button

/speisekarte/:
76 menu items, category links, allergen details and PDF download

/about/:
history since 1998
location and local context
photos of the pizza maker, wood-fired pizzas and terrace
visible FAQ
phone link for orders and reservations
```

## Current main interactions

```txt
fixed header keeps telephone orders available at every scroll position
mobile hamburger menu provides quick section access
hero address opens Apple Maps and opening hours link to Kontakt
static 4,4-star rating links to Google Maps without loading a review widget
mobile home menu supports accessible tabs, keyboard navigation and swiping
gallery advances every four seconds while visible, with pause, swiping and centered snapping on mobile and desktop
content reveals through CSS view timelines as it enters the viewport without blur
desktop back-to-top button returns focus to main content
Impressum and Datenschutz open as modals
modals move focus inside, trap keyboard focus and return focus to their opener
hero video selects desktop/mobile source by breakpoint
below-the-fold videos lazy-load near the viewport
videos pause outside the viewport and while the browser tab is hidden
play/pause controls preserve manual pauses across scrolling and tab changes
both muted videos autoplay when visible, even with reduced motion enabled
videos fall back to posters on error
```

The viewport reveal is decorative CSS behavior. It uses no JavaScript reveal observer and includes no reading-progress bar.

## Brand personality

Warm · Authentic · Neighbourhood · Established

The restaurant should feel like a real local place with history, not like a generic delivery template.

Voice:

```txt
confident but not loud
traditional but not old-fashioned
warm but not playful
Italian through craft, not cliché
```

## Product principles

1. **Atmosphere before information**  
   The first screen should communicate warmth, fire, wood, dough, and evening ambience before the user reads details.

2. **First visit, zero friction**  
   Menu, location, opening hours, and call action must be easy to reach.

3. **Mobile-first decision support**  
   Mobile users should quickly see the hero, reach the menu, use the 2 × 3 category tabs, view compact gallery impressions, and call.

4. **Real restaurant, real media**  
   Use actual photos and videos. Avoid fake stock imagery, generic icons, and visual patterns that feel like a delivery marketplace.

5. **Static and lightweight**  
   The published site should remain static HTML/CSS/JS. Build-time tooling may compile local production CSS, but no framework or Tailwind runtime CDN is shipped.

6. **Whole-project plausibility**  
   HTML, CSS, JS, documentation, and media references must stay consistent with each other.

7. **No dead code**  
   Replaced structures should be removed. Old selectors, inactive HTML, stale comments, and duplicate responsive rules should not remain in production files.

## Anti-references

Avoid:

```txt
Italian flag color schemes
green-white-red decoration
clipart pizza graphics
neon delivery-app CTAs
generic SaaS gradients
excessive animation
JavaScript used only for decorative scroll reveals
template-looking restaurant visuals
unused/dead code
unrequested file renaming
```

## Conversion model

Primary conversion actions:

```txt
call the restaurant
view Speisekarte
find the location
read opening hours
```

Secondary conversion actions:

```txt
view gallery
open legal information
```

## Mobile product behavior

Mobile is the priority context.

Current mobile behavior:

```txt
fixed header with left-aligned PAM wordmark, call button and dark hamburger dropdown
hero-loop-mob.mp4 used for mobile hero when available
visible oven mark, title and Speisekarte button
address, hours link and rating stacked beside the playback button
Calzone.mp4 uses its landscape aspect ratio on mobile so the complete dish remains visible
Calzone description follows directly below the media with compact spacing
Speisekarte tabs arranged 2 columns × 3 rows
gallery uses portrait cards with touch swiping, centered snapping and automatic focus scaling
Kontakt shows opening hours before the map in one column
```

## Desktop product behavior

Desktop supports a more atmospheric presentation:

```txt
full navigation row
hero-loop.mp4 as hero video background
dedicated /speisekarte/ route with readable dishes, prices, category anchors and PDF download
larger visual rhythm
wide gallery carousel with centered snapping and automatic focus scaling
native CSS carousel controls where supported
map and contact information side by side from 1024px
desktop-only back-to-top button
```

## Media product behavior

Hero media:

```txt
desktop: assets/videos/hero-loop.mp4
mobile:  assets/videos/hero-loop-mob.mp4
desktop fallback: assets/images/holzofen-pizzeria-duesseldorf-medienhafen.webp
mobile fallback:  assets/images/holzofen-pizzeria-duesseldorf-medienhafen-mobil.webp
```

Signature media:

```txt
video: assets/videos/Calzone.mp4
fallback: assets/images/pizza-calzone-medienhafen.webp
```

Mobile home menu atmosphere:

```txt
CSS-based warm gradient overlay without additional media
```

## Accessibility and privacy

The project should remain usable without tracking or analytics.

Accessibility priorities:

```txt
strong contrast over video/image backgrounds
clear focus states
touch-friendly mobile call action
readable menu prices
modals closable by buttons, backdrop, and Escape
keyboard-operable Speisekarte tabs
modal focus management and focus return
no scroll-trapping map
```

Privacy priorities:

```txt
static site
no analytics scripts
no tracking cookies
local fonts and a static map with OpenStreetMap attribution
external maps open only via links
legal information accessible in modals
```

## Technical product boundaries

The project should remain:

```txt
static
three-page structure (home page, /speisekarte/ and /about/)
HTML/CSS/JS production output
local build-time Tailwind compilation
GitHub Pages compatible
case-sensitive path safe
easy to update manually
```

Avoid turning it into:

```txt
a framework app
a CMS
a delivery platform clone
a tracking-heavy marketing page
additional subpages unless explicitly requested
```

## Maintenance expectations

Every future change should follow this order:

```txt
1. Use the newest project files as source of truth.
2. Identify exactly which files are required for the requested change.
3. Change only those files.
4. Preserve filenames.
5. Remove obsolete code if it is replaced.
6. Check consistency between HTML, CSS, JS, and Markdown docs.
7. Return only changed files.
```

## Dedicated Speisekarte

Desktop (768px+) uses `/speisekarte/`. The mobile home menu contains the same 76 items. The dedicated route works on all devices and exposes all categories without JavaScript. Its PDF download is `assets/downloads/Sk_Aktuell.pdf`. The home Restaurant entity points to the dedicated page’s Menu JSON-LD. All work is local until the owner has reviewed and authorized publication.
