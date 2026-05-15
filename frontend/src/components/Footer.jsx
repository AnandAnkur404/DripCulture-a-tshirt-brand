import { Leaf, Instagram, Twitter, Facebook } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#1A4331] text-[#FAF9F6] mt-32" data-testid="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Leaf className="w-6 h-6" strokeWidth={1.8} />
            <span className="font-display text-2xl font-bold">Verdant</span>
          </div>
          <p className="text-[#FAF9F6]/70 max-w-sm leading-relaxed">
            Hand-picked, expertly-grown plants delivered to your door. Each plant comes with a 30-day thrive guarantee.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-[#849C8D] mb-4">Shop</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/shop" className="hover:text-[#C25934] transition-colors">All Plants</Link></li>
            <li><Link to="/shop/Indoor%20Plants" className="hover:text-[#C25934] transition-colors">Indoor</Link></li>
            <li><Link to="/shop/Outdoor%20Plants" className="hover:text-[#C25934] transition-colors">Outdoor</Link></li>
            <li><Link to="/shop/Flowering%20Plants" className="hover:text-[#C25934] transition-colors">Flowering</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-[#849C8D] mb-4">Follow</h4>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#C25934] transition-colors"><Instagram className="w-5 h-5" strokeWidth={1.5} /></a>
            <a href="#" className="hover:text-[#C25934] transition-colors"><Twitter className="w-5 h-5" strokeWidth={1.5} /></a>
            <a href="#" className="hover:text-[#C25934] transition-colors"><Facebook className="w-5 h-5" strokeWidth={1.5} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-[#FAF9F6]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-xs text-[#FAF9F6]/50 flex flex-col sm:flex-row gap-2 justify-between">
          <span>© 2026 Verdant. All rights reserved.</span>
          <span>Grown with care · Shipped with love</span>
        </div>
      </div>
    </footer>
  );
}
