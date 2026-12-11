import BackgroundGlobe from "./BackgroundGlobe";
import StudyIconScatter from "./StudyIconScatter";
import TrendingCourses from "../TrendingCourses/TrendingCourses";
import DreamDestination from "./HomeBody/Section6/DreamDestination";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, FileCheck2, GraduationCap, Headphones } from "lucide-react";
import { useSiteContent } from "../../cms/SiteContent";
import { CMS_DEFAULTS } from "../../cms/registry";
import OurPartners from "./HomeBody/Section5/OurPartners";
import PopularStudy from "./HomeBody/Section7/PopularStudy";
import Blogs from "../Blogs/Blogs";
import FormCounsalting from "../freecounselling/FormCounsalting";
import "../freecounselling/FreeCounselling.css";
import "./AgencyHome.css";
import "./HomeMotion.css";

const steps = [
  ["Discuss your study plans", "Tell us about your education, budget and preferred intake."],
  ["Shortlist courses and universities", "Compare destinations and choose where to apply."],
  ["Prepare your applications", "Get help organising your admission and student visa documents."],
];

const services = [
  { icon: GraduationCap, to: "/partnered-universities", title: "University admissions", copy: "Explore universities and compare your study options." },
  { icon: FileCheck2, to: "/contact", title: "Student visa support", copy: "Speak with the team about your application documents." },
  { icon: Headphones, to: "/pte", title: "PTE preparation", copy: "Find out about preparation for the PTE Academic test." },
];

const sampleReviews = [
  { destination: "University shortlisting", quote: "The consultation helped me compare courses by tuition, intake and location. I left with a shortlist I could discuss with my family." },
  { destination: "Application preparation", quote: "Having a checklist made it easier to organise my transcripts and track which documents I still needed." },
  { destination: "Student visa guidance", quote: "We went through the documents I had and the questions I needed to follow up on before taking the next step." },
];
const bannerImages = {
  "/assets/Img/Australia.jpg": "australia",
  "/assets/Img/NewZealand/NewZealand.jpg": "new-zealand",
  "/assets/Img/uk-hero.jpg": "uk",
  "/assets/Img/Europe/Europe_hero.png": "europe",
  "/assets/Img/canada/canadaCountry.jpg": "canada",
  "/assets/Img/USA/USA_hero.jpg": "usa",
};

function bannerSource(image) {
  const path = image?.includes("/") ? image : `/assets/Img/${image}`;
  const optimized = bannerImages[path];
  return optimized ? `/assets/Img/home-banner/${optimized}.webp` : path;
}

export default function Body() {
  const [active, setActive] = useState(0);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const { hero, studentReviews } = useSiteContent("home");
  const { header } = useSiteContent("site");
  const slides = useMemo(() => {
    const destinations = header.destinations.filter(({ path }) => hero.destinationSlides[path.split("/").filter(Boolean).at(-1)]);
    return (destinations.length ? destinations : CMS_DEFAULTS.site.header.destinations).map(({ path }) => {
      const slide = hero.destinationSlides[path.split("/").filter(Boolean).at(-1)];
      return { ...slide, path, image: bannerSource(slide.image) };
    });
  }, [header.destinations, hero.destinationSlides]);
  const slideCount = slides.length;
  const requestedSlide = slides[active % slideCount];
  const [displayedSlide, setDisplayedSlide] = useState(requestedSlide);
  const slide = requestedSlide.image === displayedSlide.image ? requestedSlide : displayedSlide;

  useEffect(() => {
    const preload = () => slides.slice(1).forEach(({ image: src }) => {
      const image = new Image();
      image.fetchPriority = "low";
      image.src = src;
    });
    // Give the first slide and the rest of the page a head start.
    const timer = window.setTimeout(preload, 600);
    return () => window.clearTimeout(timer);
  }, [slides]);

  useEffect(() => {
    if (requestedSlide.image === displayedSlide.image) return;
    let current = true;
    const image = new Image();
    image.fetchPriority = "high";
    image.src = requestedSlide.image;
    image.decode().then(() => {
      if (current) setDisplayedSlide(requestedSlide);
    }).catch(() => {
      // Keep the current slide visible if a CMS image fails to load.
    });
    return () => { current = false; };
  }, [requestedSlide, displayedSlide.image]);

  useEffect(() => {
    if (slideCount < 2) return;
    const autoplay = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const timer = window.setInterval(() => {
      if (autoplay.matches && !document.hidden) {
        setActive((index) => (index + 1) % slideCount);
      }
    }, 6000);
    return () => window.clearInterval(timer);
  }, [active, slideCount]);

  const hasPublishedReviews = studentReviews.items.length > 0;
  const reviews = hasPublishedReviews ? studentReviews.items : sampleReviews;
  const [centerReview, setCenterReview] = useState(0);
  const currentReview = centerReview % reviews.length;
  const reviewSection = useRef(null);
  const home = useRef(null);

  useEffect(() => {
    const page = home.current;
    const motion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const cards = ".agency-overview > article, .agency-overview > div, .agency-service-grid > a, .popular-study-card, .home-blogs .blog-card, .agency-faq-tile, .dream-numbered-steps li";
    let currentCard = null;

    function resetTilt() {
      if (!currentCard) return;
      currentCard.classList.remove("home-depth-active");
      currentCard.style.removeProperty("--tilt-x");
      currentCard.style.removeProperty("--tilt-y");
      currentCard = null;
    }

    function tilt(event) {
      if (!motion.matches || event.pointerType !== "mouse") return;
      const card = event.target.closest(cards);
      if (card !== currentCard) resetTilt();
      if (!card) return;
      currentCard = card;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      card.style.setProperty("--tilt-x", `${-y * 9}deg`);
      card.style.setProperty("--tilt-y", `${x * 9}deg`);
      card.classList.add("home-depth-active");
    }

    page.addEventListener("pointermove", tilt, { passive: true });
    page.addEventListener("pointerleave", resetTilt);
    motion.addEventListener("change", resetTilt);
    return () => {
      page.removeEventListener("pointermove", tilt);
      page.removeEventListener("pointerleave", resetTilt);
      motion.removeEventListener("change", resetTilt);
      resetTilt();
    };
  }, []);

  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const groups = home.current.querySelectorAll(
      ".agency-overview, .agency-service-panel, .popular-study-inner, .partners-layout, .agency-reviews .agency-inner, .home-blogs .home-blog-slider, .agency-faq-grid, .home-consultation-layout"
    );
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("home-revealed");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -35px 0px" });

    groups.forEach((group) => observer.observe(group));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = reviewSection.current;
    if (!section || reviews.length < 2 || !window.IntersectionObserver) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(section);
    const timer = window.setInterval(() => {
      if (!visible || document.hidden || reducedMotion.matches || section.matches(":hover, :focus-within")) return;
      setCenterReview((index) => (index + 1) % reviews.length);
    }, 5000);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [reviews.length, centerReview]);
  const { phones } = useSiteContent("contact");
  const phone = phones.split("\n")[0].trim();

  function changeSlide(direction) {
    setActive((index) => (index + direction + slideCount) % slideCount);
  }

  return (
    <main ref={home} className="agency-home home-motion">
      <div className="home-globe-layer" aria-hidden="true">
        <BackgroundGlobe />
      </div>
      <StudyIconScatter />
      <section className="agency-hero" aria-label="Study abroad highlights">
        <img key={slide.image} className="agency-cover" src={slide.image} alt="" fetchPriority="high" />
        <div className="agency-inner agency-banner-copy">
          <h1 key={slide.path + "-title"}>{slide.title}</h1>
          <p key={slide.path + "-description"}>{slide.description}</p>
          <a className="agency-primary" href="#free-counselling">Book a free consultation <ArrowRight size={18} /></a>
        </div>
        {slideCount > 1 && (
          <div className="agency-slide-controls" role="group" aria-label="Banner navigation">
            <button type="button" aria-label="Previous slide" onClick={() => changeSlide(-1)}><ChevronLeft size={21} aria-hidden="true" /></button>
            <button type="button" aria-label="Next slide" onClick={() => changeSlide(1)}><ChevronRight size={21} aria-hidden="true" /></button>
          </div>
        )}
      </section>

      <section id="about-pangaea" className="agency-inner agency-overview">
        <article>
          <h2>About Pangaea Pathways</h2>
          <p>We help students explore international education, shortlist universities and prepare their applications. Speak with a counsellor about study options that fit your qualifications and preferred intake.</p>
          <img className="agency-overview-photo" src="/assets/Img/study-passport.svg" alt="Illustrated passport and study plan" loading="lazy" />
          <Link to="/about-us" className="agency-link">Meet Pangaea Pathways <ArrowRight size={16} /></Link>
        </article>
        <div>
          <h2>How we help you apply</h2>
          <ol className="agency-steps">
            {steps.map(([title, copy], index) => (
              <li key={title}><span aria-hidden="true">{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="agency-services">
        <div className="agency-inner agency-service-panel"><div className="agency-service-intro"><h2>Our services</h2><a href="#free-counselling">Book a consultation <ArrowRight size={15} /></a></div>
          <div className="agency-service-grid">
            {services.map(({ icon: Icon, to, title, copy }) => (
              <Link key={to} to={to}><Icon size={24} aria-hidden="true" /><h3>{title}</h3><p>{copy}</p><span className="agency-link">Learn more <ArrowRight size={16} /></span></Link>
            ))}
          </div>
        </div>
      </section>

      <DreamDestination />
      <PopularStudy />
      <TrendingCourses />
      <OurPartners />
      <section ref={reviewSection} id="student-reviews" className="agency-services agency-reviews" aria-labelledby="student-reviews-title">
        <div className="agency-inner">
          <h2 id="student-reviews-title">Student reviews</h2>
          {!hasPublishedReviews && <p className="agency-review-preview-label">Illustrative examples of student feedback.</p>}
          <div className="review-arc">
            {(reviews.length > 2 ? [-1, 0, 1] : reviews.length === 2 ? [0, 1] : [0]).map((offset) => {
              const index = (currentReview + offset + reviews.length) % reviews.length;
              const { name, destination, quote } = reviews[index];
              return (
                <figure key={index} className={`review-arc-card review-arc-card-${offset + 1}`}>
                  <span className="agency-review-mark" aria-hidden="true">&ldquo;</span>
                  <blockquote>{quote}</blockquote>
                  <figcaption>{name || destination}{!hasPublishedReviews && <small>Sample review</small>}</figcaption>
                </figure>
              );
            })}
          </div>
          {reviews.length > 1 && (
            <div className="review-arc-controls" aria-label="Review navigation">
              <button type="button" aria-label="Previous review" onClick={() => setCenterReview((currentReview + reviews.length - 1) % reviews.length)}><ChevronLeft size={19} /></button>
              <span>{currentReview + 1} / {reviews.length}</span>
              <button type="button" aria-label="Next review" onClick={() => setCenterReview((currentReview + 1) % reviews.length)}><ChevronRight size={19} /></button>
            </div>
          )}
          {studentReviews.publicUrl && <a className="agency-link" href={studentReviews.publicUrl}>Read more reviews <ArrowRight size={16} /></a>}
        </div>
      </section>

      <Blogs isHome />

      <section id="home-faq" className="agency-inner agency-faq" aria-labelledby="home-faq-title">
        <h2 id="home-faq-title">Frequently asked questions</h2>
        <div className="agency-faq-grid">
          {[
            ["What can Pangaea help me with?", "We help you explore courses, compare universities and prepare your application documents.", "student.jpg"],
            ["Which study destinations can I explore?", "We cover Australia, New Zealand, the United Kingdom, Europe, Canada and the United States.", "Australia.jpg"],
            ["What should I bring to my first consultation?", "Have your latest qualification, preferred course, budget and intended intake in mind.", "UK.jpg"],
            ["Can I book before choosing a university?", "Yes. A consultation is a good place to compare courses and universities before you apply.", "Canada.jpg"],
            ["How do I choose a consultation time?", "Choose a date and an available slot. If you enter a preferred time, our team will confirm it.", "NewZealand.jpg"],
            ["Where can I browse partner universities?", "Open Universities in the main menu to browse our partner institutions by destination.", "student.jpg"],
            ["Can I get help organising visa documents?", "Yes. We can help you prepare a list of documents for your student visa application.", "Europe.jpg"],
          ].map(([question, answer, image]) => (
            <button
              key={question}
              type="button"
              className="agency-faq-tile"
              aria-pressed={activeQuestion?.question === question}
              aria-controls="home-faq-answer"
              style={{ "--faq-image": `url(/assets/Img/${image})` }}
              onClick={() => setActiveQuestion(activeQuestion?.question === question ? null : { question, answer })}
            >
              <span>{question}</span><ArrowRight size={19} aria-hidden="true" />
            </button>
          ))}
          <div className="agency-faq-brand"><strong>Pangaea Pathways</strong><span>Study abroad and student visa guidance</span></div>
          <aside className="agency-faq-contact">
            <div id="home-faq-answer" aria-live="polite">
              <div key={activeQuestion?.question || "intro"} className="agency-faq-answer">
                <h3>{activeQuestion?.question || "Still have questions?"}</h3>
            <p>{activeQuestion?.answer || "Talk to a counsellor about your study plans and application."}</p>
              </div>
            </div>
            <a href="#free-counselling">Book a free consultation <ArrowRight size={16} /></a>
          </aside>
        </div>
      </section>

      <div id="free-counselling" className="counselling-booking home-consultation">
        <div className="agency-inner agency-booking-title">
          <h2>Speak to a counsellor</h2>
          {phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>}
        </div>
        <div className="home-consultation-layout"><FormCounsalting panelImage="/assets/Img/student.jpg" /></div>
      </div>
    </main>
  );
}
































