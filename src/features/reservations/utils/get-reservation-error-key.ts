import { ApiError } from "@/shared/lib/api-client";
import { getApiErrorKey } from "@/shared/lib/get-api-error-key";

const RESERVATION_ERROR_KEYS: Record<string, string> = {
  RESERVATION_OVERLAP: "reservations.errors.overlap",
  RESERVATION_LIMIT_REACHED: "reservations.errors.limitReached",
  RESERVATION_TOO_FAR_AHEAD: "reservations.errors.tooFarAhead",
  CHARGER_NOT_FOUND: "reservations.errors.chargerNotFound",
  INVALID_RESERVATION: "reservations.errors.invalid",
};

export function getReservationErrorKey(error: unknown): string {
  if (
    error instanceof ApiError &&
    error.code &&
    error.code in RESERVATION_ERROR_KEYS
  ) {
    return RESERVATION_ERROR_KEYS[error.code];
  }

  return getApiErrorKey(error);
}
