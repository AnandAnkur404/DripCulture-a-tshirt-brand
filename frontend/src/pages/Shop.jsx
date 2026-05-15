import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products, plantCategories } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const { category } = useParams();
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState(category ? decodeURIComponent(category) : "All");
  const [priceMax, setPriceMax] = useState(100);
  const [sort, setSort] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);

  // Sync URL category change
  useMemo(() => {
    setActiveCat(category ? decodeURIComponent(category) : "All");
  }, [category]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeCat !== "All") list = list.filter((p) => p.category === activeCat);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    list = list.filter((p) => p.price <= priceMax);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeCat, search, priceMax, sort]);

  return (
    <div className="min-h-screen bg-[#FAF9F6]" data-testid="shop-page">
      {/* Header strip */}
      <section className="border-b border-[#E5E7EB]/60 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-xs uppercase tracking-[0.25em] text-[#C25934] font-bold mb-3">Shop</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1A4331] tracking-tight">
            {activeCat === "All" ? "The whole garden" : activeCat}
          </h1>
          <p className="mt-4 text-[#4B5563]">{filtered.length} plants ready to find a home</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-12 gap-10">
        {/* Sidebar filters */}
        <aside className={`lg:col-span-3 ${showFilters ? "block fixed inset-0 z-40 bg-[#FAF9F6] overflow-y-auto p-6" : "hidden lg:block"}`} data-testid="filters-sidebar">
          {showFilters && (
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <h3 className="font-display text-2xl text-[#1A4331]">Filters</h3>
              <button onClick={() => setShowFilters(false)} className="p-2"><X /></button>
            </div>
          )}

          <div className="mb-8">
            <h4 className="text-xs uppercase tracking-widest text-[#849C8D] font-bold mb-4">Search</h4>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#849C8D]" strokeWidth={1.8} />
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Find a plant..." data-testid="search-input"
                className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#E5E7EB] focus:ring-2 focus:ring-[#849C8D]/50 focus:border-[#1A4331] outline-none text-sm" />
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-xs uppercase tracking-widest text-[#849C8D] font-bold mb-4">Category</h4>
            <div className="space-y-1">
              {["All", ...plantCategories].map((c) => (
                <button key={c} onClick={() => setActiveCat(c)} data-testid={`filter-cat-${c.replace(/\s+/g, '-')}`}
                  className={`block w-full text-left px-4 py-2 rounded-full text-sm transition-all ${activeCat === c ? "bg-[#1A4331] text-white" : "text-[#1F2937] hover:bg-[#849C8D]/15"}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-xs uppercase tracking-widest text-[#849C8D] font-bold">Max price</h4>
              <span className="text-sm font-semibold text-[#1A4331]" data-testid="price-display">${priceMax}</span>
            </div>
            <input type="range" min="10" max="100" step="2" value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="w-full accent-[#1A4331]" data-testid="price-slider" />
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-[#849C8D] font-bold mb-4">Sort</h4>
            <select value={sort} onChange={(e) => setSort(e.target.value)} data-testid="sort-select"
              className="w-full px-4 py-3 rounded-full bg-white border border-[#E5E7EB] focus:ring-2 focus:ring-[#849C8D]/50 outline-none text-sm">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A-Z</option>
            </select>
          </div>
        </aside>

        {/* Products grid */}
        <div className="lg:col-span-9">
          <button onClick={() => setShowFilters(true)} className="lg:hidden inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#E5E7EB] mb-6" data-testid="mobile-filter-btn">
            <SlidersHorizontal className="w-4 h-4" strokeWidth={1.8} /> Filters
          </button>

          {filtered.length === 0 ? (
            <div className="text-center py-32" data-testid="empty-results">
              <p className="font-display text-3xl text-[#1A4331]">No plants match your filters</p>
              <p className="text-[#4B5563] mt-2">Try widening your search</p>
              <button onClick={() => { setSearch(""); setActiveCat("All"); setPriceMax(100); }}
                className="mt-6 px-6 py-3 rounded-full bg-[#1A4331] text-white text-sm" data-testid="clear-filters-btn">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
