import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ProtectedRoute({ children }) {
  const { status, user } = useSelector((s) => s.auth);
  if (status === "loading" || status === "idle") {
    return (
      <div className="min-h-[60vh] grid place-items-center font-mono text-xs uppercase tracking-widest text-white/50">
        Verifying...
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
