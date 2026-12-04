import { useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useSiteContent } from "../../../../cms/SiteContent";
import "./PopularStudy.css";

const photos = {
  "/study/australia": "Australia.jpg",
  "/study/new-zealand": "NewZealand.jpg",
  "/study/uk": "UK.jpg",
  "/study/europe": "Europe.jpg",
  "/study/canada": "Canada.jpg",
  "/study/united-states": "USA/USA_hero.jpg",
};

export default function PopularStudy() {
  const { destinations } = useSiteContent("home");

  const track = useRef(null);


  useEffect(() => {

    const row = track.current;
    const timer = window.setInterval(() => {
      if (document.hidden || row.matches(":hover, :focus-within") ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const [first, second] = row.children;
      const end = row.scrollWidth - row.clientWidth;
      if (!second || end <= 0) return;
      const next = row.scrollLeft >= end - 2 ? 0 : row.scrollLeft + second.offsetLeft - first.offsetLeft;
      row.scrollTo({ left: next, behavior: "smooth" });
    }, 3500);

    return () => window.clearInterval(timer);
  }, []);

  function slide(direction) {
    const row = track.current;
    const cards = row.children;
    if (cards.length < 2) return;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: direction * step, behavior: reducedMotion ? "instant" : "smooth" });
  }

  return (
    <section id="study-destinations" className="popular-study" aria-labelledby="study-destinations-title">
      <div className="popular-study-inner">
        <h2 id="study-destinations-title">{destinations.title}</h2>
        <div className="popular-study-controls">
          <button type="button" aria-label="Previous destination" onClick={() => slide(-1)}><ChevronLeft /></button>
          <button type="button" aria-label="Next destination" onClick={() => slide(1)}><ChevronRight /></button>
        </div>
        <div className="popular-study-grid" ref={track}>
          {destinations.items.map((dest, index) => (
            <Link key={dest.link} to={dest.link} className="popular-study-card" data-home-enter style={{ "--home-delay": `${(index % 3) * 75}ms` }}>
              <div className="popular-study-media">
                <img className="popular-study-photo" src={photos[dest.link] ? `/assets/Img/${photos[dest.link]}` : dest.image} alt="" loading="lazy" />
                {photos[dest.link] && <img className="popular-study-flag" src={dest.image} alt="" loading="lazy" />}
              </div>
              <div className="popular-study-details">
                <h3>{dest.country}</h3>
                <p>{dest.description}</p>
                <span>{destinations.buttonLabel} <ArrowRight size={17} aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}




