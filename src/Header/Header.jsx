import React, { useState, useEffect } from "react";
import { useNavigate, Link, NavLink } from "react-router-dom";
import "./Header.css";
import { ChevronDown as FiChevronDown, Moon as FiMoon, Sun as FiSun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useSiteContent } from "../cms/SiteContent";

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { header } = useSiteContent("site");
  const [isMobile, setIsMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const goToPage = (path) => {
    navigate(path);
    setIsMobile(false);
    setIsDropdownOpen(false);
  };

  const handleCounsellingClick = () => {
    setIsMobile(false);
    setIsDropdownOpen(false);
    if (window.location.pathname === "/") {
      const section = document.getElementById("free-counselling");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/");
      setTimeout(() => {
        const section = document.getElementById("free-counselling");
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <div className="outer-header">
      <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <div className="navbar-container">

          {/* LEFT */}
          <div className="logo">
            <Link to="/" className="header-brand">
              <img
                src={theme === "light" ? header.logoLight : header.logoDark}
                alt=""
              /><span>Pangaea <strong>Pathways</strong></span>
            </Link>
          </div>

          {/* CENTER */}
          <ul className={isMobile ? "nav-links-mobile active" : "nav-links"}>
            <li><NavLink to="/" end onClick={() => { setIsMobile(false); setIsDropdownOpen(false); }}>{header.homeLabel}</NavLink></li>

            <li
              className="dropdown-trigger"
              onMouseEnter={() => !isMobile && setIsDropdownOpen(true)}
              onMouseLeave={() => !isMobile && setIsDropdownOpen(false)}
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              {header.destinationsLabel}
              <span className={`dropdown-arrow ${isDropdownOpen ? "open" : ""}`}>
                <FiChevronDown />
              </span>

              {isDropdownOpen && (
                <div className={`dropdown-menu ${isMobile ? "mobile" : ""}`}>
                  {header.destinations.map((country, index) => (
                    <div
                      key={index}
                      className="dropdown-item"
                      onClick={() => goToPage(country.path)}
                    >
                      {country.name}
                    </div>
                  ))}
                </div>
              )}
            </li>

            <li><NavLink to="/partnered-universities" end onClick={() => { setIsMobile(false); setIsDropdownOpen(false); }}>{header.universitiesLabel}</NavLink></li>
            <li><NavLink to="/pte" end onClick={() => { setIsMobile(false); setIsDropdownOpen(false); }}>{header.pteLabel}</NavLink></li>
            <li><NavLink to="/blogs" end onClick={() => { setIsMobile(false); setIsDropdownOpen(false); }}>{header.blogsLabel}</NavLink></li>
            <li><NavLink to="/Contact" end onClick={() => { setIsMobile(false); setIsDropdownOpen(false); }}>{header.contactLabel}</NavLink></li>
            <li><NavLink to="/course" end onClick={() => { setIsMobile(false); setIsDropdownOpen(false); }}>{header.courseLabel}</NavLink></li>
            
            {/* MOBILE ONLY CONSULTATION BUTTON */}
            {isMobile && (
              <li className="mobile-only-btn">
                <button
                  className="consult-btn mobile-consult-btn"
                  onClick={handleCounsellingClick}
                >
                  {header.consultationLabel}
                </button>
              </li>
            )}
          </ul>

          {/* RIGHT */}
          <div className="nav-right">

            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle Theme"
            >
              {theme === "light" ? <FiMoon /> : <FiSun />}
            </button>
            <button
              className="consult-btn"
              onClick={handleCounsellingClick}
            >
              {header.consultationLabel}
            </button>
          </div>

          {/* MOBILE ICON */}
          <button
            aria-label={isMobile ? "Close navigation" : "Open navigation"}
            aria-expanded={isMobile}
            className={`mobile-menu-icon ${isMobile ? "open" : ""}`}
            onClick={() => setIsMobile(!isMobile)}
          >
            <div className="bar1"></div>
            <div className="bar2"></div>
            <div className="bar3"></div>
          </button>

        </div>

        {isMobile && (
          <div className="menu-overlay" onClick={() => setIsMobile(false)}></div>
        )}
      </nav>
    </div>
  );
};

export default Header;


