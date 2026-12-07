import { ApiError } from "./api-client";

export function getApiErrorKey(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.code === "RATE_LIMITED") {
      return "errors.rateLimited";
    }
    if (error.code?.startsWith("UPSTREAM_")) {
      return "errors.upstream";
    }
    if (error.status >= 500) {
      return "errors.server";
    }
    return "errors.generic";
  }

  return "errors.network";
}
