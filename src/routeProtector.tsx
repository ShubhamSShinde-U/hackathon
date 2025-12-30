import { useEffect, useState, type JSX } from "react";
import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children }: { children: JSX.Element }) {
  const location = useLocation();
  const [user, setUser] = useState<string | null>(
    localStorage.getItem("token")
  );

  useEffect(() => {
    const syncAuth = () => {
      setUser(localStorage.getItem("token"));
    };

    window.addEventListener("auth-change", syncAuth);
    return () => window.removeEventListener("auth-change", syncAuth);
  }, []);

  // 🚫 Not logged in → allow only login/signup
  if (!user && !["/login", "/signup"].includes(location.pathname)) {
    return <Navigate to="/login" replace />;
  }

  // 🔒 Logged in → block login/signup
  if (user && ["/login", "/signup"].includes(location.pathname)) {
    return <Navigate to="/home" replace />;
  }

  return children;
}

export default ProtectedRoute;
