import { useId } from "react";

export default function DestinationIntro({ country, overviewLabel, bannerImage }) {
  const overviewId = useId();
  return (
    <div className="destination-intro">
      <header className="destination-banner">
        <img src={bannerImage} alt="" fetchPriority="high" />
        <h1>{country.name}</h1>
      </header>
      <section className="destination-overview" aria-labelledby={overviewId}>
        <img className="destination-overview-photo" src={country.image} alt={country.name} decoding="async" />
        <div className="destination-overview-copy">
          <h2 id={overviewId}>{overviewLabel} {country.name}</h2>
          <p>{country.overview ?? country.desc}</p>
        </div>
      </section>
    </div>
  );
}
