export type MenuCategory =
  | 'Coffee & Espresso'
  | 'Cold Craft & Lotus'
  | 'Breakfast & Lunch'
  | 'Bakery & Local Goods';

export type DietaryFilter = 'all' | 'dairyFree' | 'gf';

export interface DaySchedule {
  readonly day: string;
  readonly open: number | null;
  readonly close: number | null;
  readonly label: string;
}

export interface LiveHoursStatus {
  readonly isOpen: boolean;
  readonly dayIdx: number;
  readonly visitStatusText: string;
  readonly heroHoursText: string;
}
