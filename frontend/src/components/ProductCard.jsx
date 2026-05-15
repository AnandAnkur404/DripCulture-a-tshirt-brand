import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Heart } from "lucide-react";
import { toggleWishlist } from "../store/slices/wishlistSlice";
import { toast } from "sonner";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const wished = useSelector((s) => s.wishlist.ids.includes(product.id));

  const handleWish = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product.id));
    toast(wished ? "Removed from wishlist" : "Saved to wishlist");
  };

  return (
    <Link to={`/product/${product.id}`} className="group block border border-white/10 hover:border-[#FF2A00] transition-colors" data-testid={`product-card-${product.id}`}>
      <div className="relative aspect-[4/5] bg-[#0A0A0A] overflow-hidden">
        <img src={product.image} alt={product.name} loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[800ms] group-hover:scale-[1.04]" />
        <button onClick={handleWish}
          className={`absolute top-3 right-3 w-9 h-9 grid place-items-center transition-colors ${wished ? "bg-[#FF2A00] text-white" : "bg-[#050505]/70 text-white hover:bg-[#FF2A00]"}`}
          data-testid={`wishlist-toggle-${product.id}`}>
          <Heart className="w-3.5 h-3.5" strokeWidth={1.8} fill={wished ? "currentColor" : "none"} />
        </button>
        {product.tags?.includes("bestseller") && (
          <span className="absolute top-3 left-3 font-mono text-[9px] uppercase tracking-widest bg-white text-black px-2 py-1" data-testid={`badge-best-${product.id}`}>BESTSELLER</span>
        )}
        {product.tags?.includes("limited") && (
          <span className="absolute top-3 left-3 font-mono text-[9px] uppercase tracking-widest bg-[#FF2A00] text-white px-2 py-1" data-testid={`badge-limited-${product.id}`}>LIMITED</span>
        )}
        {product.tags?.includes("new") && (
          <span className="absolute top-3 left-3 font-mono text-[9px] uppercase tracking-widest bg-black text-white border border-white/30 px-2 py-1" data-testid={`badge-new-${product.id}`}>NEW</span>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-[#050505]/0 group-hover:bg-[#050505]/90 transition-colors duration-300 p-4 translate-y-full group-hover:translate-y-0">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white">View product →</p>
        </div>
      </div>
      <div className="border-t border-white/10 p-4 flex items-center justify-between">
        <div className="min-w-0">
          <p className="font-display text-base text-white truncate">{product.name}</p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/50 mt-0.5">{product.drop}</p>
        </div>
        <p className="font-mono text-sm shrink-0 ml-3">${product.price}</p>
      </div>
    </Link>
  );
}
