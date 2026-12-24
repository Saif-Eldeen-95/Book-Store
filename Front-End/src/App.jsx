import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import LoginForm from "./pages/LoginForm";
import SignupForm from "./pages/SignupForm";
import AdminHome from "./pages/AdminHome";
import CustomerHome from "./pages/CustomerHome";
import ProtectedRoute from "./components/ProtectedRoute";
import { logout } from "./api/auth";
import { homePath, loadUser, saveUser, clearUser } from "./utils/session";

function AppRoutes() {
  const navigate = useNavigate();
  const [user, setUser] = useState(loadUser);

  function updateUser(next) {
    saveUser(next);
    setUser(next);
  }

  function handleLogin(loggedIn) {
    updateUser(loggedIn);
    navigate(homePath(loggedIn), { replace: true });
  }

  async function handleLogout() {
    await logout(user.id); // also empties the cart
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
            <CustomerHome user={user} onLogout={handleLogout} onUserChange={updateUser} />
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
