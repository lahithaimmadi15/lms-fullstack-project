import axios from "axios";
import { useEffect, useState } from "react";

function Students() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/students")
      .then(res => setStudents(res.data));
  }, []);

  return (
    <div>
      <h2>Students</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map(s => (
          <li
            key={s.id}
            style={{
              padding: "12px 0",
              borderBottom: "1px solid #eee"
            }}
          >
            <strong style={{ fontSize: "16px" }}>{s.name}</strong>
            <br />
            <span style={{ color: "#555" }}>{s.email}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Students;
