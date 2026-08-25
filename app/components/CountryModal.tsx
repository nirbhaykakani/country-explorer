import type { Country, Holiday } from "./countryTypes";

function CountryFact({ label, value }: { label: string; value: string }) {
  return (<div className="country-fact">
    <span>{label}</span>
    <strong>{value || "Not listed"}</strong>
    </div>);
}

export default function CountryModal({ country, compare, holidays, onClose }: { country: Country; compare: Country[]; holidays: Record<string, Holiday[]>; onClose: () => void }) {
  const displayed = compare.length === 2 ? compare : [country];

  return (
  <div className="modal-backdrop" role="presentation" onClick={onClose}>
    <section className={`modal ${displayed.length === 2 ? "comparison-modal" : ""}`} role="dialog" aria-modal="true" aria-labelledby="country-title" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" aria-label="Close country details" onClick={onClose}>×</button>
        <div className="modal-heading">
            <span className="country-code">{displayed.length === 2 ? "SIDE BY SIDE" : country.isoCode}</span>
            <h2 id="country-title">{displayed.length === 2 ? "A closer look" : country.name}</h2>
        </div>
        <div className={`detail-columns ${displayed.length === 2 ? "comparison-columns" : "single-column"}`}>
            {displayed.map((item) => { 
                const name = item.name || item.isoCode;
                const officialLanguages = item.languages?.map((language) => language.name).filter(Boolean).join(", ");
                const population = item.population?.toLocaleString("en-US");
                const currencies = item.currencies?.map((currency) => `${currency.name} (${currency.code}${currency.symbol ? `, ${currency.symbol}` : ""})`).join(", ");
                const countryHolidays = holidays[item.isoCode] ?? [];
                return (
                <div className="country-profile" key={item.isoCode}>
                    <img className="modal-flag" src={item.flags?.png || `https://flagcdn.com/w640/${item.isoCode.toLowerCase()}.png`} alt={`${name} flag`} />
                    <h3>{name}</h3>
                    <CountryFact label="Region" value={item.region || "Not listed"} />
                    <CountryFact label="Capital" value={item.capital || "Not listed"} />
                    <CountryFact label="Population" value={population || "Not listed"} />
                    <CountryFact label="Currency" value={currencies || "Not listed"} />
                    <CountryFact label="Languages" value={officialLanguages || "Not listed"} />
                    <div className="country-fact"><span>Public holidays</span></div>
                    {countryHolidays.length ? 
                    <ul className="holiday-list">
                        {countryHolidays.map((holiday, index) => 
                        <li key={`${holiday.startDate}-${index}`}>
                            <span>{new Date(holiday.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}:</span>
                            {holiday.name || "Public holiday"}
                        </li>)}
                    </ul> : <p>No holidays found.</p>}
                </div>); 
            })}
        </div>
    </section>
</div>);
}
