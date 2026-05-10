import { useState } from "react";
import API from "../api/axios";

export default function CreateTask() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "Todo",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/tasks", form);

      alert("Task Created");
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
        <h1 className="text-2xl text-white mb-5">Create Task</h1>

        <input
          type="text"
          placeholder="Task Title"
          className="w-full p-3 mb-4 rounded bg-slate-700 text-white"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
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

        <select
          className="w-full p-3 mb-4 rounded bg-slate-700 text-white"
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <button className="bg-green-500 w-full p-3 rounded">Create Task</button>
      </form>
    </div>
  );
}
   