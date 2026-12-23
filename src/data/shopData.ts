import type {
  DaySchedule,
  DrinkRecommendation,
  FinderFood,
  FinderState,
  FoodPairing,
} from '../types/shop';

export const SHOP_ADDRESS = '7397 Main St, Suite H, Newtown, OH 45244';
export const SHOP_TIMEZONE = 'America/New_York';

export const SHOP_HOURS: readonly DaySchedule[] = [
  { day: 'Sunday', open: 7.5, close: 15, label: '7:30 AM to 3:00 PM' },
  { day: 'Monday', open: null, close: null, label: 'Closed' },
  { day: 'Tuesday', open: 6.5, close: 15, label: '6:30 AM to 3:00 PM' },
  { day: 'Wednesday', open: 6.5, close: 15, label: '6:30 AM to 3:00 PM' },
  { day: 'Thursday', open: 6.5, close: 15, label: '6:30 AM to 3:00 PM' },
  { day: 'Friday', open: 6.5, close: 15, label: '6:30 AM to 3:00 PM' },
  { day: 'Saturday', open: 7, close: 15, label: '7:00 AM to 3:00 PM' },
];

export const FOOD_PAIRINGS: Record<FinderFood, FoodPairing> = {
  breakfast: {
    title: 'Homemade Breakfast Burrito or Egg White English Muffin',
    desc: 'Order at the counter and we will bring it piping hot straight to your table or pack it to go.',
  },
  bakery: {
    title: 'Homemade Blueberry Muffin or Cheese Croissant',
    desc: 'Moist, tender counter bakes made fresh. Ask our staff about current gluten-free options too.',
  },
  lunch: {
    title: 'Croissant BLT or Homemade Chicken Salad Sandwich',
    desc: 'Fresh, reasonably priced midday sandwiches available alongside our all-day menu.',
  },
};

export function getDrinkRecommendation(selection: FinderState): DrinkRecommendation {
  const { style, mood } = selection;

  if (style === 'energy') {
    return {
      note: 'Plant-based refresher',
      title: 'Lotus Plant Energy Refresher',
      desc: 'Made with Lotus Plant Energy and real fruit puree over ice. Bright, dairy-free, and naturally gluten-free.',
    };
  }

  if (mood === 'tea') {
    if (style === 'iced') {
      return {
        note: 'Caffeine-free or lightly spiced',
        title: 'Nourishing Fruit Smoothie or Iced Chai',
        desc: 'Choose a freshly blended fruit smoothie for a cool pick-me-up, or an iced spiced chai latte with plant milk.',
      };
    }
    return {
      note: 'Warm & aromatic',
      title: 'Spiced Chai Latte (Regular or Dirty)',
      desc: 'Fragrant spiced chai steamed smooth. Ask for an espresso shot if you want a dirty chai.',
    };
  }

  if (mood === 'classic') {
    if (style === 'iced') {
      return {
        note: 'Crisp & bold',
        title: 'Cold Brew or Iced Coffee',
        desc: 'Smooth, full-bodied cold coffee tailored to your exact sweetness and milk preference at the counter.',
      };
    }
    return {
      note: 'Newtown morning staple',
      title: 'Fresh Brewed House Coffee (up to 20 oz)',
      desc: 'Bold, full-flavored drip coffee brewed fresh every morning and praised by regulars for real richness and fair pricing.',
    };
  }

  if (style === 'iced') {
    return {
      note: 'Sweet & chilled',
      title: 'Iced Mocha or Turtle Sundae Coffee',
      desc: 'Rich chocolate and specialty sweetness poured over ice, customizable with lactose-free or plant-based milks.',
    };
  }

  return {
    note: 'Bakery-inspired favorite',
    title: 'Toffee Nut, Banana Bread, or Mocha Latte',
    desc: "Cozy espresso favorites that Newtown locals rave about. Ask what seasonal flavor is featured on today's chalkboard.",
  };
}
