import type { Country, Holiday, Language } from "./countryTypes";

function CountryFact({ label, value }: { label: string; value: string }) {
  return (<div className="country-fact">
    <span>{label}</span>
    <strong>{value || "Not listed"}</strong>
    </div>);
}

export default function CountryModal({ country, compare, languages, holidays, onClose }: { country: Country; compare: Country[]; languages: Language[]; holidays: Record<string, Holiday[]>; onClose: () => void }) {
  const displayed = compare.length === 2 ? compare : [country];

  return (
  <div className="modal-backdrop" role="presentation" onClick={onClose}>
    <section className={`modal ${displayed.length === 2 ? "comparison-modal" : ""}`} role="dialog" aria-modal="true" aria-labelledby="country-title" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" aria-label="Close country details" onClick={onClose}>×</button>
        <div className="modal-heading">
            <span className="country-code">{displayed.length === 2 ? "SIDE BY SIDE" : country.isoCode}</span>
            <h2 id="country-title">{displayed.length === 2 ? "A closer look" : country.name?.[0]?.text}</h2>
        </div>
        <div className="detail-columns">
            {displayed.map((item) => { 
                const name = item.name?.[0]?.text ?? item.isoCode; 
                const officialLanguages = item.officialLanguages?.map((code) => languages.find((language) => language.isoCode === code)?.name?.
                [0]?.text).filter(Boolean).join(", "); 
                const countryHolidays = holidays[item.isoCode] ?? [];
                return (
                <div className="country-profile" key={item.isoCode}>
                    <img className="modal-flag" src={`https://flagcdn.com/w640/${item.isoCode.toLowerCase()}.png`} alt={`${name} flag`} />
                    <h3>{name}</h3>
                    <CountryFact label="Region" value={item.region || "Not listed"} />
                    <CountryFact label="Languages" value={officialLanguages || "Not listed"} />
                    <div className="country-fact"><span>Public holidays</span></div>
                    {countryHolidays.length ? 
                    <ul className="holiday-list">
                        {countryHolidays.map((holiday, index) => 
                        <li key={`${holiday.startDate}-${index}`}>
                            <span>{new Date(holiday.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}:</span>
                            {holiday.name?.[0]?.text || "Public holiday"}
                        </li>)}
                    </ul> : <p>No holidays found.</p>}
                </div>); 
            })}
        </div>
    </section>
</div>);
}
