import React from "react";
import { Link } from "react-router-dom";
import { courses } from "../data";

export default function CourseList() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Course Catalog</h2>

      <ul>
        {courses.map((course) => (
          <li key={course.courseId}>
            <Link to={`/course/${course.courseId}`}>
              {course.title} ({course.department})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
