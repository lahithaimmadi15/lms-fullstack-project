import axios from "axios";
import { useEffect, useState } from "react";

function Enroll() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [courseId, setCourseId] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8080/api/students")
      .then(res => setStudents(res.data));

    axios.get("http://localhost:8080/api/courses")
      .then(res => setCourses(res.data));
  }, []);

  const enroll = () => {
    if (!studentId || !courseId) {
      alert("Please select both student and course");
      return;
    }

    axios.post(`http://localhost:8080/api/enroll/${studentId}/${courseId}`)
      .then(() => alert("Student enrolled successfully"));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Enroll Student to Course</h2>

      <div style={styles.card}>
        <label style={styles.label}>Select Student</label>
        <select
          style={styles.select}
          onChange={e => setStudentId(e.target.value)}
          value={studentId}
        >
          <option value="">-- Choose Student --</option>
          {students.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>

        <label style={styles.label}>Select Course</label>
        <select
          style={styles.select}
          onChange={e => setCourseId(e.target.value)}
          value={courseId}
        >
          <option value="">-- Choose Course --</option>
          {courses.map(c => (
            <option key={c.id} value={c.id}>{c.title}</option>
          ))}
        </select>

        <button style={styles.button} onClick={enroll}>
          Enroll Student
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "40px"
  },
  heading: {
    marginBottom: "20px"
  },
  card: {
    width: "320px",
    padding: "20px",
    borderRadius: "8px",
    backgroundColor: "#f9fafb",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column"
  },
  label: {
    fontWeight: "500",
    marginBottom: "6px",
    marginTop: "10px"
  },
  select: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginBottom: "10px"
  },
  button: {
    marginTop: "15px",
    padding: "10px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600"
  }
};

export default Enroll;
