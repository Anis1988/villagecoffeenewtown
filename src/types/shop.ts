export type ThemeMode = 'light' | 'dark';

export type MenuCategory =
  | 'Hot coffee & espresso'
  | 'Cold craft & Lotus'
  | 'Breakfast & lunch'
  | 'Bakery & local market';

export type DietaryFilter = 'all' | 'dairyFree' | 'gf';

export type FinderStyle = 'warm' | 'iced' | 'energy';
export type FinderMood = 'sweet' | 'classic' | 'tea';
export type FinderFood = 'breakfast' | 'bakery' | 'lunch';

export interface DaySchedule {
  readonly day: string;
  readonly open: number | null;
  readonly close: number | null;
  readonly label: string;
}

export interface FinderState {
  style: FinderStyle;
  mood: FinderMood;
  food: FinderFood;
}

export interface DrinkRecommendation {
  readonly note: string;
  readonly title: string;
  readonly desc: string;
}

export interface FoodPairing {
  readonly title: string;
  readonly desc: string;
}

export interface LiveHoursStatus {
  readonly isOpen: boolean;
  readonly dayIdx: number;
  readonly visitStatusText: string;
  readonly heroHoursText: string;
  readonly closingSoon: boolean;
}
