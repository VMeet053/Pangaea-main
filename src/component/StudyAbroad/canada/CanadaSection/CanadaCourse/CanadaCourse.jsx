import React from "react";
import { useSiteContent } from "../../../../../cms/SiteContent";
import "../../../Australia/AuSection/AuCourse/AuCourse.css";

const CanadaCourse = () => {
  const { data, labels } = useSiteContent("study-canada");

  return (
    <section className="trending">
      <h2 className="popular-h1">{labels.coursesHeading} {data.country[0]?.name}</h2>
      <div className="course-grid">
        {data.courses.map((course) => (
          <div className="course-card" key={course.id}>
            <img src={course.image} alt={course.title} />
            <div className="course-title">{course.title}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CanadaCourse;
