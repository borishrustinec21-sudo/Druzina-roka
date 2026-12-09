import type { ScheduleItem } from '../types/content';

/**
 * HLAVNÉ NASTAVENIA WEBU: tu meníš ročník, farby, obrázky, nadpisy, texty a harmonogram.
 * Po uložení sa zmena hneď ukáže v prehliadači (ak nie, reštartuj `npm.cmd run dev`).
 * Termíny sú z ročníka 2026 a pre ďalší ročník ešte NIE SÚ potvrdené.
 */
export const site = {
  brand: 'Družina roka',
  edition: '2026',
  editionLabel: 'Vizuál ročníka 2026',
  theme: {
    ink: '#17303b',
    navy: '#102934',
    deep: '#0d1d28',
    accent: '#f4ad47',
    accentStrong: '#d9892f',
    accentSoft: '#fff4e2',
    accentPale: '#fff8ec',
    sky: '#54bbd7',
    paper: '#f8f6f1',
    surface: '#ffffff',
  },
  images: {
    hero: '/content-head.png',
    secondaryHero: '/content-head2.jpg',
    footer: '/content-foot.png',
    editionLogo: '/DR_2026_Grafika_Napis.svg',
    skautingLogo: '/SLSK-logo-tmave-pozadie.svg',
  },
  hero: {
    eyebrow: 'Celoslovenská skautská súťaž',
    title: 'Dobrodružstvo, ktoré zažijete spolu.',
    subtitle: 'Družina roka preverí váš dôvtip, spoluprácu a odvahu zvládnuť výzvy ako jeden tím.',
  },
  intro: {
    eyebrow: 'O súťaži',
    title: 'Nie je to o jednom víťazovi. Je to o celej družine.',
    description: 'Družina roka je celoslovenská súťaž skautských družín. Čakajú vás online kolá, spoločné úlohy a príležitosť ukázať, čo dokážete ako tím.',
  },
  /** Karty „Ako to funguje“ na úvodnej stránke. icon môže byť: 'team' | 'idea' | 'flag' | 'map' | 'compass'. */
  steps: [
    { id: '01', icon: 'team', title: 'Dajte dokopy družinu', description: 'Súťažte ako partia, ktorá sa pozná a drží spolu. Pred registráciou si overte podmienky účasti.' },
    { id: '02', icon: 'idea', title: 'Zvládnite online kolá', description: 'Preverte svoju šikovnosť pri otázkach, pátraní a úlohách, ktoré potrebujú tímovú spoluprácu.' },
    { id: '03', icon: 'flag', title: 'Zabojte o finále', description: 'Najúspešnejšie družiny dostanú šancu ukázať, čo v nich je, aj na spoločnom finále.' },
  ],
  /** Príbeh (téma) aktuálneho ročníka na úvodnej stránke. */
  story: {
    title: 'Správne miesto, správny čas?',
    paragraphs: [
      'Jediné narodeninové želanie spustilo nečakané putovanie časom. Hrdinka príbehu hľadá tých najšikovnejších, ktorí jej dokážu pomôcť nájsť cestu späť.',
      'Dokáže to práve vaša družina?',
    ],
    imageAlt: 'Grafika ročníka 2026: postava vchádza do obrovských hodín uprostred búrlivej krajiny',
    sourceNote: 'Príbeh prevzatý z pôvodnej stránky ročníka 2026',
  },
  cta: {
    eyebrow: 'Držte spolu',
    title: 'Najlepší príbeh napíšete spoločne.',
    text: 'Overte si základné podmienky účasti a pripravte sa na ďalší ročník.',
  },
  rulesNotice: 'Text vychádza z pôvodného projektu pre rok 2026. Organizátori musia potvrdiť pravidlá a presné termíny nového ročníka pred zverejnením.',
  scheduleNotice: 'Ukážkové termíny z ročníka 2026 · čakajú na potvrdenie',
  notice: 'Pracovná verzia webu. Grafika a dátumy pochádzajú z podkladov ročníka 2026; nové termíny a pravidlá potvrdia organizátori.',
  registrationStatus: 'Informácie o prihlasovaní budú doplnené organizátormi.',
  email: 'druzinaroka@skauting.sk',
  instagram: 'https://www.instagram.com/druzinaroka',
  facebook: 'https://www.facebook.com/pages/skautsk/130592544708',
  datesConfirmed: false,
  /** Čísla, ktoré sa ukazujú na úvodnej stránke aj v pravidlách. */
  stats: [
    { value: '5–7', label: 'členov družiny' },
    { value: '11–15', label: 'rokov (základné pravidlo)' },
    { value: '3', label: 'online kolá' },
  ],
};

/** Harmonogram v bočnom paneli. Termíny sú zatiaľ z ročníka 2026. */
export const schedule: ScheduleItem[] = [
  { id: 'signup', title: 'Prihlasovanie', date: '23. 2. – 29. 3.' },
  { id: 'round1', title: '1. online kolo', date: '9. 3. – 29. 3.' },
  { id: 'round2', title: '2. online kolo', date: '22. 3. – 5. 4.' },
  { id: 'round3', title: '3. online kolo', date: '5. 4. – 19. 4.' },
  { id: 'todos', title: 'To-do list', date: '9. 3. – 19. 4.' },
  { id: 'final', title: 'Finále', date: '7. 5. – 10. 5.' },
];
