import { useState } from "react";
import API from "../api/axios";

export default function CreateProject() {
  const [form, setForm] = useState({
    title: "",
    description: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/projects", form);

      alert("Project Created");
    } catch (err) {
      console.log(err);
      alert("Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <form
        onSubmit={handleSubmit}
        className="bg-slate-800 p-6 rounded-xl w-96"
      >
        <h1 className="text-2xl text-white mb-5">
          Create Project
        </h1>

        <input
          type="text"
          placeholder="Project Title"
          className="w-full p-3 mb-4 rounded bg-slate-700 text-white"
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <textarea
          placeholder="Description"
          className="w-full p-3 mb-4 rounded bg-slate-700 text-white"
          onChange={(e) =>
            setForm({
              ...form,
              description: e.target.value,
            })
          }
        />

        <button className="bg-blue-500 w-full p-3 rounded">
          Create Project
        </button>
      </form>
    </div>
  );
}