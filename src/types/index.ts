export interface HeroImageMetadata {
  month: number;
  url: string;
  title: string;
  photographer: string;
}

export interface Holiday {
  date: string;
  name: string;
}

export type Season = 'WINTER' | 'SPRING' | 'SUMMER' | 'AUTUMN';

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  hasNote: boolean;
  holidayName?: string;
}
