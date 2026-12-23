import React from "react";
import ReactDOM from "react-dom/client";
import { Navigate, Route, BrowserRouter as Router, Routes, useLocation } from "react-router-dom";
import { AppShell } from "./ui/AppShell";
import { AuthProvider, useAuth } from "./state/AuthContext";
import { Dashboard } from "./pages/Dashboard";
import { Login } from "./pages/Login";
import { Profile } from "./pages/Profile";
import { ProcessIntelligence } from "./pages/ProcessIntelligence";
import { Recommendations } from "./pages/Recommendations";
import { Signup } from "./pages/Signup";
import { Transactions } from "./pages/Transactions";
import { BusinessTools } from "./pages/BusinessTools";
import "./styles.css";

function Protected({ children }: { children: React.ReactNode }) {
  const { token } = useAuth();
  return token ? <AppShell>{children}</AppShell> : <Navigate to="/login" replace />;
}

function PublicOnly({ children }: { children: React.ReactNode }) {
  const { token, logout } = useAuth();
  const location = useLocation();
  const resetSession = new URLSearchParams(location.search).get("reset") === "1";

  React.useEffect(() => {
    if (resetSession && token) logout();
  }, [logout, resetSession, token]);

  return token && !resetSession ? <Navigate to="/dashboard" replace /> : children;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
          <Route path="/signup" element={<PublicOnly><Signup /></PublicOnly>} />
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          <Route path="/transactions" element={<Protected><Transactions /></Protected>} />
          <Route path="/recommendations" element={<Protected><Recommendations /></Protected>} />
          <Route path="/business" element={<Protected><BusinessTools /></Protected>} />
          <Route path="/process-intelligence" element={<Protected><ProcessIntelligence /></Protected>} />
        </Routes>
      </Router>
    </AuthProvider>
  </React.StrictMode>
);
