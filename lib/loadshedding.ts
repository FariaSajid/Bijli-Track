import type { LoadSheddingSlot } from "./types";

// ============================================================================
// There's no public real-time API for load-shedding schedules in Pakistan,
// so this works from a schedule the user enters themselves (their area's
// known weekly pattern). This just does the countdown math against it.
// ============================================================================

export interface NextOutageInfo {
  slot: LoadSheddingSlot;
  startsAt: Date;
  endsAt: Date;
  minutesUntilStart: number;
  isOngoing: boolean;
}

function timeStringToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function getNextOutage(
  slots: LoadSheddingSlot[],
  now: Date = new Date()
): NextOutageInfo | null {
  if (slots.length === 0) return null;

  const nowDay = now.getDay();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  let best: NextOutageInfo | null = null;

  // Check this slot across the next 7 days (including today) to find the
  // soonest upcoming (or currently ongoing) outage.
  for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
    const checkDay = (nowDay + dayOffset) % 7;
    const daySlots = slots.filter((s) => s.day === checkDay);

    for (const slot of daySlots) {
      const startMin = timeStringToMinutes(slot.startTime);
      const endMin = timeStringToMinutes(slot.endTime);

      const startsAt = new Date(now);
      startsAt.setDate(now.getDate() + dayOffset);
      startsAt.setHours(Math.floor(startMin / 60), startMin % 60, 0, 0);

      const endsAt = new Date(now);
      endsAt.setDate(now.getDate() + dayOffset);
      endsAt.setHours(Math.floor(endMin / 60), endMin % 60, 0, 0);

      let isOngoing = false;
      let minutesUntilStart = Math.round(
        (startsAt.getTime() - now.getTime()) / 60000
      );

      if (dayOffset === 0 && nowMinutes >= startMin && nowMinutes < endMin) {
        isOngoing = true;
        minutesUntilStart = 0;
      } else if (dayOffset === 0 && nowMinutes >= endMin) {
        // Already passed today, skip (will be picked up on next week's pass)
        continue;
      }

      if (
        !best ||
        (isOngoing && !best.isOngoing) ||
        (!best.isOngoing && minutesUntilStart < best.minutesUntilStart)
      ) {
        best = { slot, startsAt, endsAt, minutesUntilStart, isOngoing };
      }
    }
  }

  return best;
}

export function formatCountdown(minutes: number): string {
  if (minutes <= 0) return "now";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  return `${hours}h ${mins}m`;
}

export const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
