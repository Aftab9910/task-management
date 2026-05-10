import { useEffect, useState } from "react";
import API from "../api/axios";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data } = await API.get("/projects");
    setProjects(data);
  };

  return (
    <div>
      <div className="flex justify-between mb-5">
        <h1 className="text-2xl font-bold">Projects</h1>

        <Link to="/create-project" className="bg-blue-500 px-4 py-2 rounded">
          + Create
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects.map((p) => (
          <motion.div
            key={p._id}
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800 p-4 rounded-xl"
          >
            <h2 className="text-xl font-bold">{p.title}</h2>
            <p className="text-sm text-gray-300">{p.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
