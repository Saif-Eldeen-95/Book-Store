import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import LoginForm from "./pages/LoginForm";
import SignupForm from "./pages/SignupForm";

function AppRoutes() {
  const navigate = useNavigate();

  function handleLogin(user) {
    // later: navigate to the admin or customer screen based on user.role
    console.log("Logged in:", user);
  }

  return (
    <Routes>
      <Route
        path="/"
        element={<LoginForm onSuccess={handleLogin} onSignup={() => navigate("/signup")} />}
      />
      <Route
        path="/signup"
        element={<SignupForm onSuccess={() => navigate("/")} onBack={() => navigate("/")} />}
      />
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
