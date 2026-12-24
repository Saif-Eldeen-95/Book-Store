import { Navigate } from "react-router-dom";
import { homePath } from "../utils/session";

// UI guard only: the server must still check the role on every request.
export default function ProtectedRoute({ user, path, children }) {
  if (!user) return <Navigate to="/" replace />;
  if (homePath(user) !== path) return <Navigate to={homePath(user)} replace />;
  return children;
}
