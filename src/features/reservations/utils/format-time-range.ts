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
  });

  return formatter.formatRange(new Date(startsAt), new Date(endsAt));
}
