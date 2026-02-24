import { Navigate } from "react-router-dom";

export function RequireAdmin({ children }) {
  const role = localStorage.getItem("role");
  if (role !== "admin") {
    // not logged in as admin, send to login page
    return <Navigate to="/login" replace />;
  }

  return children;
}
