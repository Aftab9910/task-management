import { Navigate } from "react-router-dom";

/**
 * Protected Route Component
 * - Checks if user is logged in
 * - If not → redirects to login
 * - If yes → allows access
 */

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
