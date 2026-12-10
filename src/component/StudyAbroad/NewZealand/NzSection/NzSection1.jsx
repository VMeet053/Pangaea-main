import DestinationIntro from "../../DestinationIntro";
import UniversityCardMeta from "../../UniversityCardMeta";
import WhyStudyIcon from "../../WhyStudyIcon";
import { formatUniversityCountry } from "../../universityCardDetails";
import React from "react";
import { useSiteContent } from "../../../../cms/SiteContent";
import "./NzSection1.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import NzCourse from "./NzCourse/NzCourse";
import StudyInfoPanels from "../../StudyInfoPanels";


const NzSection1 = () => {
  const { data, labels } = useSiteContent("study-new-zealand");
  const Country = Array.isArray(data.country) ? data.country : [data.country];
  const NzUniversity = data.universities;
  return (
    <>
      {Country.map((country, index) => (
        <DestinationIntro key={index} country={country} overviewLabel={labels.overview} bannerImage="/assets/Img/NewZealand/NewZealand.jpg" />
      ))}
      {Country.map((section, index) => {
        return (
          <div className="Nz-why-study" key={index}>
            <div className="Nz-why-study-container">
              <div className="Nz-why-study-text">
                <h1 className="Nz-why-study-h1">
                  {labels.whyStudy}{" "}
                  <span className="Nz-why-study-h1-span">{section.name} ?</span>
                </h1>
                <div className="Nz-why-study-cards">
                  {section.whyStudyInNewZealand.map((item) => (
                    <div className="Nz-why-study-card" key={item.id}>
                      <WhyStudyIcon symbol={item.icon} />
                      <h3 className="Nz-why-study-card-h3">{item.title}</h3>
                      <p className="Nz-why-study-card-p">{item.description}</p>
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
        <h2 className="Nz-why-study-h1">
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
          {NzUniversity.map((uni, index) => (
            <SwiperSlide key={index}>
              <div className="uni-card">
                <img src={uni.images} alt={uni.name} className="uni-card-img" />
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


      <NzCourse />
      <StudyInfoPanels pageId="study-new-zealand" />

    </>
  );
};

export default NzSection1;
