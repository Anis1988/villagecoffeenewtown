import { SHOP_HOURS, SHOP_TIMEZONE } from '../data/shopData';
import type { DaySchedule, LiveHoursStatus } from '../types/shop';

function computeLiveStatus(now: Date): LiveHoursStatus {
  const nyDate = new Date(now.toLocaleString('en-US', { timeZone: SHOP_TIMEZONE }));
  const dayIdx = nyDate.getDay();
  const hourDecimal = nyDate.getHours() + nyDate.getMinutes() / 60;
  const today: DaySchedule | undefined = SHOP_HOURS[dayIdx];

  const isOpen =
    today !== undefined &&
    today.open !== null &&
    today.close !== null &&
    hourDecimal >= today.open &&
    hourDecimal < today.close;

  const closingSoon =
    isOpen &&
    today !== undefined &&
    today.close !== null &&
    today.close - hourDecimal <= 0.75;

  if (isOpen && today !== undefined) {
    const minsLeft = today.close !== null ? Math.round((today.close - hourDecimal) * 60) : 0;
    const suffix = closingSoon ? ` · Closes in ${minsLeft} min` : '';
    return {
      isOpen: true,
      dayIdx,
      closingSoon,
      visitStatusText: `Open now in Newtown until 3:00 PM Eastern (Today: ${today.label})${suffix}`,
      heroHoursText: `Open now until 3:00 PM · Today (${today.day}): ${today.label}${suffix}`,
    };
  }

  if (today !== undefined && today.open !== null && hourDecimal < today.open) {
    const openAt = today.label.split(' to ')[0] ?? '6:30 AM';
    return {
      isOpen: false,
      dayIdx,
      closingSoon: false,
      visitStatusText: `Closed right now. Opens today at ${openAt} Eastern (${today.label}).`,
      heroHoursText: `Closed now · Opens today at ${openAt} (${today.label})`,
    };
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDay: DaySchedule | undefined = SHOP_HOURS[(dayIdx + offset) % 7];
    if (nextDay !== undefined && nextDay.open !== null) {
      const openAt = nextDay.label.split(' to ')[0] ?? '6:30 AM';
      const visitStatusText =
        offset === 1
          ? `Closed right now. Opens tomorrow (${nextDay.day}) at ${openAt} Eastern.`
          : `Closed right now. Opens ${nextDay.day} at ${openAt} Eastern.`;
      const heroHoursText =
        offset === 1
          ? `Closed now · Opens tomorrow at ${openAt} (${nextDay.label})`
          : `Closed now · Opens ${nextDay.day} at ${openAt} (${nextDay.label})`;
      return {
        isOpen: false,
        dayIdx,
        closingSoon: false,
        visitStatusText,
        heroHoursText,
      };
    }
  }

  return {
    isOpen: false,
    dayIdx,
    closingSoon: false,
    visitStatusText: 'Tue-Fri 6:30 AM to 3:00 PM · Sat 7:00 AM to 3:00 PM · Sun 7:30 AM to 3:00 PM',
    heroHoursText: 'Tue-Fri 6:30 AM to 3:00 PM · Sat 7:00 AM to 3:00 PM · Sun 7:30 AM to 3:00 PM',
  };
}

export function initLiveHours(): void {
  const statusEl = document.getElementById('visitStatus');
  const heroHoursEl = document.getElementById('heroHours');
  const heroDotEl = document.getElementById('heroStatusDot');
  const rows = Array.from(document.querySelectorAll<HTMLTableRowElement>('#hoursBody tr'));

  const update = (): void => {
    try {
      const status = computeLiveStatus(new Date());

      if (statusEl) {
        statusEl.textContent = status.visitStatusText;
        statusEl.classList.toggle('closed', !status.isOpen);
      }

      if (heroHoursEl) {
        heroHoursEl.textContent = status.heroHoursText;
      }

      if (heroDotEl) {
        heroDotEl.classList.toggle('is-open', status.isOpen);
        heroDotEl.classList.toggle('is-closed', !status.isOpen);
      }

      rows.forEach((tr) => {
        const rowDay = Number(tr.dataset.day);
        const schedule: DaySchedule | undefined = SHOP_HOURS[rowDay];
        if (!schedule) return;
        const isToday = rowDay === status.dayIdx;
        tr.classList.toggle('today', isToday);
        const dayCell = tr.querySelector('td:first-child');
        if (dayCell) {
          dayCell.textContent = `${schedule.day}${isToday ? ' (Today)' : ''}`;
        }
      });
    } catch {
      // Static HTML weekly hours remain cleanly displayed on fallback
    }
  };

  update();
  window.setInterval(update, 60_000);
}
