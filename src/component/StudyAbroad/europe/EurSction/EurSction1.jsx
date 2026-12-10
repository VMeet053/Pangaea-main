import DestinationIntro from "../../DestinationIntro";
import UniversityCardMeta from "../../UniversityCardMeta";
import WhyStudyIcon from "../../WhyStudyIcon";
import React from "react";
import "./EurSection.css";
import { useSiteContent } from "../../../../cms/SiteContent";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import EuCourse from "./EuCourse/EuCourse";
import StudyInfoPanels from "../../StudyInfoPanels";
const EurSction1 = () => {
  const { data, labels } = useSiteContent("study-europe");
  const Country = Array.isArray(data.country) ? data.country : [data.country];
  const Europe = data.universities;
  return (
    <>
      {Country.map((country, index) => (
        <DestinationIntro key={index} country={country} overviewLabel={labels.overview} bannerImage="/assets/Img/Europe/Europe_hero.png" />
      ))}
      {Country.map((section, index) => {
        return (
          <div className="Eu-why-study" key={index}>
            <div className="Eu-why-study-container">
              <div className="Eu-why-study-text">
                <h1 className="Eu-why-study-h1">
                  {labels.whyStudy}{" "}
                  <span className="Eu-why-study-h1-span">{section.name} ?</span>
                </h1>
                <div className="Eu-why-study-cards">
                  {section.whyStudyInEurope.map((item) => (
                    <div className="Eu-why-study-card" key={item.id}>
                      <WhyStudyIcon symbol={item.icon} />
                      <h3 className="Eu-why-study-card-h3">{item.title}</h3>
                      <p className="Eu-why-study-card-p">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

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
          {Europe.map((uni, index) => (
            <SwiperSlide key={index}>
              <div className="uni-card">
                {/* Use first image if images is an array and normalize public path */}
                <img src={uni.images} alt={uni.name} className="uni-card-img" />
                <div className="uni-card-body">
                  <h3>{uni.name}</h3>
                  <p>{uni.country}</p>

                  <UniversityCardMeta type={uni.type_of_course} fees={uni.fees_approx} city={uni.city} />

                  <a href={uni.link}>
                    <button className="apply-btn-uni">{labels.viewDetails}</button>
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <EuCourse />
      <StudyInfoPanels pageId="study-europe" />
    </>
  );
};

export default EurSction1;
