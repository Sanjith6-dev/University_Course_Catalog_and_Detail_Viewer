import React from "react";
import { useParams } from "react-router-dom";
import { courses } from "../data";

export default function CourseDetail() {
  const { courseId } = useParams();

  // Find matching course
  const course = courses.find((c) => c.courseId === courseId);

  if (!course) {
    return <h2>Course not found: {courseId}</h2>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Course Details</h2>

      <h3>{course.title}</h3>
      <p><strong>Course ID:</strong> {course.courseId}</p>
      <p><strong>Department:</strong> {course.department}</p>

      <hr />

      <h4>How fetching works (Theory):</h4>
      <p>
        In a real app, the <code>courseId</code> from useParams() would be used to
        fetch the course data. Example:
      </p>

      <pre style={{ background: "#eee", padding: 10 }}>
{`const { courseId } = useParams();

useEffect(() => {
  fetch(\`/api/courses/\${courseId}\`)
    .then(res => res.json())
    .then(data => setCourse(data));
}, [courseId]);`}
      </pre>
    </div>
  );
}
