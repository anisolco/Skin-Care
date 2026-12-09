# ISOL SKIN GUIDE — EN (global edition)

A free, single-page skin concern guide in English, built for readers outside Korea.
Pick what your skin is doing today and the app returns an ingredient, an
over-the-counter option, home care, a morning and evening routine, and conflict
warnings when two things should not be used together.

Live: **https://anisolco.github.io/Skin-Care/en/**

Everything is open — no account, no payment, no locked content.

---

## What's inside

| Section | Contents |
| --- | --- |
| **Concerns** | 26 concern questions in 14 groups (acne and marks, irritation, itching and heat, pores and firmness, scalp and body, eyes, plus seven ingredient pickers) |
| **Ingredients** | 7 OTC actives and a 54-ingredient reference: hydration 9 · barrier 9 · brightening 9 · firmness 8 · exfoliation 6 · soothing 9 · antioxidants 4 |
| **My Shelf** | Tick what you already own, add products by name, and the app warns when two of them should not be used on the same day |
| **My Log** | A calendar with an emoji per concern, what you applied, and a routine checklist (morning, evening, everyday home care) |

Result screens follow the same order:

1. recommended ingredient (what it is, how to use it, what it pairs with, cautions)
2. product reference
3. **Conflict Warning** — pairs to keep apart
4. **Home Care** — what to do at home for that concern
5. **Every Day** — five habits for everyone
6. AFFILIATE / FTC note

A red-flag block (fever, spreading redness, blisters, vision changes, discharge) sits
once at the bottom of the first screen: if any line applies, a doctor comes before
anything on this site.

---

## Amazon links and `AMAZON_TAG`

All product references point to Amazon.com searches, never to a Korean pharmacy
product. Every link is built by one helper at the top of `app.js`:

```js
const AMAZON_TAG = 'anisolskin-20';   // ← Associates Store ID in use

function amzUrl(urlOrQuery) { ... }
```

* The current tag is `anisolskin-20` (Amazon Associates Store ID).
* Empty tag → links still work, with no tag.
* Filled tag → the helper appends `tag=...` to any Amazon URL, and turns a plain
  phrase into `https://www.amazon.com/s?k=<phrase>`.
* Nothing else needs to change: `shopAnchor()`, `shopMini()` and `homeShopItem()`
  all resolve through `linkHref()` → `amzUrl()`.

The disclosure shown at the bottom of every screen with product links:

> As an Amazon Associate, I earn from qualifying purchases. Product links are for
> ingredient reference only, not medical advice.

---

## Files

```
index.html      page shell, OG/Twitter tags, JSON-LD (WebSite · Person · SoftwareApplication · FAQPage)
data.js         question flow (FLOW), 104 outcome cards (RESULTS), home care, conflicts, OTC actives,
                54-ingredient dictionary (PART 1–7), Amazon picks (SHOP_LINKS), My Shelf defaults
app.js          renderer and state (no framework). Amazon tag + amzUrl() at the very top
styles.css      five-colour theme (Shell · Stone · Sky · Honeydew · Viridian) and dark mode (#1D2927)
manifest.json   home-screen install metadata
robots.txt      open to search and AI crawlers, sitemap reference
sitemap.xml     one URL
og-image.jpg    1200×630 link preview
icons/          favicon and home-screen icons
silver-heart.jpg  pixel character used across the app
```

Data files only contain data; `app.js` reads ids from `data.js`. Keep the ids in
`RESULTS`, `HOME`, `SHOP_LINKS` and the ingredient parts in step — the validators in
`parts/validate.py` check every cross-reference.

## Local check

```bash
python3 -m http.server 8080      # then open http://localhost:8080/
```

`parts/validate.py` parses `data.js` (esprima) and verifies every reference:
result ids, HOME keys, flow `next`/`result` targets, `shopIds`, ingredient part ids,
`hydId/barId/briId/wrId/exId/soId/aoId`, `oint` ids and CARE links.

## Notes on wording

* The wording stays descriptive: the app is a *guide*, a *routine* and an
  *ingredient reference*, never a clinical verdict.
* The Korean edition's pharmacy-only ointments (애크논, 애크린겔, 파티마겔 and similar)
  are replaced with OTC actives sold in the US: salicylic acid 2%, benzoyl peroxide
  2.5–4%, adapalene 0.1%, niacinamide, azelaic acid and hydrocolloid patches.
* Records, My Shelf and routine checks live in `localStorage` only. Nothing is sent
  to a server, and the site sets no cookies of its own.

## Disclaimer

This is general skin care information, not medical advice or treatment.
Patch test new products, follow the label, and see a clinician for anything severe or
persistent.
