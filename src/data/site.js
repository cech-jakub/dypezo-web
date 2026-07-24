// Centrální data webu — tady měňte kontakty, tým a technické parametry.
// Vše se propíše do celého webu, nemusíte hledat v jednotlivých stránkách.

export const company = {
  name: 'DYPEZO Steel s.r.o.',
  slogan: 'Výroba tvarových výpalků',
  ico: '03111172',
  dic: 'CZ03111172',
  rejstrik: 'Obchodní rejstřík u KS v Brně, oddíl C, vložka 83697',
  provozovna: 'Střítež nad Ludinou 281, 753 63 Střítež',
  provozovnaMapa: 'DYPEZO Steel, Střítež nad Ludinou 281',
  sidlo: 'Lidická 700/19, 602 00 Brno',
  phone: '+420 720 209 465',
  phoneHref: '+420720209465',
  email: 'info@dypezosteel.cz',
};

export const nav = [
  { href: '/', label: 'Úvod' },
  { href: '/tvarove-vypalky/', label: 'Tvarové výpalky' },
  { href: '/prodej-plechu/', label: 'Prodej plechu' },
  { href: '/sluzby/', label: 'Služby' },
  { href: '/strojovy-park/', label: 'Strojový park' },
  { href: '/reference/', label: 'Reference' },
  { href: '/o-firme/', label: 'O firmě' },
  { href: '/doprava/', label: 'Doprava' },
  { href: '/kontakt/', label: 'Kontakt' },
];

// Přehled hlavních služeb (úvod, rozcestník)
// owned = vlastní kapacity, coop = zajišťujeme v kooperaci s prověřenými partnery
export const services = [
  { title: 'Tvarové výpalky', href: '/tvarove-vypalky/', desc: 'Plazmové a autogenní pálení oceli i nerezu — ve vlastní režii.', owned: true },
  { title: 'Svařování', href: '/sluzby/#svarovani', desc: 'Svařování ocelových konstrukcí a dílů dle požadavků zákazníka.', owned: true },
  { title: 'Vrtání', href: '/sluzby/#vrtani', desc: 'Vrtání jako navazující operace přímo ve vlastní režii.', owned: true },
  { title: 'Prodej plechu', href: '/prodej-plechu/', desc: 'Plechy z tuzemských i evropských hutí — ocel i nerez.', owned: true },
  { title: 'Navazující operace v kooperaci', href: '/sluzby/#kooperace', desc: 'Laser, vodní paprsek, ohýbání, obrábění i lakování přes prověřené partnery.', owned: false },
];

// Výrobní technologie — jasně rozlišené vlastní vs. kooperace (kvůli přesnosti a prověrkám)
export const technologies = [
  // ── VLASTNÍ VÝROBNÍ KAPACITY ──
  {
    name: 'Autogenní pálení',
    kind: 'Pálení',
    size: '3 000 × 12 000 mm',
    owned: true,
    machine: 'CNC pálicí stroj OMNICUT 4000',
    control: 'CNC pálení kyslík+propan MS 300',
    desc: 'Pálení velkých formátů a silných materiálů. Velkoformátový stůl 3 × 12 m pro rozměrné díly.',
  },
  {
    name: 'Plazmové řezání',
    kind: 'Pálení',
    size: '2 000 × 6 000 mm',
    owned: true,
    machine: 'CNC pálicí stroj OMNICUT 4000',
    control: 'MS 300 · plazmový zdroj HPR 260 XD',
    desc: 'Rychlé a přesné tvarové výpalky z oceli i nerezu, bez ohledu na tvar a rozměr.',
  },
  {
    name: 'Svařování',
    kind: 'Zpracování',
    size: 'ocelové konstrukce a díly',
    owned: true,
    desc: 'Svařování ocelových konstrukcí a dílů dle požadavků zákazníka, ve vlastní režii.',
  },
  {
    name: 'Vrtání',
    kind: 'Zpracování',
    size: 'dle požadavků',
    owned: true,
    desc: 'Vrtání jako navazující operace přímo u nás — bez závislosti na externím dodavateli.',
  },
  // ── ZAJIŠŤUJEME V KOOPERACI (prověření partneři) ──
  {
    name: 'Laserové řezání',
    kind: 'Pálení',
    size: '2 000 × 6 000 mm',
    owned: false,
    desc: 'Čisté a přesné řezy tenčích plechů.',
  },
  {
    name: 'Vodní paprsek',
    kind: 'Pálení',
    size: '2 000 × 4 000 mm',
    owned: false,
    desc: 'Řezání bez tepelného ovlivnění materiálu, i pod úhlem a ve 3D.',
  },
  {
    name: 'Ohýbání na ohraňovacím lisu',
    kind: 'Zpracování',
    size: 'do délky 6 m',
    owned: false,
    desc: 'Ohýbání dílů na ohraňovacím lisu do délky 6 m.',
  },
  {
    name: 'Třískové obrábění',
    kind: 'Zpracování',
    size: 'dle požadavků',
    owned: false,
    desc: 'Soustružení, frézování a další třískové operace.',
  },
  {
    name: 'Povrchové úpravy',
    kind: 'Povrch',
    size: 'dle požadavků',
    owned: false,
    desc: 'Žárové i galvanické zinkování, tryskání, kalení, práškové i klasické lakování — pro finální ochranu dílů.',
  },
];

// Certifikace — systém managementu kvality (doložitelné, PDF v public/dokumenty)
export const certification = {
  standard: 'ISO 9001:2015',
  standardFull: 'ČSN EN ISO 9001:2015',
  scope: 'Výroba kovových tvarových výpalků',
  number: '2607243428',
  body: 'TAYLLORCOX s.r.o.',
  bodyUrl: 'https://www.tayllorcox.cz',
  issued: '24. 7. 2026',
  validUntil: '23. 7. 2029',
  pdf: '/dokumenty/certifikat-iso-9001.pdf',
};

// Jakosti plechů
export const steelGrades = [
  {
    group: 'Konstrukční ocel',
    items: ['S235JR (+N, +AR)', 'S355J2 (+N, +AR)', 'S355NL / ML', 'S420NL / ML', 'S690QL', 'S960QL'],
  },
  {
    group: 'Ocel pro tlakové nádoby',
    items: ['P265GH', 'P355GH', '16Mo3', '13CrMo4', 'P355N, NH, NL1'],
  },
];

export const sheetDims = [
  { k: 'Tloušťka plechu', v: '1–300 mm' },
  { k: 'Šířka', v: '1000–3000 mm' },
  { k: 'Délka', v: '1000–12000 mm' },
];

// Tým — pořadí = pořadí na stránce Kontakt
export const team = [
  { name: 'Petr Vavřík', role: 'Jednatel', phone: '+420 720 209 465', tel: '+420720209465', email: 'info@dypezosteel.cz' },
  { name: 'Ing. Miroslav Rec', role: 'Obchodní ředitel', phone: '+420 774 651 833', tel: '+420774651833', email: 'miroslav.rec@dypezosteel.cz' },
  { name: 'Tomáš Samiec', role: 'Vedoucí výroby', phone: '+420 608 551 995', tel: '+420608551995', email: 'tomas.sam@dypezosteel.cz' },
  { name: 'Tomáš Ruber', role: 'Technolog', phone: '+420 734 494 341', tel: '+420734494341', email: 'vyroba@dypezosteel.cz' },
  { name: 'Martina Vavříková', role: 'Obchodní asistentka', phone: '+420 733 458 776', tel: '+420733458776', email: 'faktury@dypezosteel.cz' },
];
