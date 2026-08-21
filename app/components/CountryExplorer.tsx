"use client";

import { useEffect, useMemo, useState } from "react";
import CountryCard from "./CountryCard";
import CountryModal from "./CountryModal";
import { getAtlasData, getHolidays } from "./countryApi";
import { CompareBar, HelpSection, LoadingGrid } from "./CountrySections";
import type { Country, Holiday, Language } from "./countryTypes";

const FAVORITES_KEY = "country-explorer-favorites";

export default function CountryExplorer() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [holidays, setHolidays] = useState<Record<string, Holiday[]>>({});
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All regions");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [selected, setSelected] = useState<Country | null>(null);
  const [compare, setCompare] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const saved = window.localStorage.getItem(FAVORITES_KEY);
    if (saved) setFavorites(JSON.parse(saved));

    getAtlasData()
      .then(([countryData, languageData]) => {
        setCountries(countryData.sort((a, b) =>
          (a.name?.[0]?.text ?? a.isoCode).localeCompare(b.name?.[0]?.text ?? b.isoCode)));
        setLanguages(languageData);
      })
      .catch((reason: Error) => setError(reason.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const regions = useMemo(() => [
    "All regions",
    ...Array.from(new Set(countries.map((country) => country.region).filter(Boolean))).sort() as string[],
  ], [countries]);

  const filteredCountries = useMemo(() => countries.filter((country) => {
    const name = country.name?.[0]?.text ?? "";
    const matchesSearch = name.toLowerCase().includes(search.toLowerCase());
    const matchesRegion = region === "All regions" || country.region === region;
    const matchesFavorites = !showFavorites || favorites.includes(country.isoCode);
    return matchesSearch && matchesRegion && matchesFavorites;
  }), [countries, favorites, region, search, showFavorites]);

  function toggleFavorite(code: string) {
    setFavorites((current) => current.includes(code)
      ? current.filter((item) => item !== code)
      : [...current, code]);
  }

  function toggleCompare(country: Country) {
    setCompare((current) => {
      if (current.some((item) => item.isoCode === country.isoCode)) {
        return current.filter((item) => item.isoCode !== country.isoCode);
      }
      return current.length < 2 ? [...current, country] : current;
    });
  }

  async function openCountry(country: Country) {
    setSelected(country);
    const countriesToLoad = compare.length === 2 ? compare : [country];
    const holidayResults = await Promise.all(
      countriesToLoad.map(async (item) => {
        try {
          return [item.isoCode, await getHolidays(item.isoCode)] as const;
        } catch {
          return [item.isoCode, []] as const;
        }
      }),
    );
    setHolidays(Object.fromEntries(holidayResults));
  }

  return (
    <main className="explorer-shell">
      <nav className="topbar">
        <a className="brand" href="#top"><span className="brand-mark">◎</span><span>COUNTRY<span className="brand-accent">/</span>EXPLORER</span></a>
        <div className="nav-actions">
          <button className={`filter-button ${showFavorites ? "active" : ""}`} onClick={() => setShowFavorites(!showFavorites)}>♡ Favorites <span>{favorites.length}</span></button>
          <a className="about-link" href="#help">About</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <p className="eyebrow">A field guide to everywhere</p>
        <h1>Know the world<br /><em>by heart.</em></h1>
        <p className="hero-copy">A living atlas of plenty of countries and territories. Search by name, filter by region, and compare the places that call you.</p>
        <label className="search-box">
            <span>⌕</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search a country..." aria-label="Search a country" />
            <kbd>⌘ K</kbd>
        </label>
      </section>

      <section className="country-section">
        <div className="section-heading">
            <div>
                <p className="eyebrow">The atlas</p><h2>{showFavorites ? "Your favorites" : "All countries"}</h2>
            </div>
            <p className="result-count">{loading ? "Loading..." : `${filteredCountries.length} places`}</p>
        </div>
        <div className="filter-row">
            <div className="region-tabs" role="group" aria-label="Filter by region">
                {regions.map((item) => <button className={region === item ? "selected" : ""} key={item} onClick={() => setRegion(item)}>{item}</button>)}
            </div>
            <button className="clear-button" onClick={() => { setSearch(""); setRegion("All regions"); setShowFavorites(false); }}>Reset filters</button>
        </div>
        {error ? 
        <div className="state-message">
            <strong>Something went wrong.</strong>
            <p>{error}</p>
            <button className="retry-button" onClick={() => window.location.reload()}>Try again</button>
        </div> : loading ? <LoadingGrid /> : filteredCountries.length === 0 ? 
        <div className="state-message">
            <strong>No places found.</strong>
            <p>Try another name or clear your filters.</p>
        </div> : 
        <div className="country-grid">
            {filteredCountries.map((country) => <CountryCard key={country.isoCode} country={country} favorite={favorites.includes(country.isoCode)} comparing={compare.some((item) => item.isoCode === country.isoCode)} onOpen={() => openCountry(country)} onFavorite={() => toggleFavorite(country.isoCode)} onCompare={() => toggleCompare(country)} />)}
        </div>}
      </section>

      {compare.length > 0 && <CompareBar compare={compare} onClear={() => setCompare([])} onOpen={() => openCountry(compare[0])} />}
      <HelpSection />
      {selected && <CountryModal country={selected} compare={compare} languages={languages} holidays={holidays} onClose={() => setSelected(null)} />}
    </main>
  );
}
