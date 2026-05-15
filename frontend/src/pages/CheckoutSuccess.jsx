import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { clearCart } from "../store/slices/cartSlice";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function CheckoutSuccess() {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");
  const dispatch = useDispatch();
  const [state, setState] = useState({ status: "pending", payment_status: "pending", amount_total: 0, currency: "usd" });

  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;
    let attempts = 0;
    const maxAttempts = 10;

    const poll = async () => {
      if (cancelled || attempts >= maxAttempts) return;
      attempts++;
      try {
        const { data } = await axios.get(`${API}/checkout/status/${sessionId}`);
        if (cancelled) return;
        setState(data);
        if (data.payment_status === "paid") {
          dispatch(clearCart());
          return;
        }
        if (data.status === "expired") return;
        setTimeout(poll, 2000);
      } catch {
        if (!cancelled) setTimeout(poll, 2000);
      }
    };
    poll();
    return () => { cancelled = true; };
  }, [sessionId, dispatch]);

  return (
    <div className="min-h-[80vh] grid place-items-center px-4 py-16" data-testid="checkout-success-page">
      <div className="max-w-md w-full text-center border border-white/15 p-12 bg-[#0A0A0A]">
        {state.payment_status === "paid" ? (
          <>
            <CheckCircle2 className="w-14 h-14 mx-auto text-[#FF2A00]" strokeWidth={1.5} />
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mt-6">⬤ CONFIRMED</p>
            <h1 className="font-display text-5xl mt-3" data-testid="success-title">ORDER LOCKED IN.</h1>
            <p className="mt-4 text-white/60 leading-relaxed">Your drops are on the way. Check your email for tracking.</p>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-white/40">Paid · ${state.amount_total.toFixed(2)} {state.currency?.toUpperCase()}</p>
            <Link to="/shop" className="mt-10 inline-block px-8 py-4 btn-primary font-mono text-xs uppercase tracking-widest" data-testid="continue-shopping-btn">
              Keep shopping →
            </Link>
          </>
        ) : state.status === "expired" ? (
          <>
            <XCircle className="w-14 h-14 mx-auto text-[#FF2A00]" strokeWidth={1.5} />
            <h1 className="font-display text-5xl mt-6">SESSION EXPIRED.</h1>
            <Link to="/cart" className="mt-8 inline-block px-8 py-4 btn-primary font-mono text-xs uppercase tracking-widest" data-testid="retry-cart-btn">
              Back to bag
            </Link>
          </>
        ) : (
          <>
            <Loader2 className="w-12 h-12 mx-auto text-[#FF2A00] animate-spin" strokeWidth={1.5} />
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mt-6">⬤ PROCESSING</p>
            <h1 className="font-display text-4xl mt-3" data-testid="checking-title">CONFIRMING...</h1>
            <p className="mt-4 text-white/60">Hang tight.</p>
          </>
        )}
      </div>
    </div>
  );
}
