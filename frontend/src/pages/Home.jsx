import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import DropCountdown from "../components/DropCountdown";
import axios from "axios";
import { useState } from "react";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const hero = "https://static.prod-images.emergentagent.com/jobs/69ffa0c5-510e-4708-9176-60922d7c10c4/images/6e84f967ee63bcc5d1aa103f48249fe5c102ce794714c4772ce69e8f2031a41c.png";
const menCat = "https://images.unsplash.com/photo-1552168212-9ceb61083ba0?w=1200&q=85";
const womenCat = "https://images.unsplash.com/photo-1721637686340-de9f8cebda5a?w=1200&q=85";
const lookbook1 = "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=85";
const lookbook2 = "https://images.unsplash.com/photo-1721637635502-b0abaaa75edb?w=900&q=85";
const lookbook3 = "https://images.unsplash.com/photo-1590330297626-d7aff25a0431?w=900&q=85";

export default function Home() {
  const featured = products.slice(0, 8);
  const [email, setEmail] = useState("");
  const [subbing, setSubbing] = useState(false);

  const subscribe = async (e) => {
    e.preventDefault();
    setSubbing(true);
    try {
      await axios.post(`${API}/newsletter`, { email });
      toast.success("You're on the list. Drop incoming.");
      setEmail("");
    } catch {
      toast.error("Could not subscribe");
    } finally {
      setSubbing(false);
    }
  };

  return (
    <div data-testid="home-page">
      {/* HERO */}
      <section className="relative h-[88vh] min-h-[640px] overflow-hidden border-b border-white/15">
        <img src={hero} alt="DripCulture hero" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/70 via-transparent to-transparent" />

        <div className="relative h-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col justify-end pb-16 lg:pb-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#FF2A00] mb-6 fade-up">⬤ NEXT DROP LIVE IN</p>
          <DropCountdown className="mb-10 fade-up delay-1 border border-white/20 bg-black/30 backdrop-blur" />

          <h1 className="font-display text-[14vw] sm:text-[12vw] lg:text-[10vw] xl:text-[160px] leading-[0.85] tracking-tighter fade-up delay-2">
            WEAR<br/>
            <span className="italic font-normal text-[#FF2A00]" style={{ fontFamily: 'Space Mono', textTransform: 'none' }}>different.</span>
          </h1>

          <div className="mt-10 flex flex-wrap gap-4 fade-up delay-3">
            <Link to="/shop" className="inline-flex items-center gap-2 px-8 py-4 btn-primary font-mono text-xs uppercase tracking-widest" data-testid="hero-shop-btn">
              Shop the drop <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
            <Link to="/lookbook" className="inline-flex items-center gap-2 px-8 py-4 btn-secondary font-mono text-xs uppercase tracking-widest" data-testid="hero-lookbook-btn">
              View lookbook
            </Link>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2 border-b border-white/15" data-testid="gender-split">
        {[
          { to: "/shop/men", label: "MEN", img: menCat, count: products.filter(p => p.gender === 'men').length, testid: "split-men" },
          { to: "/shop/women", label: "WOMEN", img: womenCat, count: products.filter(p => p.gender === 'women').length, testid: "split-women" },
        ].map((s, i) => (
          <Link key={s.to} to={s.to} className={`relative aspect-[3/4] md:aspect-auto md:h-[70vh] group overflow-hidden ${i === 0 ? "md:border-r border-white/15" : ""}`} data-testid={s.testid}>
            <img src={s.img} alt={s.label} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105 grayscale group-hover:grayscale-0" />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
            <div className="relative h-full flex flex-col justify-between p-8 lg:p-12">
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/70">{String(i + 1).padStart(2, '0')} / 02</p>
              <div>
                <h2 className="font-display text-7xl sm:text-8xl lg:text-9xl text-white leading-none">{s.label}</h2>
                <div className="mt-4 flex items-center justify-between">
                  <p className="font-mono text-xs text-white/70 uppercase tracking-widest">{s.count} pieces</p>
                  <ArrowUpRight className="w-6 h-6 text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1.5} />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </section>

      <section className="py-20 lg:py-32 border-b border-white/15">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mb-4">⬤ DROP 01 — LIVE NOW</p>
              <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl leading-[0.9]">
                THE LAUNCH<br/>COLLECTION.
              </h2>
            </div>
            <Link to="/shop" className="font-mono text-xs uppercase tracking-widest text-white hover:text-[#FF2A00] inline-flex items-center gap-2 link-underline self-start md:self-end" data-testid="home-view-all">
              View all → <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 border-b border-white/15">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid md:grid-cols-3 gap-6 mb-12 items-end">
            <div className="md:col-span-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mb-4">LOOKBOOK</p>
              <h2 className="font-display text-6xl sm:text-7xl leading-[0.9]">SHOT ON<br/>THE STREETS.</h2>
            </div>
            <Link to="/lookbook" className="font-mono text-xs uppercase tracking-widest text-white hover:text-[#FF2A00] inline-flex items-center gap-2 link-underline" data-testid="home-lookbook-link">
              See the full lookbook → <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
          </div>

          <div className="grid grid-cols-6 gap-3 lg:gap-4 h-[80vh]">
            <div className="col-span-3 row-span-2 border border-white/10 overflow-hidden">
              <img src={lookbook1} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="col-span-3 border border-white/10 overflow-hidden">
              <img src={lookbook2} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="col-span-3 border border-white/10 overflow-hidden">
              <img src={lookbook3} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mb-4">DROP ALERTS</p>
          <h2 className="font-display text-5xl sm:text-7xl leading-[0.9]">
            FIRST IN.<br/>NEVER LAST OUT.
          </h2>
          <p className="mt-6 text-white/60 max-w-lg mx-auto leading-relaxed">
            Join the list. Get early access to drops, secret colorways, and 10% off your first order.
          </p>
          <form onSubmit={subscribe} className="mt-10 flex flex-col sm:flex-row gap-0 max-w-md mx-auto border border-white/20" data-testid="newsletter-form">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-5 py-4 bg-transparent text-white placeholder-white/40 focus:outline-none font-mono text-sm" data-testid="newsletter-input" />
            <button disabled={subbing} className="px-8 py-4 btn-primary font-mono text-xs uppercase tracking-widest disabled:opacity-50" data-testid="newsletter-submit">
              {subbing ? "..." : "Subscribe"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
