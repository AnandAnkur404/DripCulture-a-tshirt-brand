import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { Heart, ShoppingBag, ArrowLeft, Ruler, Star } from "lucide-react";
import { getProductById, products, SIZES } from "../data/products";
import { addToCart } from "../store/slices/cartSlice";
import { toggleWishlist } from "../store/slices/wishlistSlice";
import SizeGuideModal from "../components/SizeGuideModal";
import ProductCard from "../components/ProductCard";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const product = getProductById(id);
  const wished = useSelector((s) => s.wishlist.ids.includes(id));
  const user = useSelector((s) => s.auth.user);

  const [size, setSize] = useState(null);
  const [colorIdx, setColorIdx] = useState(0);
  const [showGuide, setShowGuide] = useState(false);

  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!product) return;
    axios.get(`${API}/reviews/${id}`).then(r => setReviews(r.data)).catch(() => {});
    setSize(null);
    setColorIdx(0);
  }, [id, product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <p className="font-display text-5xl">404 / NOT FOUND</p>
        <Link to="/shop" className="mt-8 inline-block px-6 py-3 btn-primary font-mono text-xs uppercase tracking-widest" data-testid="back-shop-link">Back to shop</Link>
      </div>
    );
  }

  const activeColor = product.colors[colorIdx];

  const handleAdd = () => {
    if (!size) {
      toast.error("Pick a size first");
      return;
    }
    dispatch(addToCart({ product, size, color: activeColor.name, image: activeColor.image }));
    toast.success(`${product.name} · ${size} · ${activeColor.name} added`);
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) { navigate("/login"); return; }
    setSubmitting(true);
    try {
      const { data } = await axios.post(
        `${API}/reviews`,
        { product_id: id, rating, comment },
        { withCredentials: true }
      );
      setReviews([data, ...reviews]);
      setComment("");
      setRating(5);
      toast.success("Review posted");
    } catch {
      toast.error("Could not post review");
    } finally {
      setSubmitting(false);
    }
  };

  const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;
  const related = products.filter((p) => p.gender === product.gender && p.id !== product.id).slice(0, 4);

  return (
    <div data-testid="product-detail-page">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-6 border-b border-white/10">
        <Link to="/shop" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/60 hover:text-white" data-testid="back-to-shop">
          <ArrowLeft className="w-3.5 h-3.5" /> Back / Shop
        </Link>
      </div>

      <div className="max-w-[1600px] mx-auto grid lg:grid-cols-2 border-b border-white/15">
        <div className="aspect-square lg:aspect-auto lg:h-[88vh] border-r border-white/10 bg-[#0A0A0A]">
          <img src={activeColor.image} alt={product.name} className="w-full h-full object-cover" data-testid="product-image" />
        </div>

        <div className="p-6 lg:p-12 xl:p-16 lg:sticky lg:top-28 lg:h-fit">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mb-3">{product.drop}</p>
          <h1 className="font-display text-5xl lg:text-6xl leading-[0.9]" data-testid="product-name">{product.name}</h1>

          <div className="flex items-center justify-between mt-6">
            <p className="font-mono text-2xl" data-testid="product-price">${product.price}.00</p>
            {avg && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white/70">
                <Star className="w-4 h-4 fill-[#FF2A00] text-[#FF2A00]" strokeWidth={0} />
                {avg} <span className="text-white/40">/ {reviews.length}</span>
              </span>
            )}
          </div>

          <p className="text-white/70 mt-8 leading-relaxed" data-testid="product-description">{product.description}</p>

          <div className="mt-8 grid grid-cols-2 gap-px bg-white/10">
            <div className="bg-[#050505] p-4">
              <p className="font-mono text-[9px] uppercase tracking-widest text-white/50">FIT</p>
              <p className="text-sm mt-1">{product.fit}</p>
            </div>
            <div className="bg-[#050505] p-4">
              <p className="font-mono text-[9px] uppercase tracking-widest text-white/50">MATERIAL</p>
              <p className="text-sm mt-1">{product.material}</p>
            </div>
          </div>

          <div className="mt-10">
            <div className="flex items-center justify-between mb-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">COLOR — <span className="text-white">{activeColor.name}</span></p>
            </div>
            <div className="flex gap-3">
              {product.colors.map((c, i) => (
                <button key={c.name} onClick={() => setColorIdx(i)}
                  data-testid={`color-${c.name.toLowerCase().replace(/\s+/g, '-')}`}
                  title={c.name} style={{ background: c.hex }}
                  className={`w-12 h-12 border-2 transition-all ${i === colorIdx ? "border-[#FF2A00]" : "border-white/15 hover:border-white"}`} />
              ))}
            </div>
          </div>

          <div className="mt-10">
            <div className="flex items-center justify-between mb-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">SIZE</p>
              <button onClick={() => setShowGuide(true)} className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-white/70 hover:text-[#FF2A00]" data-testid="open-size-guide">
                <Ruler className="w-3.5 h-3.5" /> Size guide
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {SIZES.map((s) => (
                <button key={s} onClick={() => setSize(s)}
                  data-testid={`size-${s}`}
                  className={`py-3 font-mono text-xs border transition-colors ${size === s ? "bg-white text-black border-white" : "border-white/20 text-white hover:border-white"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 flex gap-3">
            <button onClick={handleAdd}
              className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-5 btn-primary font-mono text-xs uppercase tracking-widest"
              data-testid="add-to-cart-btn">
              <ShoppingBag className="w-4 h-4" strokeWidth={1.8} /> Add to bag · ${product.price}
            </button>
            <button onClick={() => { dispatch(toggleWishlist(id)); toast(wished ? "Removed" : "Saved"); }}
              className={`w-14 grid place-items-center border transition-colors ${wished ? "bg-[#FF2A00] text-white border-[#FF2A00]" : "border-white/20 hover:border-white"}`}
              data-testid="wishlist-btn">
              <Heart className="w-5 h-5" strokeWidth={1.5} fill={wished ? "currentColor" : "none"} />
            </button>
          </div>

          <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-white/40" data-testid="ship-info">⬤ In stock · ships in 2-3 business days</p>
        </div>
      </div>

      <section className="border-b border-white/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-20" data-testid="reviews-section">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mb-3">⬤ Reviews / {reviews.length}</p>
          <h2 className="font-display text-5xl sm:text-6xl">WHAT THEY SAY.</h2>

          {user ? (
            <form onSubmit={submitReview} className="mt-10 border border-white/15 p-6" data-testid="review-form">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map((n) => (
                  <button type="button" key={n} onClick={() => setRating(n)} data-testid={`rating-${n}`}>
                    <Star className={`w-6 h-6 ${n <= rating ? "fill-[#FF2A00] text-[#FF2A00]" : "text-white/20"}`} strokeWidth={1.5} />
                  </button>
                ))}
              </div>
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} required rows={3}
                placeholder="Tell the streets what you think..."
                className="w-full px-4 py-3 bg-transparent border border-white/15 focus:border-[#FF2A00] outline-none text-sm text-white placeholder-white/30" data-testid="review-comment" />
              <button disabled={submitting} className="mt-4 px-6 py-3 btn-primary font-mono text-xs uppercase tracking-widest disabled:opacity-50" data-testid="submit-review-btn">
                {submitting ? "Posting..." : "Post review"}
              </button>
            </form>
          ) : (
            <div className="mt-10 border border-white/15 p-6 text-sm text-white/60" data-testid="login-to-review">
              <Link to="/login" className="text-[#FF2A00] hover:text-white">Sign in</Link> to leave a review.
            </div>
          )}

          <div className="mt-12 space-y-8">
            {reviews.length === 0 && <p className="font-mono text-xs uppercase tracking-widest text-white/40" data-testid="no-reviews">— No reviews yet. Be the first.</p>}
            {reviews.map((r) => (
              <div key={r.id} className="border-b border-white/10 pb-6" data-testid={`review-${r.id}`}>
                <div className="flex items-center justify-between mb-2">
                  <p className="font-mono text-xs uppercase tracking-widest">{r.user_name}</p>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map((n) => (
                      <Star key={n} className={`w-3.5 h-3.5 ${n <= r.rating ? "fill-[#FF2A00] text-[#FF2A00]" : "text-white/20"}`} strokeWidth={1.5} />
                    ))}
                  </div>
                </div>
                <p className="text-white/70 leading-relaxed">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-20">
          <h2 className="font-display text-5xl sm:text-6xl mb-12">MORE FROM THE DROP.</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      <SizeGuideModal open={showGuide} onClose={() => setShowGuide(false)} />
    </div>
  );
}
