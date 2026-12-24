import type { DaySchedule } from '../types/shop';

export const SHOP_ADDRESS = '7397 Main St, Suite H, Newtown, OH 45244';
export const SHOP_TIMEZONE = 'America/New_York';

export const SHOP_HOURS: readonly DaySchedule[] = [
  { day: 'Sunday', open: 7.5, close: 15, label: '7:30 AM - 3:00 PM' },
  { day: 'Monday', open: null, close: null, label: 'Closed' },
  { day: 'Tuesday', open: 6.5, close: 15, label: '6:30 AM - 3:00 PM' },
  { day: 'Wednesday', open: 6.5, close: 15, label: '6:30 AM - 3:00 PM' },
  { day: 'Thursday', open: 6.5, close: 15, label: '6:30 AM - 3:00 PM' },
  { day: 'Friday', open: 6.5, close: 15, label: '6:30 AM - 3:00 PM' },
  { day: 'Saturday', open: 7, close: 15, label: '7:00 AM - 3:00 PM' },
];
