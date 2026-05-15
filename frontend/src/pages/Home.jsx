import { Link } from "react-router-dom";
import { ArrowRight, Sprout, Truck, ShieldCheck, Leaf } from "lucide-react";
import { products, plantCategories } from "../data/products";
import ProductCard from "../components/ProductCard";

const heroImg = "https://static.prod-images.emergentagent.com/jobs/69ffa0c5-510e-4708-9176-60922d7c10c4/images/c3bc15c3bca39b2aea6083d8f20a89a54fe0be3cafce094c4e94b8b01c68b0e0.png";
const collImg1 = "https://static.prod-images.emergentagent.com/jobs/69ffa0c5-510e-4708-9176-60922d7c10c4/images/22d4651cecff4a698f6611f81b0bf31ae302b32b867bc0916c17738ba14d496f.png";
const collImg2 = "https://static.prod-images.emergentagent.com/jobs/69ffa0c5-510e-4708-9176-60922d7c10c4/images/be40eab7aaf2fb30ca912c6c3e237fda771aad7c9f25f781da25e74d29f76594.png";

const categoryImages = {
  "Indoor Plants": "https://images.unsplash.com/photo-1680676960765-f18115aa7390?w=600&q=80",
  "Outdoor Plants": "https://images.unsplash.com/photo-1591958911259-bee2173bdccc?w=600&q=80",
  "Flowering Plants": "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&q=80",
  "Succulents & Cactus": "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&q=80",
  "Air Purifying Plants": "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=600&q=80",
  "Medicinal Plants": "https://images.unsplash.com/photo-1509223197845-458ac2f51bb6?w=600&q=80",
  "Fruit Plants": "https://images.unsplash.com/photo-1620812097820-a25c64639f4d?w=600&q=80",
  "Low Maintenance Plants": "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=600&q=80",
};

export default function Home() {
  const featured = products.filter(p => p.tags?.includes("popular") || p.tags?.includes("statement")).slice(0, 8);

  return (
    <div data-testid="home-page">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-20 pb-20 lg:pb-32 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 fade-up">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C25934] font-bold mb-6">
              <Sprout className="w-4 h-4" strokeWidth={1.8} /> Hand-grown · Earth-loved
            </span>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[#1A4331] leading-[0.95] tracking-tight">
              Bring the<br/>
              <span className="italic font-medium">forest</span> indoors.
            </h1>
            <p className="mt-8 text-lg text-[#4B5563] max-w-md leading-relaxed">
              Carefully nurtured plants for thoughtful homes — delivered fresh from our greenhouse, with a 30-day thrive guarantee.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/shop" className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#1A4331] text-white font-medium hover:bg-[#133224] transition-all hover:shadow-xl active:scale-95" data-testid="hero-shop-btn">
                Shop the collection
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
              </Link>
              <Link to="/shop/Indoor%20Plants" className="inline-flex items-center px-8 py-4 rounded-full bg-[#849C8D]/15 text-[#1A4331] font-medium hover:bg-[#849C8D]/25 transition-all" data-testid="hero-indoor-btn">
                Browse indoor
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <p className="font-display text-3xl text-[#1A4331] font-bold">200+</p>
                <p className="text-xs uppercase tracking-widest text-[#849C8D] mt-1">Varieties</p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#1A4331] font-bold">30d</p>
                <p className="text-xs uppercase tracking-widest text-[#849C8D] mt-1">Guarantee</p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#1A4331] font-bold">4.9★</p>
                <p className="text-xs uppercase tracking-widest text-[#849C8D] mt-1">12k reviews</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 fade-up delay-1">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden grain">
              <img src={heroImg} alt="Plant living room" className="w-full h-full object-cover" />
              <div className="absolute bottom-6 left-6 right-6 bg-white/85 backdrop-blur-xl rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#1A4331] grid place-items-center shrink-0">
                  <Leaf className="w-5 h-5 text-white" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="font-display text-lg text-[#1A4331] leading-tight">Plant of the week</p>
                  <p className="text-sm text-[#4B5563]">Monstera Deliciosa · from $38</p>
                </div>
                <Link to="/product/p1" className="ml-auto px-4 py-2 rounded-full bg-[#1A4331] text-white text-sm hover:bg-[#133224] transition-colors" data-testid="hero-potw-btn">Shop</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="bg-white border-y border-[#E5E7EB]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-3 gap-8">
          {[
            { icon: Truck, title: "Free delivery", desc: "On orders over $60" },
            { icon: ShieldCheck, title: "Thrive guarantee", desc: "30 days, no questions" },
            { icon: Leaf, title: "Carbon-neutral", desc: "Shipped sustainably" },
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-4">
              <f.icon className="w-8 h-8 text-[#1A4331]" strokeWidth={1.5} />
              <div>
                <p className="font-semibold text-[#1F2937]">{f.title}</p>
                <p className="text-sm text-[#849C8D]">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES — bento grid */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#C25934] font-bold mb-3">Explore</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#1A4331] tracking-tight">Shop by category</h2>
            </div>
            <Link to="/shop" className="text-sm font-medium text-[#1A4331] hover:text-[#C25934] inline-flex items-center gap-2 group" data-testid="view-all-categories">
              View all <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {plantCategories.map((cat, i) => (
              <Link
                key={cat}
                to={`/shop/${encodeURIComponent(cat)}`}
                data-testid={`category-tile-${i}`}
                className={`group relative overflow-hidden rounded-3xl bg-white border border-[#E5E7EB]/60 ${i === 0 ? "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto" : "aspect-[4/5]"}`}
              >
                <img src={categoryImages[cat]} alt={cat}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A4331]/80 via-[#1A4331]/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className={`font-display text-white leading-tight ${i === 0 ? "text-3xl md:text-4xl" : "text-xl"}`}>{cat}</p>
                  <p className="text-xs text-white/70 mt-1 uppercase tracking-widest">
                    {products.filter(p => p.category === cat).length} items
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="py-20 lg:py-24 bg-[#1A4331] text-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-stretch">
          <Link to="/shop/Succulents%20%26%20Cactus" className="group relative overflow-hidden rounded-3xl aspect-[4/5]" data-testid="collection-1">
            <img src={collImg1} alt="Succulent collection" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="text-xs uppercase tracking-[0.25em] text-[#C25934] font-bold mb-2">Collection 01</p>
              <h3 className="font-display text-3xl lg:text-4xl">The minimalists</h3>
              <p className="text-white/70 mt-2 text-sm">Sculpted succulents for desks & shelves</p>
            </div>
          </Link>
          <Link to="/shop/Flowering%20Plants" className="group relative overflow-hidden rounded-3xl aspect-[4/5]" data-testid="collection-2">
            <img src={collImg2} alt="Flowering collection" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="text-xs uppercase tracking-[0.25em] text-[#C25934] font-bold mb-2">Collection 02</p>
              <h3 className="font-display text-3xl lg:text-4xl">In full bloom</h3>
              <p className="text-white/70 mt-2 text-sm">Romantic florals & fragrant blooms</p>
            </div>
          </Link>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#C25934] font-bold mb-3">Hand-picked</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#1A4331] tracking-tight">This season's favourites</h2>
            </div>
            <Link to="/shop" className="text-sm font-medium text-[#1A4331] hover:text-[#C25934] inline-flex items-center gap-2 group" data-testid="view-all-products">
              View all <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-20 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-4xl sm:text-5xl text-[#1A4331] tracking-tight">Grow with us</h2>
          <p className="mt-4 text-[#4B5563] leading-relaxed">Plant care tips, new arrivals, and 10% off your first order.</p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto" data-testid="newsletter-form">
            <input type="email" placeholder="your@email.com" required
              className="flex-1 px-5 py-4 rounded-full bg-white border border-[#E5E7EB] focus:ring-2 focus:ring-[#849C8D]/50 focus:border-[#1A4331] outline-none" data-testid="newsletter-input" />
            <button className="px-8 py-4 rounded-full bg-[#1A4331] text-white font-medium hover:bg-[#133224] transition-all active:scale-95" data-testid="newsletter-submit">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}
