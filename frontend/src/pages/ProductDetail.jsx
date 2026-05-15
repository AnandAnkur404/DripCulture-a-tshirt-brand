import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { Heart, ShoppingBag, ArrowLeft, Sun, Droplet, Star } from "lucide-react";
import { getProductById, products } from "../data/products";
import { addToCart } from "../store/slices/cartSlice";
import { toggleWishlist } from "../store/slices/wishlistSlice";
import ProductCard from "../components/ProductCard";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function ProductDetail() {
  const { id } = useParams();
  const product = getProductById(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wished = useSelector((s) => s.wishlist.ids.includes(id));
  const token = useSelector((s) => s.auth.token);
  const user = useSelector((s) => s.auth.user);

  const [qty, setQty] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!product) return;
    axios.get(`${API}/reviews/${id}`).then(r => setReviews(r.data)).catch(() => {});
  }, [id, product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <p className="font-display text-3xl text-[#1A4331]">Plant not found</p>
        <Link to="/shop" className="mt-6 inline-block px-6 py-3 rounded-full bg-[#1A4331] text-white" data-testid="back-shop-link">Back to shop</Link>
      </div>
    );
  }

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) dispatch(addToCart(product));
    toast.success(`${qty} × ${product.name} added`);
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!token) { navigate("/login"); return; }
    setSubmitting(true);
    try {
      const { data } = await axios.post(
        `${API}/reviews`,
        { product_id: id, rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReviews([data, ...reviews]);
      setComment("");
      setRating(5);
      toast.success("Review posted");
    } catch (err) {
      toast.error("Could not post review");
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div data-testid="product-detail-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-[#4B5563] hover:text-[#1A4331]" data-testid="back-to-shop">
          <ArrowLeft className="w-4 h-4" /> Back to shop
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 pb-20">
        <div className="aspect-square rounded-3xl overflow-hidden bg-white">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" data-testid="product-image" />
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#C25934] font-bold mb-3">{product.category}</p>
          <h1 className="font-display text-4xl sm:text-5xl text-[#1A4331] tracking-tight" data-testid="product-name">{product.name}</h1>

          <div className="flex items-center gap-4 mt-4">
            <p className="text-3xl font-semibold text-[#1A4331]" data-testid="product-price">${product.price.toFixed(2)}</p>
            {avgRating && (
              <span className="flex items-center gap-1 text-sm text-[#4B5563]">
                <Star className="w-4 h-4 fill-[#C25934] text-[#C25934]" strokeWidth={0} />
                {avgRating} ({reviews.length})
              </span>
            )}
          </div>

          <p className="mt-6 text-[#4B5563] leading-relaxed" data-testid="product-description">{product.description}</p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#849C8D]/10 p-5">
              <Sun className="w-5 h-5 text-[#1A4331]" strokeWidth={1.5} />
              <p className="text-xs uppercase tracking-widest text-[#849C8D] mt-3 mb-1">Light</p>
              <p className="text-sm font-medium text-[#1F2937]">{product.light}</p>
            </div>
            <div className="rounded-2xl bg-[#849C8D]/10 p-5">
              <Droplet className="w-5 h-5 text-[#1A4331]" strokeWidth={1.5} />
              <p className="text-xs uppercase tracking-widest text-[#849C8D] mt-3 mb-1">Water</p>
              <p className="text-sm font-medium text-[#1F2937]">{product.water}</p>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex items-center bg-white border border-[#E5E7EB] rounded-full">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-11 h-11 grid place-items-center text-[#1A4331] hover:bg-[#849C8D]/10 rounded-full" data-testid="qty-decrease">−</button>
              <span className="w-10 text-center font-medium" data-testid="qty-display">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="w-11 h-11 grid place-items-center text-[#1A4331] hover:bg-[#849C8D]/10 rounded-full" data-testid="qty-increase">+</button>
            </div>
            <button onClick={handleAdd} className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#1A4331] text-white font-medium hover:bg-[#133224] active:scale-95 transition-all shadow-md hover:shadow-lg" data-testid="add-to-cart-btn">
              <ShoppingBag className="w-4 h-4" strokeWidth={1.8} /> Add to cart
            </button>
            <button onClick={() => { dispatch(toggleWishlist(id)); toast(wished ? "Removed" : "Added to wishlist"); }}
              className={`w-14 h-14 grid place-items-center rounded-full transition-all ${wished ? "bg-[#C25934] text-white" : "bg-white border border-[#E5E7EB] text-[#1A4331] hover:border-[#1A4331]"}`}
              data-testid="wishlist-btn">
              <Heart className="w-5 h-5" strokeWidth={1.8} fill={wished ? "currentColor" : "none"} />
            </button>
          </div>

          <p className="mt-6 text-sm text-[#849C8D]" data-testid="stock-info">In stock · ships in 2-3 days</p>
        </div>
      </div>

      {/* REVIEWS */}
      <section className="bg-white border-y border-[#E5E7EB]/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20" data-testid="reviews-section">
          <h2 className="font-display text-3xl sm:text-4xl text-[#1A4331] tracking-tight">Reviews</h2>

          {user ? (
            <form onSubmit={submitReview} className="mt-8 bg-[#FAF9F6] rounded-3xl p-6" data-testid="review-form">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map((n) => (
                  <button type="button" key={n} onClick={() => setRating(n)} data-testid={`rating-star-${n}`}>
                    <Star className={`w-6 h-6 ${n <= rating ? "fill-[#C25934] text-[#C25934]" : "text-[#E5E7EB]"}`} strokeWidth={1.5} />
                  </button>
                ))}
              </div>
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} required
                placeholder="Share your thoughts on this plant..." rows={3}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E5E7EB] focus:ring-2 focus:ring-[#849C8D]/50 outline-none text-sm" data-testid="review-comment" />
              <button disabled={submitting} className="mt-4 px-6 py-3 rounded-full bg-[#1A4331] text-white text-sm font-medium hover:bg-[#133224] disabled:opacity-50" data-testid="submit-review-btn">
                {submitting ? "Posting..." : "Post review"}
              </button>
            </form>
          ) : (
            <div className="mt-8 rounded-3xl bg-[#FAF9F6] p-6 text-sm text-[#4B5563]" data-testid="login-to-review">
              <Link to="/login" className="text-[#1A4331] font-medium hover:text-[#C25934]">Sign in</Link> to leave a review.
            </div>
          )}

          <div className="mt-10 space-y-6">
            {reviews.length === 0 && <p className="text-[#849C8D]" data-testid="no-reviews">Be the first to review this plant.</p>}
            {reviews.map((r) => (
              <div key={r.id} className="border-b border-[#E5E7EB] pb-6" data-testid={`review-${r.id}`}>
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-[#1F2937]">{r.user_name}</p>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map((n) => (
                      <Star key={n} className={`w-4 h-4 ${n <= r.rating ? "fill-[#C25934] text-[#C25934]" : "text-[#E5E7EB]"}`} strokeWidth={1.5} />
                    ))}
                  </div>
                </div>
                <p className="text-[#4B5563] leading-relaxed">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="font-display text-3xl sm:text-4xl text-[#1A4331] tracking-tight mb-10">You may also love</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
