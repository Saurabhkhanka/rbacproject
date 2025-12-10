import { useEffect, useState } from "react";
import api from "../api/api";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const role = localStorage.getItem("role");

  useEffect(() => {
    api.get("/projects").then((res) => setProjects(res.data));
  }, []);

  return (
    <div>
      <h2>Projects</h2>

      {(role === "admin" || role === "manager") && (
        <button>Create Project</button>
      )}

      {projects.map((p) => (
        <div key={p._id}>
          <h4>{p.title}</h4>
          <p>{p.description}</p>

          {(role === "admin" || role === "manager") && <button>Edit</button>}

          {role === "admin" && <button>Delete</button>}
        </div>
      ))}
    </div>
  );
};

export default Projects;
