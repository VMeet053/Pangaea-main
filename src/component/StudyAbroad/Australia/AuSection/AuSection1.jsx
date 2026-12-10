import WhyStudyIcon from "../../WhyStudyIcon";
import { formatUniversityCountry, formatUniversityFees } from "../../universityCardDetails";
import React from "react";
import "./AuSection1.css";
import { useSiteContent } from "../../../../cms/SiteContent";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import AuCourse from "./AuCourse/AuCourse";
import StudyInfoPanels from "../../StudyInfoPanels";
const AuSection1 = () => {
  const { data, labels } = useSiteContent("study-australia");
  const AuCountry = Array.isArray(data.country) ? data.country : [data.country];
  const AuUniversity = data.universities;
  return (
    <>


      {/* Australia hero section */}
      {AuCountry.map((section, index) => (
        <div className="Au-section" key={index}>
          <section className="Au-country-hero">
            <div className="Au-container">
              <h1>{section.name}</h1>
              {/* <p>{section.overview}</p> */}
            </div>
          </section>
        </div>
      ))}

      {/* Australia Overview Section */}
      {AuCountry.map((section, index) => {
        return (
          <div className="Au-overview" key={index}>
            <div className="Au-overview-container">
              <div className="Au-left-overview">
                <img src={section.image} alt={section.name} />
              </div>
              <div className="Au-right-overview">
                <h1 className="Au-why-study-h1">
                  {labels.overview}{" "}
                  <span className="Au-right-overview-h1-span">
                    {section.name}
                  </span>
                </h1>
                <p>{section.overview}</p>
              </div>
            </div>
          </div>
        );
      })}

      {/* Australia- Why Study in Australia Section */}
      {AuCountry.map((section, index) => {
        return (
          <div className="Au-why-study" key={index}>
            <div className="Au-why-study-container">
              <div className="Au-why-study-text">
                <h1 className="Au-why-study-h1">
                    {labels.whyStudy}{" "}
                  <span className="Au-why-study-h1-span">{section.name} ?</span>
                </h1>
                <div className="Au-why-study-cards">
                  {section.whyStudyInAustralia.map((item) => (
                    <div className="Au-why-study-card" key={item.id}>
                      <WhyStudyIcon symbol={item.icon} />
                      <h3 className="Au-why-study-card-h3">{item.title}</h3>
                      <p className="Au-why-study-card-p">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* University Swiper */}
      <section className="uni-swiper-section">
        <h2 className="Au-why-study-h1">
          {labels.universityHeading} {AuCountry[0]?.name}
        </h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={3}
          navigation={true}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3500 }}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
        >
          {AuUniversity.map((uni, index) => (
            <SwiperSlide key={index}>
              <div className="uni-card">
                <img src={uni.images} alt={uni.name} className="uni-card-img" />
                <div className="uni-card-body">
                  <h3>{uni.name}</h3>
                  <p>{formatUniversityCountry(uni.country)}</p>

                  <div className="uni-meta">
                    <span>🎓 {uni.type}</span>
                    <span>💰 {formatUniversityFees(uni.approxFees)}</span>
                    <span>🗼 {uni.city}</span>

                    {/* <span>🏆 Rank #{uni.ranking}</span> */}
                  </div>

                  <a href={uni.link}>
                    <button className="apply-btn-uni">{labels.viewDetails}</button>
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>


      <AuCourse />
      <StudyInfoPanels pageId="study-australia" />
    </>
  );
};

export default AuSection1;
