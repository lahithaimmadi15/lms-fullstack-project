import axios from "axios";
import { useEffect, useState } from "react";

function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/courses")
      .then(res => setCourses(res.data));
  }, []);

  return (
    <div>
      <h2>Courses</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {courses.map(c => (
          <li
            key={c.id}
            style={{
              padding: "12px 0",
              borderBottom: "1px solid #eee"
            }}
          >
            <strong style={{ fontSize: "16px" }}>{c.title}</strong>
            <br />
            <span style={{ color: "#555" }}>{c.description}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Courses;
