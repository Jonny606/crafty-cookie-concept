# Notes — The Crafty Cookie website concept

Entry for Taskmarket bounty TSK-G2K125FK (task id `0xd6e0e62683a9a701dd5c06a22d569c7df3119ba1e12a579ce351fe1e4780286a`).

- **Public link:** https://jonny606.github.io/crafty-cookie-concept/ (GitHub Pages, public repo `Jonny606/crafty-cookie-concept`)
- **Mirror of the same files:** https://crafty-cookie-concept-preview-k26spk-preview.freebuff.site (added because a GitHub Actions incident on December 30, 2026 delayed the first GitHub Pages build; both links serve the same files)
- **Source ZIP:** `crafty-cookie-concept.zip` in the project folder (same content as the repo)
- **Built:** December 30, 2026

This is an unofficial design concept. It is not affiliated with The Crafty Cookie. The bakery was not contacted. No checkout, payment, database or admin was built. Bakesy stays the place where orders and availability live.

---

## 1. The one original idea, in one sentence

**The Piping Ticket** lets a visitor type the name or message they want piped, see it written in a piping hand, and copy a ready-made note to paste into the Bakesy order form, because the bakery's own photos show that Mimi hand-pipes names and messages onto so many of her cakes, cookie cakes, cookies and crackers (the Father's Day bear, "16", the gold "50", "Happy Birthday Shelby", "Happy Birthday Dalton", "Ryan & Tracey Engaged", "Ruby, two").

Why it only makes sense for this bakery: a generic storefront sells fixed products. The Crafty Cookie's real product photos are almost all personalised by hand-piped words, so the words are the first thing a customer has to decide. The tool helps with that one step, then sends the visitor to the same Bakesy page as every other button. It writes a note only; it sends, stores and tracks nothing (the script makes no network calls and uses no cookies or storage).

---

## 2. Sources used

### Storefront and pages (all opened on December 30, 2026)

| What | URL | Checked how |
|---|---|---|
| Storefront (also the "Availability" button target) | https://bakesy.shop/b/the-crafty-cookie | Opened in a live browser; read live listings, About, Capabilities & Pricing, Policies, links |
| Order request form (all "Order request" buttons) | https://bakesy.shop/order-request/new/81d20fed-ff60-4a15-919b-476c94c9cbfc | Taken from the storefront's own "Order request" button; opens with HTTP 200 |
| Gallery | https://bakesy.shop/b/the-crafty-cookie/gallery | Linked from the storefront navigation |
| FAQs | https://bakesy.shop/b/the-crafty-cookie/faqs | Linked from the storefront navigation |
| Reviews | https://bakesy.shop/b/the-crafty-cookie/reviews | Linked from the storefront navigation |

### Category links (all from the live storefront navigation)

- https://bakesy.shop/b/the-crafty-cookie/category/cakes
- https://bakesy.shop/b/the-crafty-cookie/category/cupcakes
- https://bakesy.shop/b/the-crafty-cookie/category/cookies
- https://bakesy.shop/b/the-crafty-cookie/category/cake-pops
- https://bakesy.shop/b/the-crafty-cookie/category/party-items
- https://bakesy.shop/b/the-crafty-cookie/category/offerings
- https://bakesy.shop/b/the-crafty-cookie/category/gluten-free
- https://bakesy.shop/b/the-crafty-cookie/category/fall-collection
- https://bakesy.shop/b/the-crafty-cookie/category/holliday-rolls (spelling as on the storefront)

### Direct product links (for the photographed products)

Each link was checked by opening the storefront in a live browser, clicking that product's card, and reading the address bar. Names and prices on the site are copied from those live listings.

| Product on site | Price shown | Bakesy URL |
|---|---|---|
| 12 In Cookie Cakes | $40 | https://bakesy.shop/b/the-crafty-cookie/products/12-in-cookie-cakes-1 |
| Two Tier Stacked Book Cake | $135 | https://bakesy.shop/b/the-crafty-cookie/products/two-tier-stacked-book-cake |
| 3 Tier 6, 8, 10 Inch | from $285 | https://bakesy.shop/b/the-crafty-cookie/products/3-tier-6-8-10-inch |
| 8 In 3 Layer Vintage Heart Cakes | from $95 | https://bakesy.shop/b/the-crafty-cookie/products/8-in-3-layer-vintage-heart-cakes |
| Bento Boxes | from $55 | https://bakesy.shop/b/the-crafty-cookie/products/bento-boxes |
| Number / Letter Cookie Cake | from $70 | https://bakesy.shop/b/the-crafty-cookie/products/number-letter-cookie-cake |
| Pull Apart Cake (24 Cupcakes) | $65 | https://bakesy.shop/b/the-crafty-cookie/products/pull-apart-cake-24-cupcakes |
| 10 In Working Fillable Barrel Cake | $200 | https://bakesy.shop/b/the-crafty-cookie/products/10-in-working-fillable-barrel-cake |
| Biscoff Cookie Butter Cupcakes | $45 | https://bakesy.shop/b/the-crafty-cookie/products/biscoff-cookie-butter-cupcakes |
| Cake Pops By Dozen | from $38 | https://bakesy.shop/b/the-crafty-cookie/products/cake-pops-by-dozen |
| Cinnamon Rolls By Dozen | $40 | https://bakesy.shop/b/the-crafty-cookie/products/cinnamon-rolls-by-dozen |
| Printed Crackers (box of about 48) | $20 | https://bakesy.shop/b/the-crafty-cookie/products/printed-crackers-sold-per-box-of-approx-48 |
| Made To Order Sugar Cookies (piped) | $55 | https://bakesy.shop/b/the-crafty-cookie/products/made-to-order-sugar-cookies-piped |

Note: Bakesy is a single-page app, so its server answers HTTP 200 for any path. A 200 alone does not prove a product exists. The product URLs above were confirmed by clicking each card in a live browser session, not by status code alone.

### Real images (all from The Crafty Cookie's Bakesy storefront)

Bakesy's image host returns 403 to plain downloads. The files were retrieved through a public image pass-through of the same URLs (`wsrv.nl`), which returned the original files unchanged. All product photos are 400 × 400 JPEG; the header photo is 1860 × 686 JPEG. The site never scales the square photos above 400 CSS pixels, so they are shown at native size on standard screens.

| File in `assets/img/` | What it is | Original URL |
|---|---|---|
| `logo.jpg` | The bakery logo (pink lettering on a mug and rolling pin with roses) | https://static-production.bakesy.app/bi7ynuwbpw3x0j2fsz9i65q765md |
| `header.jpg` | Storefront header photo: teapot and teacup treats on sticks | https://static-production.bakesy.app/atrym6v1c2594knimki25prp7xa7 |
| `cookie-cake-12in.jpg` | 12 In Cookie Cakes | https://static-production.bakesy.app/d4d2hog2kc9c760k28qb0p56n6kj |
| `book-cake.jpg` | Two Tier Stacked Book Cake | https://static-production.bakesy.app/o844onke6he5ambqqwsaz38srfwr |
| `tier-cake-3.jpg` | 3 Tier 6, 8, 10 Inch | https://static-production.bakesy.app/iarla2rk1odcl51lf2ki7w8gh43c |
| `vintage-heart.jpg` | 8 In 3 Layer Vintage Heart Cakes | https://static-production.bakesy.app/ld1kcenrnsk8io81lfcu3vhs4uby |
| `bento-boxes.jpg` | Bento Boxes | https://static-production.bakesy.app/kvc1gf7tgfdgm2anhxq44xe65tje |
| `number-letter-cookie-cake.jpg` | Number / Letter Cookie Cake | https://static-production.bakesy.app/s3tqgdxfzi03xzc3yrq3u752gamy |
| `pull-apart-cake.jpg` | Pull Apart Cake (24 Cupcakes) | https://static-production.bakesy.app/l7pbqatve9qblxrh0ag3oskrao9b |
| `barrel-cake-fillable.jpg` | 10 In Working Fillable Barrel Cake | https://static-production.bakesy.app/pgi4gbn0fvjt778d739f7x9krngc |
| `biscoff-cupcakes.jpg` | Biscoff Cookie Butter Cupcakes | https://static-production.bakesy.app/y38ehiev33tu18956yc9q2n8k1yw |
| `cake-pops.jpg` | Cake Pops By Dozen | https://static-production.bakesy.app/onaxhixci4z75rvu7ze8mcedud8f |
| `cinnamon-rolls.jpg` | Cinnamon Rolls By Dozen | https://static-production.bakesy.app/g83njx5abrjg356yuz1uik4rntbb |
| `printed-crackers.jpg` | Printed Crackers | https://static-production.bakesy.app/32t21bq5jk2y4ot17n7oympyx9tn |
| `piped-sugar-cookies.jpg` | Made To Order Sugar Cookies (piped) | https://static-production.bakesy.app/rp2jixl74uph34p8fexztmxvzemo |

That is the real logo, the storefront header photo and 13 real product photos (14 images from the storefront plus the logo).

### Fonts

Archivo Black, DM Sans and Caveat, downloaded from Google Fonts and self-hosted in `assets/fonts/` under the SIL Open Font License. Self-hosting means the page makes no third-party requests at all.

### Other

- Bounty brief `brief.md` (facts, storefront links, image URL list).
- The bakery's About text, Capabilities & Pricing and Policies were read live from the storefront.

---

## 3. Design decisions and why they fit this bakery

**Real food first, and in the first screen.** The hero shows the logo and four real photos (12 In Cookie Cake, Two Tier Stacked Book Cake, piped sugar cookies, vintage heart cake) next to the headline, never under text. On a phone the order is: small demo note, logo, headline, then the 2 × 2 photo grid, then the buttons. No text sits on top of a photo anywhere on the page.

**No cream, no serif, no rounded cards, no drawn cookie.** The palette is taken straight from the real logo: deep cocoa ink, blush pink, hot pink and butter yellow. Type is a heavy grotesque (Archivo Black) with a clean body face (DM Sans); a handwriting face (Caveat) is used only for piped words, which ties the type to the bakery's piping. Photos are sharp-cornered with ink borders and butter-yellow price tags, laid out like cakes on staggered shelves. Nothing is a row of rounded cards; the menu is an index-style list with rules, and the policies are a typographic grid on dark cocoa.

**The logo is the brand anchor.** It appears in the masthead, as a sticker-style block in "Meet Mimi" and in the footer, always on white so the white background of the JPEG reads as a printed label.

**A clear route to Bakesy, on every screen.** Masthead button, hero buttons, every product photo, every category, the Piping Ticket and the footer all go to the matching Bakesy page. On phones a fixed bottom bar keeps "Order request" and "Availability" one thumb away. The visitor never has to guess where the checkout is, because there is none here.

**Honest about the sugar cookie banner.** The storefront banner says decorated sugar cookies are no longer taken, only printed ones, while a piped sugar cookie listing is still live. The site shows both facts, quotes the banner in two places, and tells visitors to check the storefront first, instead of hiding the conflict.

**Privacy and demo rules.** Visible note "Unofficial design concept. Not affiliated with The Crafty Cookie." at the top of every view and in the footer. `noindex, nofollow` meta tag and a disallow-all `robots.txt`. No analytics, no cookies, no storage, no forms that submit, no third-party requests.

**Access and performance.** Plain HTML, CSS and one small JS file; no framework, no build. Every photo has a written description for screen readers. Visible focus rings, working skip link, keyboard-friendly controls, reduced-motion support. Total page weight is small (all photos together are under 600 KB).

---

## 4. Assets that need permission

Nothing here was licensed or approved by The Crafty Cookie. Before this concept could ever go live as a real site:

- **The logo and all 14 storefront images** are the bakery's own work and property. They are used here only to show the concept. They need the bakery's permission, or the bakery can supply its own originals (the product photos are only 400 × 400 px, and the logo is a JPEG with a white background; a transparent PNG and larger originals would be better).
- **Products shown in the photos** may show real customers' names or occasions ("Shelby", "Dalton", "Ryan & Tracey", "Tyler", a graduation photo in the Bento Boxes photo). The bakery should confirm these customers are happy for the photos to be used on a public site.
- **Social accounts** (Instagram, Facebook, TikTok) are linked because the storefront links them. They are the bakery's accounts.
- **Fonts** are open source (SIL OFL) and can be used freely.

---

## 5. What could not be verified, and what was left out

- **Links checked:** The Bakesy storefront, order request, gallery, FAQs, reviews, the nine category links and the 13 direct product links were all opened on December 30, 2026 and resolved. Category links were taken from the live navigation; product links were confirmed by clicking each card. Bakesy pages return HTTP 200 for any path (single-page app), so product existence rests on the click-through check, not on the status code.
- **Social links:** Taken from the storefront footer. TikTok (`@the_crafty_cookie`) loaded publicly. Instagram resolved but showed a login wall, so the account could not be viewed. Facebook showed a login wall. The Instagram handle is spelled `thecraftycokie72` (one "o" in "cookie"), exactly as the storefront links it; that looks like a typo but it was not changed. The site labels these as "the accounts linked on the storefront".
- **Review count:** The brief says 242 reviews. The live storefront showed **245** when checked on December 30, 2026, so the site says 245. The count can change on any day.
- **Review text and star rating:** Not copied. No testimonials were invented or quoted.
- **Mimi's About text:** Quoted on the site as "Mother, wife, Mimi, sugar artist. I love to travel and explore, and enjoy outdoors." The storefront writes it without commas and with emoji; only punctuation was tidied and the emoji were removed. No words were added.
- **"Cocoa Bombs":** Listed as a category in the brief, but it was not in the live storefront navigation when checked, so it was left out. No unverified category link was made up.
- **Sugar cookies:** The storefront banner (no decorated sugar cookies, printed only) and the live "Made To Order Sugar Cookies (piped) — $55" listing disagree. Both are shown, with a note to check the storefront. The brief's "sugar cookies $50/dozen for 3 designs" pricing text is in the storefront's Capabilities & Pricing section; it was not repeated on the site because the banner says decorated orders are paused.
- **Prices and policies:** Every price and rule on the site is copied from the live storefront on December 30, 2026 and can change. The site says so and links back to the storefront and FAQs.
- **Phone number:** The storefront's "Contact" link is an SMS link to a phone number. It was deliberately not published on this concept site; visitors are sent to Bakesy instead.
- **Address:** Only "Mount Nebo, West Virginia" is published by the bakery on the storefront, so no street address appears.
- **Photo contents:** Descriptions in alt text were written by looking at the downloaded photos. The product name attached to each photo is the storefront card that displayed it. The header photo is described by what it shows (teapot and teacup treats on sticks) and is labelled as the storefront header photo; it is not tied to a product, because no listing names it.
- **The Piping Ticket:** It writes a note only. Whether a Bakesy order form accepts every wording, or whether rush and deposit rules apply, is decided by the bakery on Bakesy. The note includes the product's Bakesy link so the bakery can see exactly which listing is meant.
- **Tests run:** The page was opened in a real browser at desktop (1440 px) and phone (390 px) widths, and the Piping Ticket was used end to end (pick a product, type words, check the generated note and product link, copy the note). All visual checks were made on the mirror link above, which serves exactly the files in this ZIP, because GitHub Actions was having a run-start delay (GitHub status incident, December 30, 2026) while the entry was being built. The local build sandbox has no browser, so the page could not be drawn there. All 30 external links were checked with request status codes; every local file reference was checked against the files in this ZIP.

---

## 6. What is in the ZIP

`crafty-cookie-concept.zip` contains the site source exactly as deployed: `index.html`, `robots.txt`, `README.md`, `notes.md`, `assets/css/style.css`, `assets/js/main.js`, `assets/fonts/` (3 font files) and `assets/img/` (15 images: logo, header photo, 13 product photos).

---

## 7. Rights

I accept section 9
