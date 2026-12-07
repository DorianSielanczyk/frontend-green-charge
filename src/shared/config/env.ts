const apiUrl: unknown = import.meta.env.VITE_API_URL;

if (typeof apiUrl !== "string" || apiUrl === "") {
  throw new Error("Brak zmiennej VITE_API_URL. Dodaj ją do pliku .env.local.");
}

export const env = {
  apiUrl,
};
