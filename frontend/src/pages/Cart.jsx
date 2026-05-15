import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { removeFromCart, updateQuantity } from "../store/slices/cartSlice";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Cart() {
  const items = useSelector((s) => s.cart.items);
  const token = useSelector((s) => s.auth.token);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal > 60 || subtotal === 0 ? 0 : 8;
  const total = subtotal + shipping;

  const handleCheckout = async () => {
    if (!token) {
      toast.info("Please sign in to checkout");
      navigate("/login");
      return;
    }
    if (items.length === 0) return;
    setLoading(true);
    try {
      const { data } = await axios.post(
        `${API}/checkout/session`,
        { items, origin_url: window.location.origin },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      window.location.href = data.url;
    } catch (e) {
      toast.error("Could not start checkout");
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-32 text-center" data-testid="empty-cart">
        <ShoppingBag className="w-12 h-12 mx-auto text-[#849C8D] mb-6" strokeWidth={1.5} />
        <h1 className="font-display text-4xl text-[#1A4331] tracking-tight">Your cart is empty</h1>
        <p className="text-[#4B5563] mt-3">Time to find your next leafy companion.</p>
        <Link to="/shop" className="mt-8 inline-block px-8 py-4 rounded-full bg-[#1A4331] text-white font-medium hover:bg-[#133224] transition-all" data-testid="cart-shop-link">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen" data-testid="cart-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <p className="text-xs uppercase tracking-[0.25em] text-[#C25934] font-bold mb-3">Cart</p>
        <h1 className="font-display text-4xl sm:text-5xl text-[#1A4331] tracking-tight mb-12">Your basket</h1>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-4" data-testid="cart-items-list">
            {items.map((it) => (
              <div key={it.product_id} className="bg-white rounded-3xl p-4 sm:p-6 border border-[#E5E7EB]/60 flex gap-4 items-center" data-testid={`cart-item-${it.product_id}`}>
                <Link to={`/product/${it.product_id}`} className="shrink-0">
                  <img src={it.image} alt={it.name} className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${it.product_id}`} className="font-display text-xl text-[#1A4331] hover:text-[#C25934] block truncate">{it.name}</Link>
                  <p className="text-[#849C8D] text-sm mt-1">${it.price.toFixed(2)}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <button onClick={() => dispatch(updateQuantity({ product_id: it.product_id, quantity: it.quantity - 1 }))}
                      className="w-8 h-8 rounded-full border border-[#E5E7EB] grid place-items-center text-[#1A4331] hover:bg-[#849C8D]/10" data-testid={`qty-dec-${it.product_id}`}>
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-sm font-medium" data-testid={`qty-val-${it.product_id}`}>{it.quantity}</span>
                    <button onClick={() => dispatch(updateQuantity({ product_id: it.product_id, quantity: it.quantity + 1 }))}
                      className="w-8 h-8 rounded-full border border-[#E5E7EB] grid place-items-center text-[#1A4331] hover:bg-[#849C8D]/10" data-testid={`qty-inc-${it.product_id}`}>
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-[#1A4331]" data-testid={`item-total-${it.product_id}`}>${(it.price * it.quantity).toFixed(2)}</p>
                  <button onClick={() => dispatch(removeFromCart(it.product_id))}
                    className="mt-3 inline-flex items-center gap-1 text-xs text-[#849C8D] hover:text-[#C25934]" data-testid={`remove-${it.product_id}`}>
                    <X className="w-3 h-3" /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="bg-[#1A4331] text-[#FAF9F6] rounded-3xl p-8 sticky top-28" data-testid="cart-summary">
              <h2 className="font-display text-2xl mb-6">Order summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-white/70">Subtotal</span><span data-testid="subtotal">${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-white/70">Shipping</span><span data-testid="shipping-cost">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
              </div>
              <div className="border-t border-white/15 my-6"></div>
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span><span data-testid="cart-total">${total.toFixed(2)}</span>
              </div>
              <button onClick={handleCheckout} disabled={loading}
                className="mt-8 w-full px-6 py-4 rounded-full bg-[#C25934] text-white font-medium hover:bg-[#a64829] active:scale-95 transition-all disabled:opacity-50" data-testid="checkout-btn">
                {loading ? "Redirecting..." : "Checkout securely"}
              </button>
              <p className="text-xs text-white/50 text-center mt-4">Payments by Stripe · 100% secure</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
