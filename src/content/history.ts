import type { HistoryEntry } from '../types/content';

/**
 * Tu sú ročníky na stránke História. Neskôr ich nahradí API (pozri src/services/historyService.ts).
 * Staré texty z pôvodného webu mali pokazenú diakritiku, preto ich tu zatiaľ nie je.
 * Nevymýšľaj víťazov ani texty, počkaj, kým ich pošlú organizátori.
 *
 * FOTKY: nahraj ich do public/history/<rok>/ a zapíš do `images`, napríklad:
 *   images: [
 *     { src: '/history/2025/finale-01.jpg', alt: 'Finalisti pri ohni na záverečnom večere', caption: 'Finále 2025', credit: 'Foto: …' },
 *   ],
 * Prvá fotka sa ukáže ako hlavná. Dávaj sem len fotky, ktoré organizátori dovolili zverejniť.
 * published: false = ročník ešte nemá overený text, ukáže sa len v zozname „čakajúcich“.
 */
export const historyEntries: HistoryEntry[] = [
  {
    year: 2025,
    title: 'Olympijská výzva',
    summary: 'Témou boli olympijské hry. Po zhasnutí olympijského ohňa čakalo na finalistov pátranie po ohni od boha Dia. Zo 30 družín sa do finále dostalo šesť tímov.',
    winner: 'Plamienky – 2. zbor Dlhých mačiek, Trnava',
    sourceUrl: 'https://skaut.sk/archiv/35013/skaut-leto-2025/',
    sourceLabel: 'Časopis Skaut, leto 2025',
    images: [],
    published: true,
  },
  ...Array.from({ length: 16 }, (_, index): HistoryEntry => {
    const year = 2024 - index;
    return {
      year,
      title: `Družina roka ${year}`,
      summary: 'Texty, výsledky a fotografie za tento ročník doplnia organizátori.',
      published: false,
    };
  }),
];
