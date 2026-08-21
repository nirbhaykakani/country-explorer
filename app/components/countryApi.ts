import type { Country, Holiday, Language } from "./countryTypes";

export const COUNTRIES_URL = "https://openholidaysapi.org/Countries?languageIsoCode=EN";
export const LANGUAGES_URL = "https://openholidaysapi.org/Languages";

export async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error("The atlas could not be loaded. Please try again.");
  return (await response.json()) as T;
}

export function getAtlasData() {
  return Promise.all([
    getJson<Country[]>(COUNTRIES_URL),
    getJson<Language[]>(LANGUAGES_URL),
  ]);
}

export function getHolidays(countryCode: string) {
  return getJson<Holiday[]>(
    `https://openholidaysapi.org/PublicHolidays?countryIsoCode=${countryCode}&validFrom=2026-01-01&validTo=2026-12-31&languageIsoCode=EN`,
  );
}
