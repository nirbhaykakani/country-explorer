import type { Country } from "./countryTypes";

type CountryCardProps = {
  country: Country;
  favorite: boolean;
  comparing: boolean;
  onOpen: () => void;
  onFavorite: () => void;
  onCompare: () => void;
};

export default function CountryCard({ country, favorite, comparing, onOpen, onFavorite, onCompare }: CountryCardProps) {
  const name = country.name || country.isoCode;

  return (
    <article className="country-card" onClick={onOpen}>
      <div className="card-top">
        <span className="country-code">{country.isoCode}</span>
        <button className={`heart ${favorite ? "liked" : ""}`} aria-label={`${favorite ? "Remove" : "Add"} ${name} ${favorite ? "from" : "to"} favorites`} onClick={(event) => { event.stopPropagation(); onFavorite(); }}>{favorite ? "♥" : "♡"}</button>
      </div>
      <img src={country.flags?.png || `https://flagcdn.com/w320/${country.isoCode.toLowerCase()}.png`} alt={`${name} flag`} />
      <h3>{name}</h3>
      <p>{country.region || "Country"} <span>↗</span></p>
      <button className={`compare-button ${comparing ? "selected" : ""}`} onClick={(event) => { event.stopPropagation(); onCompare(); }}>{comparing ? "Added to compare" : "Compare"}</button>
    </article>
  );
}
