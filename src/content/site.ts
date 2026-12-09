import type { ScheduleItem } from '../types/content';

/**
 * CENTRAL CONFIGURATION: edit the new year's graphics, headings, schedule and colours here.
 * No backend is required; restart Vite only if file watching does not detect a change.
 * Dates are from the legacy 2026 pages and are NOT confirmed for a future edition.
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
    theme: 'Správne miesto, správny čas?',
  },
  intro: {
    eyebrow: 'O súťaži',
    title: 'Nie je to o jednom víťazovi. Je to o celej družine.',
    description: 'Družina roka je celoslovenská súťaž skautských družín. Čakajú vás online kolá, spoločné úlohy a príležitosť ukázať, čo dokážete ako tím.',
  },
  notice: 'Pracovná verzia webu. Grafika a dátumy pochádzajú z podkladov ročníka 2026; nové termíny a pravidlá potvrdia organizátori.',
  registrationStatus: 'Informácie o prihlasovaní budú doplnené organizátormi.',
  email: 'druzinaroka@skauting.sk',
  instagram: 'https://www.instagram.com/druzinaroka',
  facebook: 'https://www.facebook.com/pages/skautsk/130592544708',
  datesConfirmed: false,
  stats: [
    { value: '5–7', label: 'členov družiny' },
    { value: '11–15', label: 'rokov (základné pravidlo)' },
    { value: '3', label: 'online kolá' },
  ],
};

/** Illustrative dates copied from the source repository's 2026 schedule. */
export const schedule: ScheduleItem[] = [
  { id: 'signup', title: 'Prihlasovanie', date: '23. 2. – 29. 3.' },
  { id: 'round1', title: '1. online kolo', date: '9. 3. – 29. 3.' },
  { id: 'round2', title: '2. online kolo', date: '22. 3. – 5. 4.' },
  { id: 'round3', title: '3. online kolo', date: '5. 4. – 19. 4.' },
  { id: 'todos', title: 'To-do list', date: '9. 3. – 19. 4.' },
  { id: 'final', title: 'Finále', date: '7. 5. – 10. 5.' },
];
