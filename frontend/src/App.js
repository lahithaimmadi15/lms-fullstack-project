import "./App.css";
import { useState } from "react";
import Login from "./Login";
import Students from "./Students";
import Courses from "./Courses";
import Enroll from "./Enroll";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("students");

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div style={styles.app}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>LMS</h2>

        <button style={styles.navBtn} onClick={() => setPage("students")}>
          Students
        </button>
        <button style={styles.navBtn} onClick={() => setPage("courses")}>
          Courses
        </button>
        <button style={styles.navBtn} onClick={() => setPage("enroll")}>
          Enroll
        </button>

        <button style={styles.logoutBtn} onClick={() => setUser(null)}>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        <h1 style={styles.header}>
          LMS Dashboard <span style={styles.role}>({user.role})</span>
        </h1>

        {page === "students" && <Students />}
        {page === "courses" && <Courses />}
        {page === "enroll" && <Enroll />}
      </div>
    </div>
  );
}

const styles = {
  app: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f3f4f6"
  },
  sidebar: {
    width: "200px",
    backgroundColor: "#1f2937",
    padding: "20px",
    color: "white",
    display: "flex",
    flexDirection: "column"
  },
  logo: {
    marginBottom: "20px",
    textAlign: "center"
  },
  navBtn: {
    marginBottom: "10px",
    padding: "10px",
    backgroundColor: "#374151",
    border: "none",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
    textAlign: "left"
  },
  logoutBtn: {
    marginTop: "auto",
    padding: "10px",
    backgroundColor: "#dc2626",
    border: "none",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer"
  },
  content: {
    flex: 1,
    padding: "30px"
  },
  header: {
    marginBottom: "20px"
  },
  role: {
    fontSize: "14px",
    color: "#6b7280"
  }
};

export default App;
