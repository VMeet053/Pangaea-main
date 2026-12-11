import { useId } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useSiteContent } from "../../cms/SiteContent";

export default function DestinationIntro({ country, overviewLabel, bannerImage }) {
  const overviewId = useId();
  const { header } = useSiteContent("site");
  return (
    <div className="destination-intro">
      <header className="destination-banner">
        <img src={bannerImage} alt="" fetchPriority="high" />
        <div className="destination-banner-copy">
          <h1>{country.name}</h1>
          <div className="destination-banner-actions">
            <Link to="/free-counselling">{header.consultationLabel} <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <a href={"#" + overviewId}>{overviewLabel} {country.name} <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
        </div>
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
