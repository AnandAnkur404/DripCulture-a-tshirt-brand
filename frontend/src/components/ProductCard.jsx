import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Heart, ShoppingBag } from "lucide-react";
import { addToCart } from "../store/slices/cartSlice";
import { toggleWishlist } from "../store/slices/wishlistSlice";
import { toast } from "sonner";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const wished = useSelector((s) => s.wishlist.ids.includes(product.id));

  const handleAdd = (e) => {
    e.preventDefault();
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart`);
  };

  const handleWish = (e) => {
    e.preventDefault();
    dispatch(toggleWishlist(product.id));
    toast(wished ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card group block bg-white rounded-3xl overflow-hidden border border-[#E5E7EB]/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)]" data-testid={`product-card-${product.id}`}>
      <div className="relative aspect-[4/5] bg-[#FAF9F6] overflow-hidden">
        <img src={product.image} alt={product.name} loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <button onClick={handleWish}
          className={`absolute top-4 right-4 w-10 h-10 rounded-full grid place-items-center backdrop-blur-md transition-all ${wished ? "bg-[#C25934] text-white" : "bg-white/80 text-[#1A4331] hover:bg-white"}`}
          data-testid={`wishlist-toggle-${product.id}`}>
          <Heart className="w-4 h-4" strokeWidth={1.8} fill={wished ? "currentColor" : "none"} />
        </button>
        {product.tags?.includes("popular") && (
          <span className="absolute top-4 left-4 rounded-full bg-[#C25934]/10 text-[#C25934] px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md" data-testid={`badge-${product.id}`}>Bestseller</span>
        )}
      </div>
      <div className="p-5 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-widest text-[#849C8D] mb-1">{product.category}</p>
          <h3 className="font-display text-lg text-[#1F2937] truncate">{product.name}</h3>
          <p className="text-base font-semibold text-[#1A4331] mt-1">${product.price.toFixed(2)}</p>
        </div>
        <button onClick={handleAdd}
          className="shrink-0 w-11 h-11 rounded-full bg-[#1A4331] text-white grid place-items-center hover:bg-[#133224] transition-all active:scale-95 shadow-md hover:shadow-lg"
          data-testid={`add-to-cart-${product.id}`}>
          <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
        </button>
      </div>
    </Link>
  );
}
