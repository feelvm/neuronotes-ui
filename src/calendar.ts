import type { CalendarDay } from './types.js';

export function localDate(year: number, month: number, day: number): Date {
  const date = new Date(0);
  date.setFullYear(year, month, day);
  date.setHours(0, 0, 0, 0);
  return date;
}

export function dateKey(date: Date): string {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return year + '-' + month + '-' + day;
}

export function monthWeeks(month: Date, weekStartsOn: number, today = new Date()): CalendarDay[][] {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const weekday = localDate(year, monthIndex, 1).getDay();
  const firstDay =
    Number.isInteger(weekStartsOn) && weekStartsOn >= 0 && weekStartsOn < 7 ? weekStartsOn : 1;
  const offset = (weekday - firstDay + 7) % 7;
  const daysInMonth = localDate(year, monthIndex + 1, 0).getDate();
  const todayKey = dateKey(today);

  return Array.from({ length: Math.ceil((offset + daysInMonth) / 7) }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => {
      const date = localDate(year, monthIndex, week * 7 + day - offset + 1);
      const key = dateKey(date);
      return { date, key, inMonth: date.getMonth() === monthIndex, today: key === todayKey };
    })
  );
}
