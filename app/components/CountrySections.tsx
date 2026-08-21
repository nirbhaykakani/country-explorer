import type { Country } from "./countryTypes";

export function LoadingGrid() {
  return <div className="country-grid">{Array.from({ length: 12 }, (_, index) => <div className="country-card skeleton" key={index} />)}</div>;
}

export function CompareBar({ compare, onClear, onOpen }: { compare: Country[]; onClear: () => void; onOpen: () => void }) {
  return (
    <aside className="compare-bar">
        <div>
            <span className="eyebrow">Compare tray</span>
            <strong>{compare.length} of 2 selected</strong>
        </div>
        <div className="compare-names">
            {compare.map((country) => <span key={country.isoCode}>{country.name || country.isoCode}</span>)}
        </div>{compare.length === 2 && <button className="compare-action" onClick={onOpen}>Compare now →</button>}
            <button className="clear-button" onClick={onClear}>Clear</button>
    </aside>);
}

const faqs = [
  ["How are countries sorted?", "Countries are shown alphabetically by their common name."],
  ["Where does the data come from?", "Country information is loaded live from countries.dev. Public holiday details come from Tallyfy."],
  ["Can I save countries?", "Tap the heart on a country card. Favorites stay in this browser."],
  ["How does compare work?", "Choose Compare on two cards to see their key facts side by side."],
];

export function HelpSection() {
  return (
    <section className="help-section" id="help">
      <p className="eyebrow">Need a bearing?</p>
      <h2>Frequently asked.</h2>
      <div className="faq-list">
        {faqs.map(([question, answer], index) => (
          <details key={question} open={index === 0}>
            <summary>
              {question}
              <span>+</span>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
