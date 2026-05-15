import { useState, useMemo, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products, SIZES } from "../data/products";
import ProductCard from "../components/ProductCard";

const ALL_COLORS = [
  { name: "Black", hex: "#0A0A0A" },
  { name: "White", hex: "#F5F5F5" },
  { name: "Grey", hex: "#7C7C7C" },
  { name: "Red", hex: "#FF2A00" },
];

export default function Shop() {
  const { gender } = useParams();
  const [search, setSearch] = useState("");
  const [activeSize, setActiveSize] = useState(null);
  const [activeColor, setActiveColor] = useState(null);
  const [priceMax, setPriceMax] = useState(80);
  const [sort, setSort] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => { setShowFilters(false); }, [gender]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (gender) list = list.filter((p) => p.gender === gender);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.fit.toLowerCase().includes(q));
    }
    if (activeColor) {
      list = list.filter((p) => p.colors.some(c => c.name.toLowerCase().includes(activeColor.toLowerCase())));
    }
    list = list.filter((p) => p.price <= priceMax);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [gender, search, activeColor, priceMax, sort]);

  const title = gender === "men" ? "MEN" : gender === "women" ? "WOMEN" : "ALL DROPS";

  return (
    <div className="min-h-screen" data-testid="shop-page">
      <section className="border-b border-white/15">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mb-4">⬤ {gender ? `Category / ${gender}` : "All Categories"}</p>
          <h1 className="font-display text-7xl sm:text-8xl lg:text-9xl leading-[0.85]" data-testid="shop-title">{title}</h1>
          <p className="font-mono text-xs uppercase tracking-widest text-white/50 mt-6" data-testid="shop-count">{filtered.length} pieces · DROP 01</p>
        </div>
      </section>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-10 grid lg:grid-cols-12 gap-10">
        <aside className={`lg:col-span-3 ${showFilters ? "fixed inset-0 z-40 bg-[#050505] overflow-y-auto p-6" : "hidden lg:block"}`} data-testid="filters-sidebar">
          {showFilters && (
            <div className="flex items-center justify-between mb-8 lg:hidden">
              <h3 className="font-display text-3xl">FILTERS</h3>
              <button onClick={() => setShowFilters(false)} className="p-2" data-testid="close-filters"><X /></button>
            </div>
          )}

          <div className="mb-10">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-4">SEARCH</p>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" strokeWidth={1.5} />
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..." data-testid="search-input"
                className="w-full pl-10 pr-3 py-3 bg-transparent border border-white/20 focus:border-[#FF2A00] outline-none font-mono text-sm text-white placeholder-white/30" />
            </div>
          </div>

          <div className="mb-10">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-4">SIZE</p>
            <div className="grid grid-cols-5 gap-2">
              {SIZES.map((s) => (
                <button key={s} onClick={() => setActiveSize(activeSize === s ? null : s)}
                  data-testid={`filter-size-${s}`}
                  className={`py-2.5 font-mono text-xs border transition-colors ${activeSize === s ? "bg-white text-black border-white" : "border-white/20 text-white hover:border-white"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-10">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-4">COLOR</p>
            <div className="flex gap-3 flex-wrap">
              {ALL_COLORS.map((c) => (
                <button key={c.name} onClick={() => setActiveColor(activeColor === c.name ? null : c.name)}
                  data-testid={`filter-color-${c.name.toLowerCase()}`}
                  title={c.name} style={{ background: c.hex }}
                  className={`w-9 h-9 border-2 transition-all ${activeColor === c.name ? "border-[#FF2A00] scale-110" : "border-white/20 hover:border-white"}`} />
              ))}
            </div>
          </div>

          <div className="mb-10">
            <div className="flex justify-between mb-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">MAX PRICE</p>
              <span className="font-mono text-xs text-white" data-testid="price-display">${priceMax}</span>
            </div>
            <input type="range" min="20" max="80" step="2" value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="w-full accent-[#FF2A00]" data-testid="price-slider" />
          </div>

          <div className="mb-10">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-4">SORT</p>
            <select value={sort} onChange={(e) => setSort(e.target.value)} data-testid="sort-select"
              className="w-full px-3 py-3 bg-[#0A0A0A] border border-white/20 focus:border-[#FF2A00] outline-none font-mono text-xs uppercase tracking-widest text-white">
              <option value="featured">FEATURED</option>
              <option value="price-asc">PRICE LOW → HIGH</option>
              <option value="price-desc">PRICE HIGH → LOW</option>
              <option value="name">NAME A→Z</option>
            </select>
          </div>

          {(search || activeColor || priceMax < 80 || activeSize) && (
            <button onClick={() => { setSearch(""); setActiveColor(null); setActiveSize(null); setPriceMax(80); }}
              className="font-mono text-xs uppercase tracking-widest text-[#FF2A00] hover:text-white" data-testid="clear-filters">
              ✕ Clear all filters
            </button>
          )}
        </aside>

        <div className="lg:col-span-9">
          <button onClick={() => setShowFilters(true)} className="lg:hidden inline-flex items-center gap-2 px-5 py-3 border border-white/20 mb-6 font-mono text-xs uppercase tracking-widest" data-testid="mobile-filter-btn">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
          </button>

          {filtered.length === 0 ? (
            <div className="text-center py-32 border border-white/10" data-testid="empty-results">
              <p className="font-display text-4xl">NOTHING FITS.</p>
              <p className="font-mono text-xs uppercase tracking-widest text-white/50 mt-4">Try widening your search</p>
              <button onClick={() => { setSearch(""); setActiveColor(null); setActiveSize(null); setPriceMax(80); }}
                className="mt-8 px-6 py-3 btn-primary font-mono text-xs uppercase tracking-widest" data-testid="empty-clear-btn">
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-4">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
