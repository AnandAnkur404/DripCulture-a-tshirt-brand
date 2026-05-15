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
  const [state, setState] = useState({ status: "pending", payment_status: "pending", amount_total: 0, attempts: 0 });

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
        setState({ ...data, attempts });
        if (data.payment_status === "paid") {
          dispatch(clearCart());
          return;
        }
        if (data.status === "expired") return;
        setTimeout(poll, 2000);
      } catch (e) {
        if (!cancelled) setTimeout(poll, 2000);
      }
    };
    poll();
    return () => { cancelled = true; };
  }, [sessionId, dispatch]);

  return (
    <div className="min-h-[80vh] grid place-items-center px-4 py-16" data-testid="checkout-success-page">
      <div className="max-w-md w-full text-center bg-white rounded-3xl p-12 border border-[#E5E7EB]/60">
        {state.payment_status === "paid" ? (
          <>
            <CheckCircle2 className="w-16 h-16 mx-auto text-[#1A4331]" strokeWidth={1.5} />
            <h1 className="mt-6 font-display text-4xl text-[#1A4331]" data-testid="success-title">Order confirmed</h1>
            <p className="mt-3 text-[#4B5563]">Thank you! Your plants are on their way.</p>
            <p className="mt-2 text-sm text-[#849C8D]">Paid · ${state.amount_total.toFixed(2)} {state.currency?.toUpperCase()}</p>
            <Link to="/shop" className="mt-8 inline-block px-8 py-4 rounded-full bg-[#1A4331] text-white font-medium hover:bg-[#133224] active:scale-95 transition-all" data-testid="continue-shopping-btn">
              Continue shopping
            </Link>
          </>
        ) : state.status === "expired" ? (
          <>
            <XCircle className="w-16 h-16 mx-auto text-[#C25934]" strokeWidth={1.5} />
            <h1 className="mt-6 font-display text-4xl text-[#1A4331]">Session expired</h1>
            <p className="mt-3 text-[#4B5563]">Please try checking out again.</p>
            <Link to="/cart" className="mt-8 inline-block px-8 py-4 rounded-full bg-[#1A4331] text-white font-medium" data-testid="retry-cart-btn">
              Back to cart
            </Link>
          </>
        ) : (
          <>
            <Loader2 className="w-12 h-12 mx-auto text-[#1A4331] animate-spin" strokeWidth={1.5} />
            <h1 className="mt-6 font-display text-3xl text-[#1A4331]" data-testid="checking-title">Confirming payment...</h1>
            <p className="mt-3 text-[#4B5563]">This will only take a moment.</p>
          </>
        )}
      </div>
    </div>
  );
}
