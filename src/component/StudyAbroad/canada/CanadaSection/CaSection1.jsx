import WhyStudyIcon from "../../WhyStudyIcon";
import { formatUniversityCountry, formatUniversityFees } from "../../universityCardDetails";
import React from "react";
import "./CaSection1.css";
import { useSiteContent } from "../../../../cms/SiteContent";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import CanadaCourse from "./CanadaCourse/CanadaCourse";
import StudyInfoPanels from "../../StudyInfoPanels";
const CaSection1 = () => {
  const { data, labels } = useSiteContent("study-canada");
  const Country = Array.isArray(data.country) ? data.country : [data.country];
  const Canada = data.universities;
  return (
    <>
      {/* UK hero section */}
      {Country.map((section, index) => (
        <div className="Ca-section" key={index}>
          <section className="Ca-country-hero">
            <div className="Ca-container">
              <h1>{section.name}</h1>
            </div>
          </section>
        </div>
      ))}

      {/* UK Overview Section */}
      {Country.map((section, index) => {
        return (
          <div className="Ca-overview" key={index}>
            <div className="Ca-overview-container">
              <div className="Ca-left-overview">
                <img src={section.image} alt={section.name} />
              </div>
              <div className="Ca-right-overview">
                <h1 className="Ca-right-overview-h1">
                  {labels.overview}{" "}
                  <span className="Ca-right-overview-h1-span">
                    {section.name}
                  </span>
                </h1>
                <p>{section.desc}</p>
              </div>
            </div>
          </div>
        );
      })}

      {/* UK- Why Study in UK Section */}
      {Country.map((section, index) => {
        return (
          <div className="Ca-why-study" key={index}>
            <div className="Ca-why-study-container">
              <div className="Ca-why-study-text">
                <h1 className="Ca-why-study-h1">
                  {labels.whyStudy}{" "}
                  <span className="Ca-why-study-h1-span">{section.name} ?</span>
                </h1>
                <div className="Ca-why-study-cards">
                  {section.whyStudyInCanada.map((item) => (
                    <div className="Ca-why-study-card" key={item.id}>
                      <WhyStudyIcon symbol={item.icon} />
                      <h3 className="Ca-why-study-card-h3">{item.title}</h3>
                      <p className="Ca-why-study-card-p">{item.description}</p>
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
        <h2 className="uni-h1">
          {labels.universityHeading} {Country[0]?.name}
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
          {Canada.map((uni, index) => (
            <SwiperSlide key={index}>
              <div className="uni-card">
                {/* Use first image if images is an array and normalize public path */}
                <img
                  src={
                    Array.isArray(uni.images)
                      ? uni.images[0].replace("./assets/Images", "/assets/Img").replace("./assets/", "/assets/")
                      : uni.images
                  }
                  alt={uni.name}
                  className="uni-card-img"
                />
                <div className="uni-card-body">
                  <h3>{uni.name}</h3>
                  <p>{formatUniversityCountry(uni.country)}</p>

                  <div className="uni-meta">
                    <span>
                      🎓 {Array.isArray(uni.type_of_course) ? uni.type_of_course.join(", ") : uni.type_of_course}
                    </span>
                    <span>💰 {formatUniversityFees(uni.fees_approx)}</span>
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

      <CanadaCourse />
      <StudyInfoPanels pageId="study-canada" />
    </>
  );
};

export default CaSection1;
