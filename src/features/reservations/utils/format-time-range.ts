export function formatTimeRange(
  startsAt: string,
  endsAt: string,
  locale: string,
  timeZone?: string,
): string {
  const formatter = new Intl.DateTimeFormat(locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
    timeZoneName: "short",
  });

  return formatter.formatRange(new Date(startsAt), new Date(endsAt));
}

export function formatClockRange(
  start: Date,
  end: Date,
  locale: string,
): string {
  const formatter = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
  });
  return formatter.formatRange(start, end);
}
