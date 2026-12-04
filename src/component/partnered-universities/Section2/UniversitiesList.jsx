import { useState } from "react";
import { Building2, Grid2X2, List, Search } from "lucide-react";
import "./UniversityList.css";

const pageSize = 12;
const countryLabels = { UK: "United Kingdom", USA: "United States", Europian: "Europe", European: "Europe" };

function countryLabel(country) {
  return countryLabels[country] || country;
}

function UniversityMark({ logo }) {
  const [failed, setFailed] = useState(false);
  const src = logo?.replace(/^(?:\.\.?\/)+/, "/");
  return (
    <div className="directory-logo">
      {src && !failed ? <img src={src} alt="" loading="lazy" onError={() => setFailed(true)} /> : <Building2 size={24} aria-hidden="true" />}
    </div>
  );
}

export default function UniversitiesList({ content }) {
  const universities = (content.universities || []).flat(Infinity).filter((uni) => uni?.name);
  const countries = [...new Set([...(content.countries || []), ...universities.map((uni) => uni.country)].filter(Boolean).map(countryLabel))];
  const [country, setCountry] = useState("");
  const [search, setSearch] = useState("");
  const [layout, setLayout] = useState("grid");
  const [limit, setLimit] = useState(pageSize);
  const activeCountry = countries.includes(country) ? country : "";
  const query = search.trim().toLowerCase();

  const results = universities.filter((uni) =>
    (!activeCountry || countryLabel(uni.country) === activeCountry) &&
    uni.name.toLowerCase().includes(query)
  );

  return (
    <section className="directory-results" id="university-directory-results" aria-labelledby="directory-title">
      <div className="directory-heading">
        <h2 id="directory-title">University directory</h2>
        <p role="status">{results.length} {results.length === 1 ? "university" : "universities"}</p>
      </div>
      <div className="directory-toolbar">
        <label className="directory-search">
          <Search size={19} aria-hidden="true" />
          <input type="search" aria-label="Search universities" placeholder={content.searchPlaceholder} value={search} onChange={(event) => { setSearch(event.target.value); setLimit(pageSize); }} />
        </label>
        <div className="directory-view" role="group" aria-label="Result layout">
          <button type="button" aria-pressed={layout === "grid"} onClick={() => setLayout("grid")}><Grid2X2 size={17} aria-hidden="true" /> Grid</button>
          <button type="button" aria-pressed={layout === "list"} onClick={() => setLayout("list")}><List size={17} aria-hidden="true" /> List</button>
        </div>
      </div>
      <div className="directory-countries" role="group" aria-label="Filter by destination">
        {["", ...countries].map((destination) => (
          <button type="button" key={destination} aria-pressed={activeCountry === destination} onClick={() => { setCountry(destination); setLimit(pageSize); }}>{destination || "All destinations"}</button>
        ))}
      </div>
      {results.length ? (
        <ul className={`directory-items directory-${layout}`}>
          {results.slice(0, limit).map((uni, index) => {
            const place = [...new Set([uni.city || uni.location, countryLabel(uni.country)].filter(Boolean))].join(" · ");
            const website = [uni.link, uni.website].find((url) => typeof url === "string" && /^https?:\/\//i.test(url));
            return (
              <li className="directory-card" key={`${uni.country}-${uni.name}-${index}`}>
                <UniversityMark logo={uni.logo} />
                <div className="directory-card-copy">
                  <h3>{uni.name}</h3>
                  {place && <p>{place}</p>}
                </div>
                {website && <a href={website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${uni.name} website`}>Visit website</a>}
              </li>
            );
          })}
        </ul>
      ) : <p className="directory-empty">No universities match your search.</p>}
      {limit < results.length && <button className="directory-load" type="button" onClick={() => setLimit((previous) => previous + pageSize)}>Load more universities</button>}
    </section>
  );
}
