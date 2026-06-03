# BUILD BRIEF — Norsk Baderom redesign prototype

You are building a **multi-page HTML/CSS prototype** for a bathroom-renovation studio (Norsk Baderom, Stavanger). This is a **pitch asset** used live in a sales presentation — it must look premium and finished within the first screen, and be navigable page to page. It is not a production CMS; it is a convincing, polished prototype.

## Non-negotiable inputs
- **Use `design-tokens.css` as the only source of color, type, spacing, radius, shadow, and motion values.** Do not invent new ones. Link it first.
- **All copy comes from `content.no.json`.** The site is in **Norwegian (Bokmål)**. Do not translate to English. Do not write lorem ipsum — the whole point of this redesign is that the current site still has placeholder text live.
- **Images per `image-manifest.json`.** Use Pexels stock matching the search terms; leave clearly-marked placeholder slots where real client photos are intended.
- **Fonts:** Newsreader (headings, via its display optical sizing at large sizes) + Figtree (body). Load from Google Fonts as specified in the tokens file.

## The aesthetic — one sentence
**A Hudson-style conversion skeleton (trust → services → process → proof → capture) wearing a BATHANA-style editorial skin (warm bone canvas, oversized Newsreader serif headlines, espresso grounding tones, a single terracotta accent, big photography, generous whitespace).** Refined, not loud. Elegance comes from restraint and precision.

## BANNED — do not produce these (they are why AI sites look generic)
- Centered hero with a single centered headline + button, then three identical equal-width cards below.
- Generic icon trios / stock line-icon sets for services. Use photography crops or restrained custom linework instead.
- Gradient backgrounds, especially purple/blue. The palette is warm earth tones only.
- Full-width auto-playing carousels.
- Bootstrap-default spacing and proportions; everything evenly distributed and timid.
- Teal/corporate-blue anywhere. Grounding tone is espresso `--c-espresso`, not teal.
- More than ~2 weights of visual emphasis competing on one screen.

## REQUIRED layout character
- **Asymmetric editorial grids.** Hero is NOT centered — offset the headline, let a tall image bleed to one edge.
- **Oversized serif headlines** (`--fs-display`) with tight leading and generous space around them.
- **Alternating split blocks** (text left / image right, then reversed) for content sections — not stacked equal cards.
- **Generous vertical rhythm** (`--section-y`). Let sections breathe.
- **One terracotta accent**, reserved for primary CTAs and the occasional key word — never spread across the page.
- **Espresso bands** for the trust strip and footer to ground the warm canvas and create rhythm.
- Subtle warm-tinted shadows only (`--shadow-md`/`--shadow-lg`); avoid heavy drop shadows.

## Motion (restraint)
- One orchestrated page-load reveal per page: staggered fade-and-rise on hero elements using `animation-delay` steps of `--reveal-stagger`. CSS-only.
- Quiet scroll-reveal on section entry (fade + small translate). Hover states on cards/links that feel intentional, not bouncy.
- Honor `prefers-reduced-motion` (tokens already zero out durations).

## Pages & section order (build all)
1. **Forside (/)** — the showpiece. Order: header/nav · asymmetric hero (with stat strip) · espresso trust strip · intro split · services overview (6, as an asymmetric grid NOT 3×2 identical) · why-us (4 points) · process timeline (5 numbered steps) · projects teaser (3 images → link) · testimonial · FAQ accordion · befaring CTA band · footer.
2. **Tjenester index (/tjenester)** — hero · intro · the 6 services as editorial rows/cards linking to each page · CTA band.
3. **6 service pages** from ONE shared template, populated from `service_pages` in the JSON: hero · intro · "hva er inkludert" list · benefits · timeline note · local-SEO paragraph · CTA band. **Totalrenovering** and **Oppussing** are flagged `_flagship` — give them the fullest treatment; the other four use the same template with their own content.
4. **Prosjekter (/prosjekter)** — hero · intro · filter chips · masonry/editorial gallery grid · CTA band. Highest-value imagery slot.
5. **Kontakt (/kontakt)** — hero · two-column: befaring form (fields from JSON) + contact details · map placeholder optional · footer.
6. **Karriere (/karriere)** — hero · intro · values (3) · ledige stillinger list · open-application CTA · footer.

## Conversion spine (do not skip)
- Header has a persistent **"Bestill gratis befaring"** button in the terracotta accent.
- **Every page ends in the shared CTA band** (`global.cta_band`) before the footer.
- Service pages each surface their `local_seo_slot` paragraph — this is deliberate groundwork for the SEO half of the pitch.

## Technical
- Static multi-page HTML. Shared header/footer markup repeated consistently across pages (or templated if your setup supports includes).
- Mobile-first responsive; the asymmetric grids collapse to clean single-column stacks. Test 360px, 768px, 1280px.
- Semantic HTML, alt text on images (Norwegian), labelled form fields, visible focus states (tokens provide `:focus-visible`).
- Norwegian characters æ/ø/å must render — set `<meta charset="utf-8">` and `lang="nb"`.
- Keep it dependency-light: plain HTML/CSS, vanilla JS only for the FAQ accordion, gallery filter, and mobile nav.

## Definition of done
Open the Forside on a projector. Within one screen it should read as a premium, finished, distinctly-branded renovation studio — visibly a tier above the current lorem-ipsum site — with an obvious path to "Bestill gratis befaring." Navigate to a flagship service page and Prosjekter; both should feel like the same considered system.
