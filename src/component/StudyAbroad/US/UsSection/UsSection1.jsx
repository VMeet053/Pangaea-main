import WhyStudyIcon from "../../WhyStudyIcon";
import { formatUniversityCountry, formatUniversityFees } from "../../universityCardDetails";
import React from "react";
import "./UsSection1.css";
import { useSiteContent } from "../../../../cms/SiteContent";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import UsCourse from "./UsCourse/UsCourse";
import StudyInfoPanels from "../../StudyInfoPanels";
const UsSection1 = () => {
  const { data, labels } = useSiteContent("study-united-states");
  const Country = Array.isArray(data.country) ? data.country : [data.country];
  const USAUniversity = data.universities;
  return (
    <>
      {/* Usa hero section */}
      {Country.map((section, index) => (
        <div className="Us-section" key={index}>
          <section className="Us-country-hero">
            <div className="Us-container">
              <h1>{section.name}</h1>
            </div>
          </section>
        </div>
      ))}

      {/* Usa Overview Section */}
      {Country.map((section, index) => {
        return (
          <div className="Us-overview" key={index}>
            <div className="Us-overview-container">
              <div className="Us-left-overview">
                <img src={section.image} alt={section.name} />
              </div>
              <div className="Us-right-overview">
                <h1 className="Us-right-overview-h1">
                  {labels.overview}{" "}
                  <span className="Us-right-overview-h1-span">
                    {section.name}
                  </span>
                </h1>
                <p>{section.overview}</p>
              </div>
            </div>
          </div>
        );
      })}

      {/* Usa- Why Study in Usa Section */}
      {Country.map((section, index) => {
        return (
          <div className="Us-why-study" key={index}>
            <div className="Us-why-study-container">
              <div className="Us-why-study-text">
                <h1 className="Us-why-study-h1">
                  {labels.whyStudy}{" "}
                  <span className="Us-why-study-h1-span">{section.name} ?</span>
                </h1>
                <div className="Us-why-study-cards">
                  {section.whyStudyInUSA.map((item) => (
                    <div className="Us-why-study-card" key={item.id}>
                      <WhyStudyIcon symbol={item.icon} />
                      <h3 className="Us-why-study-card-h3">{item.title}</h3>
                      <p className="Us-why-study-card-p">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Usa Universities Section */}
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
          {USAUniversity.map((uni, index) => (
            <SwiperSlide key={index}>
              <div className="uni-card">
                {/* Use first image if images is an array and normalize public path */}
                <img src={uni.images} alt={uni.name} className="uni-card-img" />
                <div className="uni-card-body">
                  <h3>{uni.name}</h3>
                  <p>{formatUniversityCountry(uni.country)}</p>

                  <div className="uni-meta">
                    <span>
                      🎓{" "}
                      {Array.isArray(uni.type_of_course)
                        ? uni.type_of_course.join(", ")
                        : uni.type_of_course}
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
      <UsCourse />
      <StudyInfoPanels pageId="study-united-states" />
    </>
  );
};

export default UsSection1;
