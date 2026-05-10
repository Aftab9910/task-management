import { useNavigate, Link } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
        >
          Logout
        </button>
      </div>

      {/* Add Buttons */}
      <div className="flex gap-4 mb-10">

        <Link
          to="/create-project"
          className="bg-blue-500 hover:bg-blue-600 px-5 py-3 rounded-lg"
        >
          + Add Project
        </Link>

        <Link
          to="/create-task"
          className="bg-green-500 hover:bg-green-600 px-5 py-3 rounded-lg"
        >
          + Add Task
        </Link>

      </div>

      {/* Dashboard Cards */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-2">
            Total Projects
          </h2>

          <p className="text-3xl font-bold text-blue-400">
            5
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-2">
            Tasks
          </h2>

          <p className="text-3xl font-bold text-green-400">
            12
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-2">
            Completed
          </h2>

          <p className="text-3xl font-bold text-yellow-400">
            8
          </p>
        </div>

      </div>
    </div>
  );
}