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

/** One photo of a past edition. `src` is a path in public/ (e.g. /history/2025/finale-01.jpg) or a full URL from the future API. */
export type HistoryImage = {
  src: string;
  /** Required: describe what is in the photo, in Slovak. */
  alt: string;
  caption?: string;
  /** Photographer / source, shown under the photo. */
  credit?: string;
};

export type HistoryEntry = {
  year: number;
  title: string;
  summary: string;
  winner?: string;
  /** Gallery of the edition. Empty or missing = a "photos coming" placeholder is shown. */
  images?: HistoryImage[];
  sourceUrl?: string;
  sourceLabel?: string;
  /** false = organisers have not yet supplied verified text/photos for this year. */
  published: boolean;
};
