import { useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Landmark } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import UniversityCardMeta from "./UniversityCardMeta";
import { formatUniversityCountry } from "./universityCardDetails";

function assetUrl(value) {
  const url = Array.isArray(value) ? value[0] : value;
  return url?.replace(/^(?:\.{1,2}\/)+\/*assets\//, "/assets/").replace(/^\/assets\/Images\//, "/assets/Img/");
}

function CampusPhoto({ university, priority }) {
  const photo = assetUrl(university.images ?? university.image);
  const logo = assetUrl(university.logo);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  return (
    <div className="destination-university-photo">
      {photo && !photoFailed ? (
        <img key="photo" src={photo} alt="" loading={priority ? "eager" : "lazy"} decoding="async" onError={() => setPhotoFailed(true)} />
      ) : logo && !logoFailed ? (
        <img key="logo" className="destination-university-logo" src={logo} alt="" onError={() => setLogoFailed(true)} />
      ) : <Landmark size={84} aria-hidden="true" />}
    </div>
  );
}

export default function DestinationUniversities({ universities, country, labels }) {
  const headingId = useId();
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  if (!universities.length) return null;

  return (
    <section id="destination-universities" className="destination-universities" aria-labelledby={headingId}>
      <header className="destination-universities-header">
        <h2 id={headingId}>{labels.universityHeading} {country}</h2>
        {universities.length > 1 && (
          <div className="destination-universities-controls" role="group" aria-label="University navigation">
            <button type="button" aria-label="Previous university" onClick={() => swiperRef.current?.slidePrev()}><ArrowLeft size={19} aria-hidden="true" /></button>
            <span role="status">{Math.min(activeIndex + 1, universities.length)} / {universities.length}</span>
            <button type="button" aria-label="Next university" onClick={() => swiperRef.current?.slideNext()}><ArrowRight size={19} aria-hidden="true" /></button>
          </div>
        )}
      </header>
      <Swiper
        slidesPerView={1} rewind spaceBetween={16} watchOverflow
        onSwiper={(swiper) => { swiperRef.current = swiper; }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
      >
        {universities.map((university, index) => (
          <SwiperSlide key={university.id || university.name || index}>
            {({ isActive }) => (
              <article className="destination-university-profile" aria-hidden={!isActive}>
                <CampusPhoto key={university.image ?? university.images} university={university} priority={index === 0} />
                <div className="destination-university-details">
                  <h3>{university.name}</h3>
                  <p>{formatUniversityCountry(university.country)}</p>
                  <UniversityCardMeta
                    type={university.type ?? university.type_of_course}
                    fees={university.approxFees ?? university.fees ?? university.fees_approx}
                    city={university.city}
                  />
                  {university.link && (
                    <a className="destination-university-link" href={university.link} tabIndex={isActive ? undefined : -1}>
                      {labels.viewDetails} <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
