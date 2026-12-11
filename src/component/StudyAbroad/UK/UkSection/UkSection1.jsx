import DestinationIntro from "../../DestinationIntro";
import UniversityCardMeta from "../../UniversityCardMeta";
import WhyStudyIcon from "../../WhyStudyIcon";
import { formatUniversityCountry } from "../../universityCardDetails";
import React from "react";
import "./UkSection1.css";
import { useSiteContent } from "../../../../cms/SiteContent";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import UKCourse from "./sections/Uk_Course/UKCourse";
import StudyInfoPanels from "../../StudyInfoPanels";

// import "./UniversitySwiper.css";
const UkSection1 = () => {
  const { data, labels } = useSiteContent("study-uk");
  const Country = Array.isArray(data.country) ? data.country : [data.country];
  const UkUniversity = data.universities;
  return (
    <>
      {Country.map((country, index) => (
        <DestinationIntro key={index} country={country} overviewLabel={labels.overview} data={data} />
      ))}
      {Country.map((section, index) => {
        return (
          <div className="uk-why-study" key={index}>
            <div className="why-study-container">
              <div className="why-study-text">
                <h1 className="why-study-h1">
                  {labels.whyStudy}{" "}
                  <span className="why-study-h1-span">{section.name} ?</span>
                </h1>
                <div className="why-study-cards">
                  {section.whyStudyInUk.map((item) => (
                    <div className="why-study-card" key={item.id}>
                      <WhyStudyIcon symbol={item.icon} />
                      <h3 className="why-study-card-h3">{item.title}</h3>
                      <p className="why-study-card-p">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* University Swiper */}
      <section className="uni-swiper-section" id="destination-universities">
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
          {UkUniversity.map((uni, index) => (
            <SwiperSlide key={index}>
              <div className="uni-card">
                <img src={uni.image} alt={uni.name} className="uni-card-img" />
                <div className="uni-card-body">
                  <h3>{uni.name}</h3>
                  <p>{formatUniversityCountry(uni.country)}</p>

                  <UniversityCardMeta type={uni.type} fees={uni.fees} city={uni.city} />

                  <a href={uni.link}>
                    <button className="apply-btn-uni">{labels.viewDetails}</button>
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <UKCourse/>
      <StudyInfoPanels pageId="study-uk" />
    </>
  );
};

export default UkSection1;
