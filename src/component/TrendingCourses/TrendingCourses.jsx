import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./TrendingCourses.css";
import { useSiteContent } from "../../cms/SiteContent";

const studyRoutes = {
  australia: "/study/australia",
  "new-zealand": "/study/new-zealand",
  uk: "/study/uk",
  europe: "/study/europe",
  canada: "/study/canada",
  usa: "/study/united-states",
};

const TrendingCourses = () => {
  const [activeTab, setActiveTab] = useState("australia");
  const { trendingCourses: content = {} } = useSiteContent("home");
  // CMS defaults keep the catalog under `items`, while older saved CMS entries
  // may still have `tabs`, `courses`, and `courseOrder` at the top level.
  const data = content.items && !Array.isArray(content.items)
    ? { ...content.items, title: content.title ?? content.items.title }
    : content;
  const tabs = Array.isArray(data.tabs) ? data.tabs : [];
  const courses = Array.isArray(data.courses)
    ? data.courses
    : Array.isArray(content.items)
      ? content.items
      : [];

  const selectedTab = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];
  const courseOrder = data.courseOrder?.[selectedTab?.id];
  const orderedCourses = (Array.isArray(courseOrder)
    ? courseOrder.map((id) => courses.find((course) => course.id === id))
    : courses
  ).filter(Boolean);

  return (
    <section id="trending-courses" className="trending" aria-labelledby="trending-courses-title">
      <h2 id="trending-courses-title" className="popular-h1">
        {data.title || "Trending courses worldwide"}
      </h2>

      {/* Tabs */}
      <div className="tabs" role="group" aria-label="Choose a study destination">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={selectedTab?.id === tab.id}
            aria-controls="trending-course-results"
            className={`tab-btn ${selectedTab?.id === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Courses */}
      <div id="trending-course-results" className="course-grid" key={selectedTab?.id} aria-live="polite" aria-label={selectedTab?.label}>
        {orderedCourses.map((course, index) => (
          <article className={index === 0 ? "course-card course-card-featured" : "course-card"} key={course.id} style={{ "--course-delay": `${Math.min(index, 6) * 65}ms` }}>
            <img src={course.image} alt="" loading="lazy" />
            <h3 className="course-title">{course.title}</h3>
          </article>
        ))}
{selectedTab && studyRoutes[selectedTab.id] && (
        <div className="course-country-link">
          <Link to={studyRoutes[selectedTab.id]}>{selectedTab.label} <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      )}
      </div>

      {/* <div className="view-more-wrapper">
        <button className="view-more-btn">
          View More Courses 
        </button>
      </div> */}
    </section>
  );
};

export default TrendingCourses;



