const firstReleaseYear = 1950;

export function getReleaseYears(): string[] {
  const lastReleaseYear = new Date().getFullYear() + 1;
  return Array.from(
    { length: lastReleaseYear - firstReleaseYear + 1 },
    (_, index) => String(lastReleaseYear - index),
  );
}

export function normalizeReleaseYear(value: string): string {
  const year = Number(value);
  const lastReleaseYear = new Date().getFullYear() + 1;

  return /^\d{4}$/.test(value) && year >= firstReleaseYear && year <= lastReleaseYear
    ? value
    : "";
}
