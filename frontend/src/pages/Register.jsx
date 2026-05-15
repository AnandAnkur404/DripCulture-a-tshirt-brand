import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, clearError } from "../store/slices/authSlice";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((s) => s.auth);

  useEffect(() => { dispatch(clearError()); }, [dispatch]);
  useEffect(() => { if (user) navigate("/"); }, [user, navigate]);

  const submit = async (e) => {
    e.preventDefault();
    const res = await dispatch(registerUser(form));
    if (registerUser.fulfilled.match(res)) navigate("/");
  };

  return (
    <div className="min-h-[85vh] grid lg:grid-cols-2" data-testid="register-page">
      <div className="flex items-center justify-center px-6 py-16 order-2 lg:order-1">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-4xl text-[#1A4331] tracking-tight">Join Verdant</h1>
          <p className="text-[#4B5563] mt-2 text-sm">Grow a greener life with us.</p>

          <form onSubmit={submit} className="mt-10 space-y-4">
            <div>
              <label className="text-xs uppercase tracking-widest text-[#849C8D] font-bold">Name</label>
              <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-2 w-full px-5 py-3 rounded-full bg-white border border-[#E5E7EB] focus:ring-2 focus:ring-[#849C8D]/50 focus:border-[#1A4331] outline-none" data-testid="reg-name" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-[#849C8D] font-bold">Email</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-2 w-full px-5 py-3 rounded-full bg-white border border-[#E5E7EB] focus:ring-2 focus:ring-[#849C8D]/50 focus:border-[#1A4331] outline-none" data-testid="reg-email" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-[#849C8D] font-bold">Password</label>
              <input type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="mt-2 w-full px-5 py-3 rounded-full bg-white border border-[#E5E7EB] focus:ring-2 focus:ring-[#849C8D]/50 focus:border-[#1A4331] outline-none" data-testid="reg-password" />
            </div>
            {error && <p className="text-sm text-[#C25934]" data-testid="register-error">{error}</p>}
            <button type="submit" disabled={loading}
              className="w-full px-8 py-4 rounded-full bg-[#1A4331] text-white font-medium hover:bg-[#133224] active:scale-95 transition-all disabled:opacity-50" data-testid="register-submit">
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="text-sm text-[#4B5563] mt-6">
            Already a member? <Link to="/login" className="text-[#1A4331] font-medium hover:text-[#C25934]" data-testid="link-login">Sign in</Link>
          </p>
        </div>
      </div>

      <div className="hidden lg:block relative overflow-hidden order-1 lg:order-2">
        <img src="https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=1200&q=85" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#1A4331]/40" />
        <div className="absolute bottom-12 left-12 right-12 text-[#FAF9F6]">
          <p className="text-xs uppercase tracking-[0.25em] text-[#FAF9F6]/70 mb-3">Become a member</p>
          <p className="font-display text-3xl leading-tight">Save your finds, track your orders, earn perks.</p>
        </div>
      </div>
    </div>
  );
}
