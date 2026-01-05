import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { authService } from "../services/authService";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  const [loading, setLoading] = useState(true);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    let alive = true;

    authService
      .me()
      .then((r) => {
        if (!alive) return;
        setAllowed(!!r.user); // ✅ real session from API
      })
      .catch(() => {
        if (!alive) return;
        setAllowed(false);
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-zinc-200">
        Checking session...
      </div>
    );
  }

  if (!allowed) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <>{children}</>;
}
