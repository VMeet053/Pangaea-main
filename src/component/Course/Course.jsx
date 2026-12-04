import React, { useState, useMemo } from 'react';
import './Course.css';
import { Building2, MapPin, Search } from 'lucide-react';
import { useSiteContent } from "../../cms/SiteContent";
import CountryBoundaries from "./CountryBoundaries";

const normalizeLogo = (logo) => '/' + logo.replace(/^[./]+/, '');
const pageSize = 12;
const pinPositions = {
    Australia: [88.3, 65],
    "New Zealand": [98, 73],
    "United Kingdom": [48.7, 19.5],
    Europe: [55, 24],
    Canada: [22.5, 18],
    USA: [22.5, 29],
};

const Course = () => {
    const content = useSiteContent("courses");
    const courseData = content.countries;
    const universityLogos = content.universityLogos.flat(2);
    const logoMap = Object.fromEntries(universityLogos.filter((uni) => uni?.name && uni?.logo).map((uni) => [uni.name.trim(), normalizeLogo(uni.logo)]));
    const countries = useMemo(() => Array.from(new Set(courseData.map(c => c.country))), [courseData]);

    const sectors = useMemo(() => {
        const s = new Set();
        courseData.forEach(c => {
            c.universities?.forEach(u => {
                u.courses?.forEach(crs => {
                    if (crs.sector) s.add(crs.sector);
                });
            });
        });
        return ["All", ...Array.from(s).sort()];
    }, [courseData]);

    const [selectedCountry, setActiveCountry] = useState("");
    const activeCountry = countries.includes(selectedCountry) ? selectedCountry : countries[0] || "";
    const [activeSector, setActiveSector] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [visibleCount, setVisibleCount] = useState(pageSize);
    const destinations = courseData.filter(({ universities }) => universities?.length);

    function selectCountry(country) {
        setActiveCountry(country);
        setVisibleCount(pageSize);
    }

    const filteredCourses = useMemo(() => {
        const countryData = courseData.find(c => c.country === activeCountry);
        if (!countryData) return [];

        const lowerQuery = searchQuery.trim().toLowerCase();
        const results = [];
        countryData.universities?.forEach(u => {
            u.courses?.forEach(crs => {
                const matchesSector = activeSector === "All" || crs.sector === activeSector;
                const matchesSearch = !lowerQuery ||
                    crs.name.toLowerCase().includes(lowerQuery) ||
                    u.name.toLowerCase().includes(lowerQuery);

                if (matchesSector && matchesSearch) {
                    results.push({
                        ...crs,
                        universityName: u.name,
                        id: crs.name + u.name
                    });
                }
            });
        });
        return results;
    }, [courseData, activeCountry, activeSector, searchQuery]);

    return (
        <main className="course-catalog">
            <header className="catalog-cover">
                <h1>{content.title}</h1>
                <a href="#course-map"><MapPin size={17} aria-hidden="true" /> Explore by map</a>
            </header>

            <section className="catalog-filters" aria-label="Course filters">
                <div className="catalog-search">
                    <label htmlFor="catalog-search">Search courses</label>
                    <div className="catalog-search-field">
                        <Search size={18} aria-hidden="true" />
                        <input id="catalog-search" type="search" placeholder={content.searchPlaceholder} value={searchQuery} onChange={(event) => { setSearchQuery(event.target.value); setVisibleCount(pageSize); }} />
                    </div>
                </div>
                <div className="catalog-sector">
                    <label htmlFor="catalog-sector">{content.sectorFilterLabel}</label>
                    <select id="catalog-sector" value={activeSector} onChange={(event) => { setActiveSector(event.target.value); setVisibleCount(pageSize); }}>
                        {sectors.map((sector) => <option key={sector} value={sector}>{sector === "All" ? "All sectors" : sector}</option>)}
                    </select>
                </div>
                <fieldset className="catalog-destinations">
                    <legend>{content.countryFilterLabel}</legend>
                    <div className="catalog-countries">
                        {countries.map((country) => (
                            <button type="button" key={country} aria-pressed={activeCountry === country} onClick={() => selectCountry(country)}>
                                {country}
                            </button>
                        ))}
                    </div>
                </fieldset>
            </section>

            <section className="catalog-results-section" aria-labelledby="catalog-results">
                <div className="catalog-results-heading">
                    <h2 id="catalog-results" tabIndex={-1}>{activeCountry || "Courses"}</h2>
                    <p role="status">{filteredCourses.length} {filteredCourses.length === 1 ? "course" : "courses"}</p>
                </div>
                <div className="catalog-grid">
                    {filteredCourses.slice(0, visibleCount).map((course, index) => {
                        const logoUrl = logoMap[course.universityName.trim()];
                        return (
                            <article className="catalog-entry" key={course.id + index}>
                                <a href={course.link} target="_blank" rel="noopener noreferrer">
                                    <div className="catalog-university">
                                        <span className="catalog-logo">
                                            {logoUrl ? <img src={logoUrl} alt="" loading="lazy" /> : <Building2 size={24} aria-hidden="true" />}
                                        </span>
                                        <span>{course.universityName}</span>
                                    </div>
                                    <h3>{course.name}</h3>
                                    {course.sector && <span className="catalog-entry-footer">{course.sector}</span>}
                                    <span className="catalog-view">{content.viewMoreLabel}</span>
                                </a>
                            </article>
                        );
                    })}
                    {filteredCourses.length === 0 && <p className="catalog-empty">{content.emptyMessage}</p>}
                </div>
                {visibleCount < filteredCourses.length && (
                    <button className="catalog-load" type="button" onClick={() => setVisibleCount((count) => count + pageSize)}>Load more courses</button>
                )}
            </section>

            <section className="catalog-map-section" id="course-map" aria-labelledby="course-map-title">
                <h2 id="course-map-title">Explore courses by destination</h2>
                <p>Select a pin to browse courses in that destination.</p>
                <div className="catalog-map">
                    <CountryBoundaries />
                    {destinations.map(({ country }) => {
                        const position = pinPositions[country];
                        if (!position) return null;
                        return (
                            <button className="catalog-pin" type="button" key={country} style={{ left: `${position[0]}%`, top: `${position[1]}%` }} aria-label={country} title={country} aria-pressed={activeCountry === country} onClick={() => {
                                selectCountry(country);
                                const results = document.getElementById("catalog-results");
                                results?.focus({ preventScroll: true });
                                results?.scrollIntoView({ block: "start" });
                            }}>
                            </button>
                        );
                    })}
                </div>
            </section>
        </main>
    );
};

export default Course;
