const STORAGE_KEY = "userId";

export function getUserId(): string {
  let userId = localStorage.getItem(STORAGE_KEY);

  if (!userId) {
    userId = crypto.randomUUID();
    localStorage.setItem(STORAGE_KEY, userId);
  }

  return userId;
}

export function userIdHeader(): Record<string, string> {
  return { "X-User-Id": getUserId() };
}
