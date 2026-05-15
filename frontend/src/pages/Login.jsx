import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function Login() {
  const user = useSelector((s) => s.auth.user);
  if (user) return <Navigate to="/" replace />;

  const handleGoogleLogin = () => {
    // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
    const redirectUrl = window.location.origin + "/";
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  return (
    <div className="min-h-[88vh] grid lg:grid-cols-2 border-b border-white/15" data-testid="login-page">
      <div className="hidden lg:block relative border-r border-white/15 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1400&q=85" alt="" className="absolute inset-0 w-full h-full object-cover grayscale" />
        <div className="absolute inset-0 bg-[#050505]/40" />
        <div className="absolute bottom-12 left-12 right-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mb-4">⬤ Members only</p>
          <h2 className="font-display text-6xl text-white leading-[0.9]">
            EARLY ACCESS.<br/>
            <span className="text-[#FF2A00]">SECRET DROPS.</span>
          </h2>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-sm">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mb-3">⬤ SIGN IN</p>
          <h1 className="font-display text-5xl leading-[0.9]">JOIN THE<br/>CULTURE.</h1>
          <p className="text-white/60 mt-4 text-sm leading-relaxed">
            One-click sign in with Google. We don't store passwords. You get drop alerts, wishlist sync, and order history.
          </p>

          <button onClick={handleGoogleLogin} data-testid="google-signin-btn"
            className="mt-10 w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-white text-black font-mono text-xs uppercase tracking-widest hover:bg-[#FF2A00] hover:text-white transition-colors">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="currentColor" d="M21.35 11.1H12v3.2h5.35c-.23 1.4-.92 2.6-1.96 3.4l3.16 2.45c1.85-1.71 2.93-4.22 2.93-7.2 0-.66-.06-1.3-.13-1.85z"/>
              <path fill="currentColor" d="M12 22c2.62 0 4.81-.87 6.41-2.35l-3.16-2.45c-.88.59-2 .94-3.25.94-2.5 0-4.62-1.69-5.38-3.96H3.34v2.49C4.93 19.78 8.2 22 12 22z"/>
              <path fill="currentColor" d="M6.62 14.18c-.2-.6-.31-1.24-.31-1.92s.11-1.32.31-1.92V7.85H3.34A9.97 9.97 0 0 0 2 12.26c0 1.61.38 3.13 1.05 4.41l3.57-2.49z"/>
              <path fill="currentColor" d="M12 6.38c1.42 0 2.69.49 3.69 1.44l2.77-2.77C16.81 3.55 14.62 2.62 12 2.62 8.2 2.62 4.93 4.84 3.34 7.85l3.28 2.49c.76-2.27 2.88-3.96 5.38-3.96z"/>
            </svg>
            Continue with Google
          </button>

          <p className="mt-8 font-mono text-[10px] uppercase tracking-widest text-white/40 leading-relaxed">
            By signing in you agree to our terms of service & privacy policy.
          </p>
        </div>
      </div>
    </div>
  );
}
