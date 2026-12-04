import React from "react";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

import "./OurPartners.css";

import { useSiteContent } from "../../../../cms/SiteContent";

const OurPartners = () => {
  const navigate = useNavigate();
  const { partners } = useSiteContent("home");

  const logos = [...partners.logos, ...partners.logos];
  const canLoop = logos.length > 5;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <section className="partners">
      <div className="partners-layout"><div className="partners-intro"><h2 className="partner-h1">{partners.title}</h2>      <div className="view-more-container">
        <button
          className="view-more-btn"
          onClick={() => navigate("/partnered-universities")}
        >
          {partners.buttonLabel}
        </button>
      </div></div>

      <div className="partners-card">
        <Swiper
          slidesPerView={2}
          spaceBetween={20}
          loop={canLoop}
          speed={reducedMotion ? 0 : 3200}
          autoplay={canLoop && !reducedMotion ? {
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          } : false}
          modules={[Autoplay]}
          className="partners-swiper"
          breakpoints={{
            480: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 40,
            },
          }}
        >
          {logos.map((logo, index) => (
            <SwiperSlide key={`${logo}-${index}`} aria-hidden={index >= partners.logos.length || undefined}>
              <div className="avatar-col">
                <div className="avatar">
                  <img src={logo} alt={logo.split("/").pop().replace(/\.[^.]+$/, "").replace(/[_-]/g, " ")} />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>


      </div>
    </section>
  );
};

export default OurPartners;




