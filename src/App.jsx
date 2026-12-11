import React from "react";
import { BrowserRouter, Routes, Route, Outlet, Link, useLocation } from "react-router-dom";
import Header from "./Header/Header";
import Footer from "./Footer/Footer";

import Body from "./component/home/Body";
import BackgroundGlobe from "./component/home/BackgroundGlobe";
import StudyIconScatter from "./component/home/StudyIconScatter";
import PartneredUniversities from "./component/partnered-universities/PartneredUniversities";
import Uk from "./component/StudyAbroad/UK/Uk";

import "./index.css";
import "./PublicPages.css";
import PTE from "./component/pte/PTE";
import Contact from "./component/ContactUs/Contact";
import Blogs from "./component/Blogs/Blogs";
import AustraliaBlog from "./component/Blogs/AustraliaBlog";
import Au from "./component/StudyAbroad/Australia/Au";
import CanadaCountry from "./component/StudyAbroad/canada/CanadaCountry";
import NewZealand from "./component/StudyAbroad/NewZealand/NewZealand";
import Europe from "./component/StudyAbroad/europe/Europe";
import Us from "./component/StudyAbroad/US/Us";
import CanadaBlogs from "./component/Blogs/CanadaBlogs";
import UKBlogs from "./component/Blogs/UKBlogs";
import TermsAndCondition from "./component/Terms&Condition/TermsAndCondition";
import PrivacyPolice from "./component/PrivacyPolice/PrivacyPolice";
import AboutUs from "./component/AboutUS/AboutUs";
import WhatsAppChat from "./component/WhatsAppChat";
// import Footer1 from "./Footer/Footer1";

import { ThemeProvider } from "./context/ThemeContext";
import FormCounsalting from "./component/freecounselling/FormCounsalting";
import Course from "./component/Course/Course";
import ScrollToTop from "./component/ScrollToTop";
import useSmoothWheel from "./hooks/useSmoothWheel";
import AdminPanel from "./cms/AdminPanel";
import { SiteContentProvider } from "./cms/SiteContent";

const pageLabels = {
  "/partnered-universities": "Partner universities",
  "/study/australia": "Study in Australia",
  "/study/uk": "Study in the United Kingdom",
  "/study/canada": "Study in Canada",
  "/study/new-zealand": "Study in New Zealand",
  "/study/europe": "Study in Europe",
  "/study/united-states": "Study in the United States",
  "/contact": "Contact us",
  "/pte": "PTE preparation",
  "/about-us": "About us",
  "/course": "Find a course",
  "/blogs": "Blog",
  "/australia-blog": "Australia visa article",
  "/canada-blog": "Canada blog article",
  "/uk-blog": "UK blog article",
  "/terms": "Terms and conditions",
  "/privacy-policy": "Privacy policy",
  "/free-counselling": "Free counselling",
};

function PublicLayout() {
  const { pathname, key } = useLocation();
  useSmoothWheel(key);
  const path = pathname.toLowerCase().replace(/\/$/, "") || "/";
  const countryPage = path.startsWith("/study/");
  const showStudyBackdrop = countryPage || path === "/contact" || path === "/free-counselling";
  const pageClass = ["public-page", countryPage && "public-country", showStudyBackdrop && "public-study-backdrop"].filter(Boolean).join(" ");

  return (
    <>
      <Header />
      {path === "/" ? <Outlet /> : (
        <div className={pageClass} data-page={path}>
          {showStudyBackdrop && (
            <>
              <div className="home-globe-layer" aria-hidden="true">
                <BackgroundGlobe />
              </div>
              <StudyIconScatter />
            </>
          )}
          {path !== "/contact" && <nav className="public-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{pageLabels[path]}</span>
          </nav>}
          <Outlet />
        </div>
      )}
      <Footer />
      <WhatsAppChat />
    </>
  );
}

const App = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <SiteContentProvider>
          <ScrollToTop />
          <Routes>
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/admin/*" element={<AdminPanel />} />
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Body />} />
              <Route path="/partnered-universities" element={<PartneredUniversities />} />
              <Route path="/study/australia" element={<Au />} />
              <Route path="/study/uk" element={<Uk />} />
              <Route path="/study/canada" element={<CanadaCountry />} />
              <Route path="/study/new-zealand" element={<NewZealand />} />
              <Route path="/study/europe" element={<Europe />} />
              <Route path="/study/united-states" element={<Us />} />
              <Route path="/Contact" element={<Contact />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/pte" element={<PTE />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/course" element={<Course />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/australia-blog" element={<AustraliaBlog />} />
              <Route path="/canada-blog" element={<CanadaBlogs />} />
              <Route path="/uk-blog" element={<UKBlogs />} />
              <Route path="/terms" element={<TermsAndCondition />} />
              <Route path="/privacy-policy" element={<PrivacyPolice />} />
              <Route path="/free-counselling" element={<FormCounsalting />} />
            </Route>
          </Routes>
        </SiteContentProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;

