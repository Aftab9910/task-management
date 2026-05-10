import { useEffect, useState } from "react";
import API from "../api/axios";
import TaskCard from "../components/TaskCard";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const { data } = await API.get("/tasks");
    setTasks(data);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-5">Tasks</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tasks.map((t) => (
          <TaskCard key={t._id} task={t} />
        ))}
      </div>
    </div>
  );
}
