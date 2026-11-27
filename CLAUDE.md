# DYPEZO Steel — web (Astro)

Přestavba firemního webu **DYPEZO Steel s.r.o.** z WordPressu na rychlý statický web.
Původní web: https://www.dypezosteel.cz (WordPress/Elementor, hosting Websupport).

Staví to **Jakub Čech** (IČO 08336393) pro klienta DYPEZO jako náhradu za předražený
WP web (~35k). Nabídka klientovi: **15 000 Kč** (PDF `Nabidka-DYPEZO-Steel.pdf` na ploše).

## Klient / firma
- **DYPEZO Steel s.r.o.**, IČO 03111172, DIČ CZ03111172
- Provozovna: Střítež nad Ludinou 281, 753 63 Střítež · Sídlo: Lidická 700/19, 602 00 Brno
- Obor: výroba tvarových výpalků z **ocelových i nerezových** plechů
- Kontakty a tým jsou v `src/data/site.js` (nepřepisovat bez důvodu)

## Tech stack
- **Astro 5** (statický výstup, `npm run build` → `dist/`)
- Vanilla CSS, design tokeny v `src/styles/global.css` (žádný Tailwind)
- Fonty self-hosted přes `@fontsource`: **Anton** (obří display), **Archivo Variable**
  (nadpisy/text), **JetBrains Mono Variable** (popisky). Import v `Base.astro`. Žádné CDN.
- Nasazení: **Netlify** (`netlify.toml` hotový), formulář přes **Netlify Forms**
- Dev: `npm run dev` → http://localhost:4321

## Struktura
- `src/data/site.js` — **centrální data** (firma, nav, services, technologies, team, jakosti plechů). Měnit tady, propíše se všude.
- `src/layouts/Base.astro` — layout, import fontů, scroll-reveal + počítadla, video-reduced-motion skript
- `src/components/` — `Header.astro` (tmavá lišta, přepínač pryč — dark-only), `Footer.astro`, `PageHero.astro`
- `src/pages/` — index, tvarove-vypalky, prodej-plechu, sluzby, strojovy-park, reference, o-firme, doprava, poptavka, dekujeme, 404
- `public/media/pexels-sparks.mp4` — hero video

## Vizuální identita „FORGED"
- **Dark-only** (vědomě, žádný light režim). Černá + **firemní zlatá `#F4A91C`** (z loga; token `--orange`).
- Text na zlatém pozadí je **tmavý** (`--on-accent`) kvůli kontrastu.
- Obří Anton nadpisy (uppercase), scroll-reveal animace, foto/video přes celé sekce.
- Hero: podkladové **video** (autoplay/muted/loop) + poster foto. Video se načítá **jen na desktopu**
  (≥768px, ne reduced-motion, ne save-data) — viz skript v `index.astro`. Mobil = statický poster.

## ⚠️ KRITICKÉ — vlastní vs. kooperace (kvůli prověrkám)
Firma **nesmí tvrdit, že vlastní** technologie, které má jen v kooperaci. V `site.js` má každá
technologie `owned: true/false`. Popisovat služby jako „firma je dělá" je OK i u kooperace —
ale **nikdy „náš stroj / vlastníme"** u kooperačních.

**Vlastní kapacity** (klient potvrdil e-mailem):
- Autogenní pálení 3 000 × 12 000 mm — CNC pálicí stroj OMNICUT 4000, MS 300
- Plazmové řezání 2 000 × 6 000 mm — OMNICUT 4000, MS 300 · zdroj HPR 260 XD
- Laserové řezání 2 000 × 6 000 mm (nově vlastní — klient potvrdil 11/2026, stroj zatím bez modelu)
- Svařování ocelových konstrukcí a dílů
- Vrtání
- Ohýbání na ohraňovacím lisu do 6 m (nově vlastní — klient potvrdil 11/2026)

**V kooperaci** (partneři jen obecně, ne jmenovitě):
- Vodní paprsek 2 000 × 4 000 mm
- Třískové obrábění · Povrchové úpravy
  (žárové/galvanické zinkování, tryskání, kalení, práškové i klasické lakování)

**Preference klienta k prezentaci:** nechce křiklavé nálepky „VLASTNÍ / V KOOPERACI / ve vlastní
režii / přes partnery" po celém webu. Rozdíl držet **decentně** (dvousloupcové sekce, nadpisy),
ne jako opakované tagy. Obsah popisovat sebevědomě a konkrétně (typy strojů, detaily úprav).

## ⚠️ Astro scoping bug (opakuje se!)
Scoped `<style>` pravidla používající **`-webkit-text-stroke`** nebo **`backdrop-filter`** Astro
tichem zahodí (pravidlo se vůbec nedostane do CSS). Postihlo `.foot-word`, `.ph-index`, `.dop-*`.
**Řešení:** takové styly dávat do **`global.css`** (unscoped), tam fungují. Když se něco „rozbije"
(prvek bez stylu), zkontroluj, jestli není ve scoped stylu s těmito vlastnostmi.

## Ověřování v prohlížeči
- MCP **claude-in-chrome** umí localhost + screenshoty. In-app preview pane localhost blokuje.
- Reveal animace: v automatizaci spustit `document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'))`.
- Scroll-behavior smooth překáží scrollTo — nastavit `documentElement.style.scrollBehavior='auto'` před scrollem.
- Video/média se v automatizovaném prohlížeči nepřehrávají (normální, u klienta poběží).

## Provoz / nasazení — LIVE (od 07/2026)
- **Živě:** https://dypezosteel.cz (HTTPS Let's Encrypt). Repo **GitHub `cech-jakub/dypezo-web`** → **Netlify**
  (site `transcendent-stroopwafel-34e948`). Každý `git push` na `main` = **auto-deploy**.
- **DNS/e-mail:** doména + DNS zóna + e-mail (**Seznam Email Profi**) zůstávají u **Active24**, zrušen jen webhosting.
  Web míří na Netlify přes **A `@`/`www` → 75.2.60.5** (AAAA smazané). **MX (`mx1/mx2.emailprofi.seznam.cz`) NIKDY
  neměnit** — jinak spadne pošta.
- **Formulář:** Netlify Forms (`poptavka`) → po submitu `/dekujeme/`. Vyžaduje zapnutou Form detection + e-mail notifikace v Netlify.
- Git identita commitů klienta: **BEAST MEAT / info@beastmeat.cz** (globální git). Originály fotek: složka `zasilka-*/` (gitignore), zdroj pro webp v `src/assets`.

## Reálná data (dodáno klientem) — hotovo
- **Galerie referencí** = 11 reálných fotek výroby (`src/assets/gallery/`), placeholdery pryč; náhled i na homepage.
  Záměrně **2 dlaždice „Silné plechy"** (klient potvrdil, neopravovat).
- **Kontakt** = samostatná stránka `/kontakt` (tým z `site.js`, bez účetní).
- Fotosloty u strojů (`strojovy-park`) pořád placeholdery; hero jsou stock (Pexels) + reálné (mgm/OMNICUT).

## ⚠️ Neuzavřené obsahové otázky (kvůli prověrkám)
- **Statistiky homepage:** `síla lisu 400 T` = kooperační lis jako vlastní údaj (klient chce nechat).
  `délka pálicího stolu 18 M` **nesedí** s detailem stroje „stůl 3 × 12 m" — čeká na rozhodnutí (buď opravit `size`/desc
  autogenu na 18 m, nebo vrátit stat na 12).
- **Prodej plechu** — prodávají i nadále? Nerez taky? (na webu zůstal)
- **Doprava** — vlastní, nebo kooperace? (web tvrdí „vlastní dopravní služby / zdarma")
- Ověřit detaily OMNICUT 4000 (MS 300) podle klienta.
