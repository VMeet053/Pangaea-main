import { useId } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useSiteContent } from "../../cms/SiteContent";

export default function DestinationCourses({ pageId }) {
  const titleId = useId();
  const { data, labels } = useSiteContent(pageId);
  const country = Array.isArray(data.country) ? data.country[0] : data.country;
  if (!data.courses.length) return null;

  return (
    <section id="destination-courses" className="destination-courses" aria-labelledby={titleId}>
      <div className="destination-courses-header">
        <h2 id={titleId}>{labels.coursesHeading} {country?.name}</h2>
        <Link to="/course" className="destination-courses-link">
          Browse course catalogue <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <ul className="destination-courses-grid">
        {data.courses.map((course) => (
          <li className="destination-course-card" key={course.id}>
            <img src={course.image} alt="" loading="lazy" decoding="async" />
            <h3>{course.title}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
