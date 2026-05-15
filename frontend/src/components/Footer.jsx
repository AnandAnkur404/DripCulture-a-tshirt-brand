import { Link } from "react-router-dom";
import { Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/15 mt-32" data-testid="site-footer">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="py-20 grid md:grid-cols-12 gap-10 border-b border-white/10">
          <div className="md:col-span-5">
            <p className="font-mono text-sm">
              <span className="font-bold">DripCulture</span><span className="text-[#FF2A00]">.genZ</span>
            </p>
            <h2 className="font-display text-5xl sm:text-6xl mt-6 leading-[0.9]">
              WEAR<br/>
              <span className="text-[#FF2A00]">DIFFERENT.</span>
            </h2>
            <p className="text-white/60 mt-6 max-w-sm leading-relaxed">
              Oversized tees for the ones who refuse to blend in. Hand-printed, limited drops, global shipping.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-4">Shop</p>
            <ul className="space-y-3 font-mono text-xs uppercase tracking-wider">
              <li><Link to="/shop/men" className="hover:text-[#FF2A00] transition-colors">Men</Link></li>
              <li><Link to="/shop/women" className="hover:text-[#FF2A00] transition-colors">Women</Link></li>
              <li><Link to="/shop" className="hover:text-[#FF2A00] transition-colors">All Drops</Link></li>
              <li><Link to="/lookbook" className="hover:text-[#FF2A00] transition-colors">Lookbook</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-4">Help</p>
            <ul className="space-y-3 font-mono text-xs uppercase tracking-wider">
              <li><a href="#" className="hover:text-[#FF2A00] transition-colors">Size guide</a></li>
              <li><a href="#" className="hover:text-[#FF2A00] transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-[#FF2A00] transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-[#FF2A00] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-4">Follow</p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 grid place-items-center border border-white/15 hover:bg-[#FF2A00] hover:border-[#FF2A00] transition-colors"><Instagram className="w-4 h-4" strokeWidth={1.5} /></a>
              <a href="#" className="w-10 h-10 grid place-items-center border border-white/15 hover:bg-[#FF2A00] hover:border-[#FF2A00] transition-colors"><Twitter className="w-4 h-4" strokeWidth={1.5} /></a>
            </div>
          </div>
        </div>

        <div className="py-6 font-mono text-[10px] uppercase tracking-widest text-white/40 flex flex-col sm:flex-row gap-2 justify-between">
          <span>© 2026 DripCulture.genZ · ALL RIGHTS RESERVED</span>
          <span>MADE FOR THE STREETS</span>
        </div>
      </div>
    </footer>
  );
}
