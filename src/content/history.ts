import type { HistoryEntry } from '../types/content';

/**
 * Local data now; replace in src/services/historyService.ts with an API later.
 * The source file for older editions contains damaged character encoding.
 * Avoid publishing corrupted descriptions or inventing winners; organisers will supply edits.
 *
 * PHOTOS: copy files to public/history/<year>/ and list them in `images`, e.g.
 *   images: [
 *     { src: '/history/2025/finale-01.jpg', alt: 'Finalisti pri ohni na záverečnom večere', caption: 'Finále 2025', credit: 'Foto: …' },
 *   ],
 * The first image is used as the cover. Only add photos the organisers have rights to publish.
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
