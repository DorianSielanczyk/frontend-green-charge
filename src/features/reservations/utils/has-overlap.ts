import type { ReservedSlot } from "../types";

export function hasOverlap(
  start: Date,
  end: Date,
  slots: ReservedSlot[],
): boolean {
  return slots.some(
    (slot) => new Date(slot.startsAt) < end && start < new Date(slot.endsAt),
  );
}
