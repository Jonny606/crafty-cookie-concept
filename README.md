# The Crafty Cookie — unofficial website concept

A standalone design concept for **The Crafty Cookie**, a home bakery in Mount Nebo, West Virginia, that sells through [Bakesy](https://bakesy.shop/b/the-crafty-cookie).

This is not the bakery's real website. It is an unofficial concept built for a design bounty. Every order button, availability button and product link goes to the bakery's existing Bakesy pages. There is no checkout, no payment, no database and no admin.

**Live demo:** https://jonny606.github.io/crafty-cookie-concept/

**Mirror of the same files:** https://crafty-cookie-concept-preview-k26spk-preview.freebuff.site

## What is in this folder

```
index.html              the single page
robots.txt              asks search engines not to index the demo
.nojekyll               tells GitHub Pages to serve the files as they are
assets/css/style.css    all styles (self-hosted fonts, no external requests)
assets/js/main.js       The Piping Ticket (runs only in the visitor's browser)
assets/fonts/           Archivo Black, DM Sans, Caveat (SIL Open Font License)
assets/img/             the real logo and real product photos from Bakesy
notes.md                sources, design decisions, permissions, unverified items
```

## Run it locally

No build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## Deploy to GitHub Pages

Push the contents of this folder to the root of a public repository on the `main` branch, then set **Settings → Pages → Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`.

## Demo rules this concept follows

- Small visible note on every screen: "Unofficial design concept. Not affiliated with The Crafty Cookie."
- `<meta name="robots" content="noindex, nofollow">` and a `robots.txt` that disallows all crawlers.
- No analytics, no cookies, no local storage, no forms that submit, no third-party requests. Fonts are self-hosted.
- All photos and the logo come from the bakery's Bakesy storefront. No AI, stock or drawn food.

## The one original idea

**The Piping Ticket**: because Mimi hand-pipes the name or message onto so many of her cakes and cookies, a visitor can type the words they want piped, see them in a piping hand, and copy a ready-made note to paste into the Bakesy order form. It runs entirely in the browser and sends nothing.

See `notes.md` for sources, asset permissions and the list of things that could not be verified.
