import { useId } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, GraduationCap, MessageCircleQuestion } from "lucide-react";
import { Link } from "react-router-dom";
import { useSiteContent } from "../../cms/SiteContent";

export default function DestinationIntro({ country, overviewLabel, data }) {
  const overviewId = useId();
  const { header } = useSiteContent("site");
  const shortcuts = [
    { id: "destination-universities", label: "Universities", icon: GraduationCap, available: data.universities.length > 0 },
    { id: "destination-courses", label: "Courses", icon: BookOpen, available: data.courses.length > 0 },
    { id: "destination-faq", label: "FAQs", icon: MessageCircleQuestion, available: Boolean(data.faqs?.faqs?.length) },
  ].filter(({ available }) => available);
  return (
    <div className="destination-intro">
      <header className="destination-banner">
        <div className="destination-banner-copy">
          <h1><span>Study in</span>{country.name}</h1>
          <div className="destination-banner-actions">
            <Link to="/free-counselling">{header.consultationLabel} <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <a href={"#" + overviewId}>Overview <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="destination-banner-media">
          <img src={data.bannerImage} alt="" fetchPriority="high" />
        </div>
      </header>
      <section className="destination-overview" aria-labelledby={overviewId}>
        <div className="destination-overview-copy">
          <h2 id={overviewId}>{overviewLabel} {country.name}</h2>
          <p>{country.overview ?? country.desc}</p>
          {shortcuts.length > 0 && (
            <nav className="destination-shortcuts" aria-label="Explore this destination">
              {shortcuts.map(({ id, label, icon: Icon }) => (
                <a key={id} href={"#" + id}>
                  <Icon size={18} aria-hidden="true" />{label}<ArrowRight size={15} aria-hidden="true" />
                </a>
              ))}
            </nav>
          )}
        </div>
        <img className="destination-overview-photo" src={country.image} alt={country.name} decoding="async" />
      </section>
    </div>
  );
}
