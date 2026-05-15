import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const ids = useSelector((s) => s.wishlist.ids);
  const wished = products.filter((p) => ids.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20" data-testid="wishlist-page">
      <p className="text-xs uppercase tracking-[0.25em] text-[#C25934] font-bold mb-3">Saved</p>
      <h1 className="font-display text-4xl sm:text-5xl text-[#1A4331] tracking-tight">Your wishlist</h1>
      <p className="text-[#4B5563] mt-3">{wished.length} plants waiting for the right moment</p>

      {wished.length === 0 ? (
        <div className="text-center py-24 mt-12" data-testid="empty-wishlist">
          <Heart className="w-12 h-12 mx-auto text-[#849C8D] mb-6" strokeWidth={1.5} />
          <p className="font-display text-2xl text-[#1A4331]">Nothing saved yet</p>
          <Link to="/shop" className="mt-6 inline-block px-6 py-3 rounded-full bg-[#1A4331] text-white text-sm" data-testid="wishlist-shop-link">
            Discover plants
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 mt-12">
          {wished.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
