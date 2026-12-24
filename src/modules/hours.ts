import { SHOP_HOURS, SHOP_TIMEZONE } from '../data/shopData';
import type { LiveHoursStatus } from '../types/shop';

function computeLiveStatus(now: Date): LiveHoursStatus {
  const nyDate = new Date(now.toLocaleString('en-US', { timeZone: SHOP_TIMEZONE }));
  const dayIdx = nyDate.getDay();
  const hourDecimal = nyDate.getHours() + nyDate.getMinutes() / 60;
  const today = SHOP_HOURS[dayIdx];

  const isOpen =
    today !== undefined &&
    today.open !== null &&
    today.close !== null &&
    hourDecimal >= today.open &&
    hourDecimal < today.close;

  if (isOpen && today) {
    const minsLeft = today.close !== null ? Math.round((today.close - hourDecimal) * 60) : 0;
    const closingNote = minsLeft <= 45 ? `, closing in ${minsLeft} min` : '';
    return {
      isOpen: true,
      dayIdx,
      visitStatusText: `Open now until 3:00 PM Eastern (${today.day}: ${today.label}${closingNote})`,
      heroHoursText: `Open now, ${today.label}${closingNote}`,
    };
  }

  if (today && today.open !== null && hourDecimal < today.open) {
    const openAt = today.label.split(' - ')[0] ?? '6:30 AM';
    return {
      isOpen: false,
      dayIdx,
      visitStatusText: `Closed right now, opens today at ${openAt} Eastern (${today.label})`,
      heroHoursText: `Closed right now, opens today at ${openAt}`,
    };
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDay = SHOP_HOURS[(dayIdx + offset) % 7];
    if (nextDay && nextDay.open !== null) {
      const openAt = nextDay.label.split(' - ')[0] ?? '6:30 AM';
      const dayRef = offset === 1 ? `tomorrow (${nextDay.day})` : nextDay.day;
      return {
        isOpen: false,
        dayIdx,
        visitStatusText: `Closed right now, opens ${dayRef} at ${openAt} Eastern`,
        heroHoursText: `Closed right now, opens ${dayRef} at ${openAt}`,
      };
    }
  }

  return {
    isOpen: false,
    dayIdx,
    visitStatusText: 'Tue-Fri 6:30 AM - 3:00 PM, Sat 7:00 AM - 3:00 PM, Sun 7:30 AM - 3:00 PM',
    heroHoursText: 'Tue-Fri 6:30 AM - 3:00 PM, Sat 7:00 AM - 3:00 PM, Sun 7:30 AM - 3:00 PM',
  };
}

export function initLiveHours(): void {
  const statusEl = document.getElementById('visitStatus');
  const heroHoursEl = document.getElementById('heroHours');
  const rows = Array.from(document.querySelectorAll<HTMLTableRowElement>('#hoursBody tr'));

  const update = (): void => {
    try {
      const status = computeLiveStatus(new Date());

      if (statusEl) {
        statusEl.textContent = status.visitStatusText;
        statusEl.dataset.open = String(status.isOpen);
      }

      if (heroHoursEl) {
        heroHoursEl.textContent = status.heroHoursText;
        heroHoursEl.dataset.open = String(status.isOpen);
      }

      rows.forEach((tr) => {
        const rowDay = Number(tr.dataset.day);
        const schedule = SHOP_HOURS[rowDay];
        if (!schedule) return;
        const isToday = rowDay === status.dayIdx;
        tr.classList.toggle('is-today', isToday);
        const dayCell = tr.querySelector('td:first-child');
        if (dayCell) {
          dayCell.textContent = isToday ? `${schedule.day} (Today)` : schedule.day;
        }
      });
    } catch {
      // Static HTML weekly hours remain cleanly displayed
    }
  };

  update();
  window.setInterval(update, 60_000);
}
