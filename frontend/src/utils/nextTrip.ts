import type { tripInterface } from "../types/tripInterface";

const DAY = 24 * 60 * 60 * 1000;

// One line about the trip that is on now or coming up soonest, or null if nothing has dates ahead
export const describeNextTrip = (trips: tripInterface[]) => {
  const now = new Date();
  // Trip dates are UTC midnights, so compare them with today's calendar date as a UTC midnight
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

  const [next] = trips
    .filter((t) => t.from_date && t.to_date && Date.parse(t.to_date) >= today)
    .sort((a, b) => Date.parse(a.from_date!) - Date.parse(b.from_date!));
  if (!next) return null;

  const days = Math.round((Date.parse(next.from_date!) - today) / DAY);
  if (days < 0) return `${next.destination} is happening now.`;
  if (days === 0) return `${next.destination} starts today.`;
  return `${next.destination} is next, in ${days} ${days === 1 ? "day" : "days"}.`;
};
