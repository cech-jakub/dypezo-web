# DYPEZO Steel — web

Statický web postavený v [Astro](https://astro.build). Rychlý, bezpečný, bez nutné údržby.

## Spuštění lokálně

```bash
npm install
npm run dev
```

Web poběží na `http://localhost:4321`.

## Sestavení pro nasazení

```bash
npm run build      # výstup do složky dist/
npm run preview    # náhled sestavené verze
```

## Kde co upravit

- **Kontakty, tým, technické parametry** → `src/data/site.js` (jedno místo, propíše se do celého webu)
- **Texty stránek** → `src/pages/*.astro`
- **Vzhled / barvy** → `src/styles/global.css` (barevné tokeny nahoře, light + dark režim)
- **Hlavička / patička** → `src/components/`
- **Obrázky** → `src/assets/` (logo, hero, doprava)

## Nasazení (Netlify)

1. Repozitář nahrát na GitHub.
2. V Netlify: *Add new site → Import from GitHub*.
3. Build command a publish dir se načtou z `netlify.toml` automaticky.
4. Napojit doménu `dypezosteel.cz` (DNS). **Pozor:** zachovat MX záznamy kvůli e-mailům na Seznam Email Profi.

### Poptávkový formulář

Formulář na `/poptavka/` je připravený pro **Netlify Forms** (atribut `data-netlify`).
Odeslané poptávky se objeví v Netlify → *Forms*. Notifikace na e-mail se nastaví tamtéž.

## Stránky

Úvod · Tvarové výpalky · Prodej plechu · Služby (ohraňování, svařování, povrchové úpravy) ·
Strojový park · Reference · O firmě · Doprava · Poptávka & kontakt
