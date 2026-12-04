import React from "react";
import "./Hero.css";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import { useSiteContent } from "../../../../cms/SiteContent";

const Hero = () => {
  const { hero } = useSiteContent("home");
  return (
    <div className="hero-main">
      <section className="hero">
        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          loop={true}
          speed={1000}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          className="hero-swiper"
        >
          {hero.slides.map((slide, index) => (
            <SwiperSlide key={`${slide.title}-${index}`}>
              <div className="hero-container">
                <div className="left-hero">
                  <h1 style={{ whiteSpace: "pre-line" }}>{slide.title}</h1>
                  <p style={{ whiteSpace: "pre-line" }}>{slide.description}</p>
                </div>
                <div className="right-hero">
                  <img src={slide.image} alt={slide.imageAlt || ""} loading="lazy" />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </div>
  );
};

export default Hero;
