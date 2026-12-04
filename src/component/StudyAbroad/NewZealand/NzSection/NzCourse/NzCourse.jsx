import React from 'react'
import { useSiteContent } from "../../../../../cms/SiteContent";
import "../../../UK/UkSection/sections/Uk_Course/UKCourse.css"
const NzCourse = () => {
  const { data, labels } = useSiteContent("study-new-zealand");
  const Course = data.courses;
  return (
    <>
        <section className="trending">
        <h2 className="popular-h1">
          {labels.coursesHeading} {data.country[0]?.name}
        </h2>

        {/* Courses */}
        <div className="course-grid">
          {Course.map((course) => (
            <div className="course-card" key={course.id}>
              <img src={course.image} alt={course.title} />
              <div className="course-title">{course.title}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default NzCourse;
