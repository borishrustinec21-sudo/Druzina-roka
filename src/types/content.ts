export type ScheduleItem = {
  id: string;
  title: string;
  date: string;
  description?: string;
};

export type RuleSection = {
  id: string;
  title: string;
  paragraphs: string[];
};

/** Jedna fotka z ročníka. `src` je cesta v public/ (napr. /history/2025/finale-01.jpg) alebo celá URL z budúceho API. */
export type HistoryImage = {
  src: string;
  /** Povinné: krátko popíš, čo je na fotke (pre nevidiacich a keď sa fotka nenačíta). */
  alt: string;
  caption?: string;
  /** Autor fotky alebo zdroj, ukáže sa pod fotkou. */
  credit?: string;
};

export type HistoryEntry = {
  year: number;
  title: string;
  summary: string;
  winner?: string;
  /** Fotky ročníka. Ak je pole prázdne, ukáže sa „fotky doplnia organizátori“. */
  images?: HistoryImage[];
  sourceUrl?: string;
  sourceLabel?: string;
  /** false = organizátori k tomuto roku ešte neposlali overený text a fotky. */
  published: boolean;
};
