import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState } from "react";
import "./Blogs.css";
import "./StudyJournal.css";
import { Link, useNavigate } from "react-router-dom";
import { useSiteContent } from "../../cms/SiteContent";
import BackgroundGlobe from "../home/BackgroundGlobe";

const articleRoutes = { Australia: "/australia-blog", Canada: "/canada-blog", UK: "/uk-blog" };

function articleRoute(blog) {
  return blog.route || articleRoutes[blog.country] || "/australia-blog";
}

function StudyJournal({ section, blogs, countries, activeCountry, onCountryChange }) {
  return (
    <main className="study-journal">
      <header className="journal-intro">
        <div>
          <p className="journal-kicker">Pangaea Pathways Journal</p>
          <h1>{section.title}</h1>
          <p>Explore student visa updates and practical guides for your next step abroad.</p>
        </div>
        <div className="journal-globe" aria-hidden="true">
          <BackgroundGlobe realistic className="journal-earth" />
        </div>
      </header>

      <div className="journal-toolbar">
        <h2 id="journal-country-label">{section.filterLabel || "Filter by Country"}</h2>
        <div className="journal-filters" role="group" aria-labelledby="journal-country-label">
          {countries.map((country) => (
            <button key={country} type="button" aria-pressed={activeCountry === country} onClick={() => onCountryChange(country)}>
              {country === "All" ? "All countries" : country}
            </button>
          ))}
        </div>
        <p className="journal-count" role="status">{blogs.length} {blogs.length === 1 ? "article" : "articles"}</p>
      </div>

      {blogs.length === 0 && <p className="journal-empty">No articles available yet.</p>}
      <div className="journal-articles">
        {blogs.map((blog, index) => (
          <article className={index === 0 ? "journal-card journal-feature" : "journal-card"} key={blog.id}>
            {blog.image && (
              <Link className="journal-image" to={articleRoute(blog)} tabIndex={-1} aria-hidden="true">
                <img src={blog.image} alt="" loading={index === 0 ? "eager" : "lazy"} decoding="async" />
              </Link>
            )}
            <div className="journal-story">
              <div className="journal-meta">
                <span>{blog.country}</span>
                {blog.date && <p>{blog.date}</p>}
              </div>
              <h2><Link to={articleRoute(blog)}>{blog.title}</Link></h2>
              {blog.description && <p className="journal-description">{blog.description.replaceAll("â€™", "’")}</p>}
              <Link className="journal-read" to={articleRoute(blog)} aria-label={`${section.readMoreLabel || "Read More"} · ${blog.title}`}>
                {section.readMoreLabel || "Read More"}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

const Blogs = ({ isHome = false }) => {
  const navigate = useNavigate();
  const content = useSiteContent(isHome ? "home" : "blogs");
  const section = isHome ? content.blogs : content;
  const [activeCountry, setActiveCountry] = useState("All");

  // Only include blogs that are active (no active:false flag)
  const activeBlogs = section.items.filter((blog) => blog.active !== false);

  // Extract unique countries from active blogs only
  const uniqueCountries = ["All", ...new Set(activeBlogs.map((blog) => blog.country))];

  // Filter the blogs based on the selected country
  const selectedCountry = uniqueCountries.includes(activeCountry) ? activeCountry : "All";
  const filteredBlogs =
    selectedCountry === "All"
      ? activeBlogs
      : activeBlogs.filter((blog) => blog.country === selectedCountry);

  const [articleIndex, setArticleIndex] = useState(0);
  const currentArticle = Math.min(articleIndex, Math.max(0, activeBlogs.length - 1));
  const displayBlogs = activeBlogs.slice(currentArticle, currentArticle + 1);

  if (!isHome) {
    return <StudyJournal section={section} blogs={filteredBlogs} countries={uniqueCountries} activeCountry={selectedCountry} onCountryChange={setActiveCountry} />;
  }

  function moveArticle(direction) {
    setArticleIndex((currentArticle + direction + activeBlogs.length) % activeBlogs.length);
  }

  const renderBlogCards = () => (
    <div className="blogs-container">
      {displayBlogs.map((blog) => (
        <div className="blog-card" key={blog.id}>
          <div className="blog-img">
            <img src={blog.image} alt={blog.country} />
            <span>{blog.country}</span>
          </div>

          <div className="blog-content">
            <p className="blog-date">{blog.date}</p>
            <h3>{blog.title}</h3>
            <p className="blog-desc">{blog.description}</p>

            <button className="blog-btn" type="button" onClick={() => navigate(articleRoute(blog))}>
              {section.readMoreLabel || "Read More"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section className="blogs-section home-blogs" id="study-abroad-blog">
      <div className="home-blogs-heading"><h2>{section.title}</h2><Link to="/blogs">View all articles</Link></div>
        <div className="home-blog-slider">
          <button type="button" className="home-blog-arrow" aria-label="Previous article" disabled={activeBlogs.length < 2} onClick={() => moveArticle(-1)}><ChevronLeft size={20} /></button>
          <div className="home-blog-slide" aria-live="polite">{renderBlogCards()}</div>
          <button type="button" className="home-blog-arrow" aria-label="Next article" disabled={activeBlogs.length < 2} onClick={() => moveArticle(1)}><ChevronRight size={20} /></button>
        </div>
    </section>
  );
};

export default Blogs;


