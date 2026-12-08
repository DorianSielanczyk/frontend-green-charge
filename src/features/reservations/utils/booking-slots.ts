import { BOOKING_WINDOW_DAYS, SLOT_MINUTES } from "../constants";

export type BookableDay = {
  key: string;
  date: Date;
  offset: number;
  times: string[];
};

export function getBookingWindowEnd(now: Date): Date {
  return new Date(
    Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate() + BOOKING_WINDOW_DAYS,
    ),
  );
}

export function getBookableDays(now: Date): BookableDay[] {
  const windowEnd = getBookingWindowEnd(now);
  const days: BookableDay[] = [];

  for (let offset = 0; offset <= BOOKING_WINDOW_DAYS; offset++) {
    const date = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + offset,
    );
    const times = getStartTimes(date).filter((time) => {
      const start = toStartDate(date, time);
      return start > now && start < windowEnd;
    });

    if (times.length > 0) {
      days.push({ key: toDayKey(date), date, offset, times });
    }
  }

  return days;
}

export function toSlot(date: Date): { dayKey: string; time: string } {
  return { dayKey: toDayKey(date), time: formatTime(date) };
}

export function toStartDate(day: Date, time: string): Date {
  const [hours, minutes] = time.split(":").map(Number);
  return new Date(
    day.getFullYear(),
    day.getMonth(),
    day.getDate(),
    hours,
    minutes,
  );
}

function getStartTimes(day: Date): string[] {
  const times: string[] = [];

  for (let minutes = 0; minutes < 24 * 60; minutes += SLOT_MINUTES) {
    const start = new Date(
      day.getFullYear(),
      day.getMonth(),
      day.getDate(),
      0,
      minutes,
    );

    if (start.getDate() === day.getDate()) {
      times.push(formatTime(start));
    }
  }

  return [...new Set(times)];
}

function formatTime(date: Date): string {
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

function toDayKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
