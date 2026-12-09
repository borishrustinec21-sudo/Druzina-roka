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
export type HistoryEntry = {
  year: number;
  title: string;
  summary: string;
  winner?: string;
  image?: string;
  imageAlt?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  published: boolean;
};
