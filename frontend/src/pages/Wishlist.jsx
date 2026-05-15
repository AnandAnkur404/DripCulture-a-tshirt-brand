import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const ids = useSelector((s) => s.wishlist.ids);
  const wished = products.filter((p) => ids.includes(p.id));

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-20" data-testid="wishlist-page">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mb-3">⬤ SAVED / {wished.length}</p>
      <h1 className="font-display text-7xl sm:text-8xl leading-[0.85]">WISHLIST.</h1>

      {wished.length === 0 ? (
        <div className="text-center py-24 mt-12 border border-white/10" data-testid="empty-wishlist">
          <Heart className="w-12 h-12 mx-auto text-white/30 mb-6" strokeWidth={1.5} />
          <p className="font-display text-4xl">NOTHING SAVED.</p>
          <Link to="/shop" className="mt-8 inline-block px-6 py-3 btn-primary font-mono text-xs uppercase tracking-widest" data-testid="wishlist-shop-link">
            Find your fit
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mt-12">
          {wished.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
