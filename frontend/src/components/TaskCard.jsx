import { motion } from "framer-motion";

export default function TaskCard({ task }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-slate-800 p-4 rounded-xl"
    >
      <h2 className="font-bold">{task.title}</h2>
      <p>Status: {task.status}</p>
    </motion.div>
  );
}
