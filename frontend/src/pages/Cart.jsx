import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { Minus, Plus, X, ShoppingBag, Tag } from "lucide-react";
import { removeFromCart, updateQuantity, cartItemKey } from "../store/slices/cartSlice";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Cart() {
  const items = useSelector((s) => s.cart.items);
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [checkingOut, setCheckingOut] = useState(false);
  const [applyingCoupon, setApplyingCoupon] = useState(false);

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const discount = appliedCoupon ? subtotal * (appliedCoupon.discount_percent / 100) : 0;
  const afterDiscount = subtotal - discount;
  const shipping = afterDiscount === 0 || afterDiscount > 100 ? 0 : 12;
  const total = afterDiscount + shipping;

  const applyCoupon = async () => {
    if (!coupon.trim()) return;
    setApplyingCoupon(true);
    try {
      const { data } = await axios.post(`${API}/coupons/validate`, { code: coupon.trim() });
      setAppliedCoupon(data);
      toast.success(`${data.code} applied · ${data.discount_percent}% off`);
    } catch {
      toast.error("Invalid coupon");
    } finally {
      setApplyingCoupon(false);
    }
  };

  const handleCheckout = async () => {
    if (!user) {
      toast.info("Sign in to checkout");
      navigate("/login");
      return;
    }
    if (items.length === 0) return;
    setCheckingOut(true);
    try {
      const { data } = await axios.post(
        `${API}/checkout/session`,
        {
          items,
          origin_url: window.location.origin,
          coupon: appliedCoupon?.code,
        },
        { withCredentials: true }
      );
      window.location.href = data.url;
    } catch {
      toast.error("Could not start checkout");
      setCheckingOut(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-32 text-center" data-testid="empty-cart">
        <ShoppingBag className="w-12 h-12 mx-auto text-white/30 mb-6" strokeWidth={1.5} />
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mb-3">EMPTY BAG</p>
        <h1 className="font-display text-6xl leading-[0.9]">NOTHING IN THE BAG.</h1>
        <p className="text-white/60 mt-4">Time to find your next favourite fit.</p>
        <Link to="/shop" className="mt-10 inline-block px-8 py-4 btn-primary font-mono text-xs uppercase tracking-widest" data-testid="cart-shop-link">
          Shop the drop
        </Link>
      </div>
    );
  }

  return (
    <div data-testid="cart-page">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-20">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mb-3">⬤ YOUR BAG / {items.length}</p>
        <h1 className="font-display text-7xl sm:text-8xl leading-[0.85] mb-12">THE BAG.</h1>

        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-px bg-white/10" data-testid="cart-items-list">
            {items.map((it) => {
              const key = cartItemKey(it);
              return (
                <div key={key} className="bg-[#050505] p-4 sm:p-6 flex gap-4 items-center" data-testid={`cart-item-${key}`}>
                  <Link to={`/product/${it.product_id}`} className="shrink-0">
                    <img src={it.image} alt={it.name} className="w-24 h-32 sm:w-28 sm:h-36 object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/product/${it.product_id}`} className="font-display text-xl hover:text-[#FF2A00] transition-colors block truncate">{it.name}</Link>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-white/50 mt-1">{it.size} · {it.color}</p>
                    <p className="font-mono text-sm mt-2">${it.price.toFixed(2)}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <button onClick={() => dispatch(updateQuantity({ key, quantity: it.quantity - 1 }))}
                        className="w-7 h-7 grid place-items-center border border-white/20 hover:bg-white/5" data-testid={`qty-dec-${key}`}>
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-mono text-sm tabular-nums w-5 text-center" data-testid={`qty-${key}`}>{it.quantity}</span>
                      <button onClick={() => dispatch(updateQuantity({ key, quantity: it.quantity + 1 }))}
                        className="w-7 h-7 grid place-items-center border border-white/20 hover:bg-white/5" data-testid={`qty-inc-${key}`}>
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-base" data-testid={`item-total-${key}`}>${(it.price * it.quantity).toFixed(2)}</p>
                    <button onClick={() => dispatch(removeFromCart(key))}
                      className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-white/50 hover:text-[#FF2A00]" data-testid={`remove-${key}`}>
                      <X className="w-3 h-3" /> Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-4">
            <div className="bg-[#0A0A0A] border border-white/15 p-8 lg:sticky lg:top-28" data-testid="cart-summary">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mb-2">⬤ ORDER</p>
              <h2 className="font-display text-3xl mb-8">SUMMARY.</h2>

              <div className="mb-8 pb-8 border-b border-white/10">
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-3">PROMO CODE</p>
                <div className="flex">
                  <input value={coupon} onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                    placeholder="GENZ10" disabled={!!appliedCoupon}
                    className="flex-1 px-3 py-2.5 bg-transparent border border-white/20 focus:border-[#FF2A00] outline-none font-mono text-sm disabled:opacity-50" data-testid="coupon-input" />
                  <button onClick={appliedCoupon ? () => { setAppliedCoupon(null); setCoupon(""); } : applyCoupon}
                    disabled={applyingCoupon}
                    className="px-4 btn-secondary font-mono text-xs uppercase tracking-widest disabled:opacity-50" data-testid="apply-coupon-btn">
                    {appliedCoupon ? "✕" : applyingCoupon ? "..." : "Apply"}
                  </button>
                </div>
                {appliedCoupon && (
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-[#FF2A00] inline-flex items-center gap-1" data-testid="coupon-applied">
                    <Tag className="w-3 h-3" /> {appliedCoupon.code} · {appliedCoupon.discount_percent}% off
                  </p>
                )}
                {!appliedCoupon && (
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-white/40">Try: GENZ10 · DROP20 · LAUNCH50</p>
                )}
              </div>

              <div className="space-y-3 font-mono text-sm">
                <div className="flex justify-between"><span className="text-white/50">Subtotal</span><span data-testid="subtotal">${subtotal.toFixed(2)}</span></div>
                {discount > 0 && <div className="flex justify-between text-[#FF2A00]"><span>Discount</span><span data-testid="discount">−${discount.toFixed(2)}</span></div>}
                <div className="flex justify-between"><span className="text-white/50">Shipping</span><span data-testid="shipping">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span></div>
              </div>

              <div className="border-t border-white/15 my-6"></div>

              <div className="flex justify-between font-mono text-xl">
                <span>TOTAL</span>
                <span data-testid="cart-total">${total.toFixed(2)}</span>
              </div>

              <button onClick={handleCheckout} disabled={checkingOut}
                className="mt-8 w-full px-6 py-4 btn-primary font-mono text-xs uppercase tracking-widest disabled:opacity-50" data-testid="checkout-btn">
                {checkingOut ? "Redirecting..." : "Checkout securely →"}
              </button>
              <p className="font-mono text-[9px] uppercase tracking-widest text-white/40 text-center mt-4">Payments by Stripe · SSL secured</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
