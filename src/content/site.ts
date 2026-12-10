import type { ScheduleItem } from '../types/content';

/**
 * HLAVNÉ NASTAVENIA WEBU: tu meníš ročník, farby, obrázky, nadpisy, texty a harmonogram.
 * Po uložení sa zmena hneď ukáže v prehliadači (ak nie, reštartuj `npm.cmd run dev`).
 * Termíny sú z ročníka 2026 a pre ďalší ročník ešte NIE SÚ potvrdené.
 */
export const site = {
  brand: 'Družina roka',
  organizer: 'Slovenský skauting',
  edition: '2026',

  /**
   * Farby webu. `ember` je skautská žltá (rovnaká ako v logu Slovenského skautingu),
   * `emberInk` je jej tmavšia verzia na text na svetlom pozadí (kvôli čitateľnosti).
   */
  theme: {
    night: '#0d1b22',
    nightRaised: '#132831',
    paper: '#f4efe4',
    paperDeep: '#ebe3d2',
    ink: '#15222a',
    inkSoft: '#4a5a61',
    fog: '#a9bac0',
    ember: '#f2a900',
    emberInk: '#8a4b00',
  },

  /** Obrázky sú v priečinku public/. Cesta začína lomkou, slovo „public“ sa nepíše. */
  images: {
    hero: '/hero-2026.webp',
    heroAlt: 'Grafika ročníka 2026: postava kráča k obrovským hodinám uprostred nočnej oblohy',
    theme: '/tema-2026.webp',
    editionLogo: '/DR_2026_Grafika_Napis.svg',
    skautingLogo: '/SLSK-logo-tmave-pozadie.svg',
  },

  /** Úvodná obrazovka. Nadpis je vždy názov súťaže (`brand`). */
  hero: {
    eyebrow: 'Celoslovenská súťaž skautských družín',
    lead: 'Tri online kolá, to-do list úloh a finále pre najúspešnejšie družiny. Súťažíte spolu, ako jeden tím.',
    primaryCta: { label: 'Ako sa zapojiť', to: '/pravidla' },
    secondaryCta: { label: 'História súťaže', to: '/historia' },
  },

  /** Sekcia „Ako to funguje“ na úvodnej stránke. */
  intro: {
    title: 'Nie je to o jednom víťazovi. Je to o celej družine.',
    description: 'Družina roka je celoslovenská súťaž skautských družín. Čakajú vás online kolá, spoločné úlohy a príležitosť ukázať, čo dokážete ako tím.',
  },
  steps: [
    { id: '01', title: 'Dajte dokopy družinu', description: 'Súťažte ako partia, ktorá sa pozná a drží spolu. Pred registráciou si overte podmienky účasti.' },
    { id: '02', title: 'Zvládnite online kolá', description: 'Preverte svoju šikovnosť pri otázkach, pátraní a úlohách, ktoré potrebujú tímovú spoluprácu.' },
    { id: '03', title: 'Zabojujte o finále', description: 'Najúspešnejšie družiny dostanú šancu ukázať, čo v nich je, aj na spoločnom finále.' },
  ],

  /** Sekcia s harmonogramom (trasa ročníka). Samotné termíny sú dole v `schedule`. */
  trail: {
    title: 'Kedy sa čo deje',
  },

  /** Príbeh (téma) aktuálneho ročníka na úvodnej stránke. */
  story: {
    title: 'Správne miesto, správny čas?',
    paragraphs: [
      'Jediné narodeninové želanie spustilo nečakané putovanie časom. Hrdinka príbehu hľadá tých najšikovnejších, ktorí jej dokážu pomôcť nájsť cestu späť.',
      'Dokáže to práve vaša družina?',
    ],
    imageAlt: 'Grafika ročníka 2026: nápis Družina roka 2026 a logo Slovenského skautingu v oblakoch vedľa obrovských hodín',
  },

  /** Žltý pás na konci úvodnej stránky. */
  cta: {
    title: 'Najlepší príbeh napíšete spoločne.',
    text: 'Overte si podmienky účasti a pripravte svoju družinu na ďalší ročník.',
  },

  rulesNotice: 'Text vychádza z pravidiel ročníka 2026. Pravidlá a termíny nového ročníka ešte potvrdia organizátori.',
  scheduleNotice: 'Termíny z ročníka 2026 · čakajú na potvrdenie',
  registrationStatus: 'Informácie o prihlasovaní doplnia organizátori.',
  email: 'druzinaroka@skauting.sk',
  instagram: 'https://www.instagram.com/druzinaroka',
  facebook: 'https://www.facebook.com/pages/skautsk/130592544708',
  /** Keď organizátori potvrdia termíny, prepíš na true. Zmiznú upozornenia „čakajú na potvrdenie“. */
  datesConfirmed: false,

  /** Čísla, ktoré sa ukazujú na úvodnej stránke aj v pravidlách. */
  stats: [
    { value: '5–7', label: 'členov družiny' },
    { value: '11–15', label: 'rokov (základné pravidlo)' },
    { value: '3', label: 'online kolá' },
  ],
};

/** Harmonogram (trasa ročníka). Termíny sú zatiaľ z ročníka 2026. */
export const schedule: ScheduleItem[] = [
  { id: 'signup', title: 'Prihlasovanie', date: '23. 2. – 29. 3.' },
  { id: 'round1', title: '1. online kolo', date: '9. 3. – 29. 3.' },
  { id: 'round2', title: '2. online kolo', date: '22. 3. – 5. 4.' },
  { id: 'round3', title: '3. online kolo', date: '5. 4. – 19. 4.' },
  { id: 'todos', title: 'To-do list', date: '9. 3. – 19. 4.' },
  { id: 'final', title: 'Finále', date: '7. 5. – 10. 5.' },
];

/** Hlavné menu. Poradie určuje aj čísla 01–04 pri nadpisoch stránok. */
export const navigation = [
  { to: '/', label: 'Úvod' },
  { to: '/pravidla', label: 'Pravidlá' },
  { to: '/historia', label: 'História' },
  { to: '/kontakt', label: 'Kontakt' },
];
