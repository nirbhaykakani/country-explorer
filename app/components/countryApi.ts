import type { Country, CountryLanguage, Holiday } from "./countryTypes";

export const COUNTRIES_URL = "https://countries.dev/countries";

export async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error("The atlas could not be loaded. Please try again.");
  return (await response.json()) as T;
}

type CountriesDevCountry = Omit<Country, "isoCode" | "name" | "languages"> & {
  alpha2Code: string;
  name: string;
  languages?: CountryLanguage[];
};

export async function getAtlasData(): Promise<Country[]> {
  const countries = await getJson<CountriesDevCountry[]>(COUNTRIES_URL);
  return countries.map(({ alpha2Code, name, ...country }) => {
    const displayName = alpha2Code === "TR"
      ? "Türkiye"
      : alpha2Code === "SZ"
        ? "Eswatini"
        : name;
    const flags = alpha2Code === "AF"
      ? { png: "https://flagcdn.com/w320/af.png", svg: "https://flagcdn.com/af.svg" }
      : country.flags;

    return {
      ...country,
      flags,
      isoCode: alpha2Code,
      name: displayName,
    };
  });
}

export function getHolidays(countryCode: string) {
  if (countryCode === "UY") {
    return getJson<{ date: string; name: string }[]>(
      "https://date.nager.at/api/v4/Holidays/UY/2026",
    ).then((data): Holiday[] => data.map((holiday) => ({
      startDate: holiday.date,
      name: holiday.name,
    })));
  }

  return getJson<{ holidays: { date: string; name: string }[] }>(
    `https://tallyfy.com/national-holidays/api/${countryCode}/2026.json`,
  ).then((data): Holiday[] => data.holidays.map((holiday) => ({
    startDate: holiday.date,
    name: holiday.name,
  })));
}
