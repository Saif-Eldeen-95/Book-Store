import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import LoginForm from "./pages/LoginForm";
import SignupForm from "./pages/SignupForm";
import AdminHome from "./pages/AdminHome";
import CustomerHome from "./pages/CustomerHome";
import ProtectedRoute from "./components/ProtectedRoute";
import { homePath, loadUser, saveUser, clearUser } from "./utils/session";

function AppRoutes() {
  const navigate = useNavigate();
  const [user, setUser] = useState(loadUser);

  function handleLogin(data) {
    const loggedIn = data.user ?? data;
    saveUser(loggedIn);
    setUser(loggedIn);
    navigate(homePath(loggedIn), { replace: true });
  }

  async function handleLogout() {
    // The server should end the session and empty the customer's cart here.
    await fetch("/api/logout", { method: "POST", credentials: "include" }).catch(() => { });
    clearUser();
    setUser(null);
    navigate("/", { replace: true });
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          user ? (
            <Navigate to={homePath(user)} replace />
          ) : (
            <LoginForm onSuccess={handleLogin} onSignup={() => navigate("/signup")} />
          )
        }
      />
      <Route
        path="/signup"
        element={<SignupForm onSuccess={() => navigate("/")} onBack={() => navigate("/")} />}
      />
      <Route
        path="/admin/:section?"
        element={
          <ProtectedRoute user={user} path="/admin">
            <AdminHome user={user} onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/:section?"
        element={
          <ProtectedRoute user={user} path="/customer">
            <CustomerHome user={user} onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
