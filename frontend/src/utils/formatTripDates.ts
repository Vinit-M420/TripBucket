// Trip dates are stored as UTC midnight, so format them in UTC to keep the day the user picked
const format = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const formatTripDates = (from?: string, to?: string) => {
  if (!from || !to) return "Someday…";
  const start = new Date(from);
  const end = new Date(to);
  // formatRange throws if the dates are invalid or the wrong way round in some browsers
  if (start <= end) return format.formatRange(start, end);
  if (isNaN(+start) || isNaN(+end)) return "Someday…";
  return `${format.format(start)} – ${format.format(end)}`;
};
