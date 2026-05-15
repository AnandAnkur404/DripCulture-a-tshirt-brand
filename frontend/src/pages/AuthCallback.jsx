import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { exchangeSession } from "../store/slices/authSlice";

export default function AuthCallback() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const processed = useRef(false);

  useEffect(() => {
    // Synchronous guard against StrictMode double-invocation
    if (processed.current) return;
    processed.current = true;

    const hash = window.location.hash || "";
    const match = hash.match(/session_id=([^&]+)/);
    if (!match) {
      navigate("/login", { replace: true });
      return;
    }
    const sessionId = decodeURIComponent(match[1]);

    (async () => {
      const res = await dispatch(exchangeSession(sessionId));
      // Clear the hash and redirect
      window.history.replaceState(null, "", window.location.pathname);
      if (exchangeSession.fulfilled.match(res)) {
        navigate("/", { replace: true });
      } else {
        navigate("/login", { replace: true });
      }
    })();
  }, [dispatch, navigate]);

  return (
    <div className="min-h-screen grid place-items-center bg-[#050505]" data-testid="auth-callback">
      <div className="text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mb-3">⬤ AUTHENTICATING</p>
        <p className="font-display text-4xl">ONE SEC.</p>
      </div>
    </div>
  );
}
