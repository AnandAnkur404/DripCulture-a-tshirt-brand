import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { ShoppingBag, Heart, User, Menu, X, Search } from "lucide-react";
import { logoutUser } from "../store/slices/authSlice";

export default function Header() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartCount = useSelector((s) => s.cart.items.reduce((sum, i) => sum + i.quantity, 0));
  const wishCount = useSelector((s) => s.wishlist.ids.length);
  const user = useSelector((s) => s.auth.user);

  const links = [
    { to: "/shop/men", label: "MEN" },
    { to: "/shop/women", label: "WOMEN" },
    { to: "/lookbook", label: "LOOKBOOK" },
    { to: "/shop", label: "SHOP ALL" },
  ];

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/");
  };

  return (
    <>
      {/* Marquee strip */}
      <div className="bg-[#FF2A00] text-white py-2 overflow-hidden border-b border-white/15" data-testid="marquee-strip">
        <div className="marquee whitespace-nowrap font-mono text-xs uppercase tracking-[0.3em]">
          {[1, 2].map((i) => (
            <span key={i} className="flex shrink-0">
              {Array(8).fill("DROP 01 LIVE · FREE SHIPPING OVER $100 · GENZ10 FOR 10% OFF · NEW ARRIVALS WEEKLY").map((t, k) => (
                <span key={k} className="px-8">{t}</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-[#050505]/85 backdrop-blur-md border-b border-white/15" data-testid="site-header">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between">
          <Link to="/" className="font-mono text-sm sm:text-base tracking-tight text-white hover:text-[#FF2A00] transition-colors" data-testid="logo-link">
            <span className="font-bold">DripCulture</span><span className="text-[#FF2A00]">.genZ</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                data-testid={`nav-${l.label.toLowerCase().replace(/\s+/g, '-')}`}
                className={({ isActive }) =>
                  `font-mono text-xs tracking-[0.25em] link-underline transition-colors ${
                    isActive ? "text-[#FF2A00]" : "text-white hover:text-white"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link to="/wishlist" className="relative p-3 hover:bg-white/5 transition-colors" data-testid="header-wishlist">
              <Heart className="w-5 h-5" strokeWidth={1.5} />
              {wishCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#FF2A00] text-[10px] font-mono w-4 h-4 grid place-items-center" data-testid="wishlist-count">{wishCount}</span>
              )}
            </Link>
            <Link to="/cart" className="relative p-3 hover:bg-white/5 transition-colors" data-testid="header-cart">
              <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#FF2A00] text-[10px] font-mono w-4 h-4 grid place-items-center" data-testid="cart-count">{cartCount}</span>
              )}
            </Link>

            {user ? (
              <div className="hidden lg:flex items-center gap-2 ml-2 pl-4 border-l border-white/15">
                <span className="font-mono text-xs uppercase tracking-widest text-white/60" data-testid="user-name">{user.name.split(' ')[0]}</span>
                <button onClick={handleLogout} data-testid="logout-btn"
                  className="font-mono text-xs uppercase tracking-widest text-white hover:text-[#FF2A00] transition-colors">
                  Out
                </button>
              </div>
            ) : (
              <Link to="/login" className="hidden lg:inline-flex items-center gap-1.5 px-5 py-3 ml-2 btn-secondary font-mono text-xs uppercase tracking-widest" data-testid="login-link">
                <User className="w-3.5 h-3.5" strokeWidth={1.5} /> Sign in
              </Link>
            )}

            <button onClick={() => setOpen(!open)} className="lg:hidden p-3" data-testid="mobile-menu-btn">
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-white/15 bg-[#050505]" data-testid="mobile-menu">
            <div className="px-6 py-6 flex flex-col gap-5">
              {links.map((l) => (
                <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="font-display text-2xl text-white" data-testid={`mobile-nav-${l.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  {l.label}
                </Link>
              ))}
              <div className="border-t border-white/15 pt-5">
                {user ? (
                  <button onClick={() => { handleLogout(); setOpen(false); }} className="font-mono text-xs uppercase tracking-widest text-[#FF2A00]" data-testid="mobile-logout">Sign out · {user.name}</button>
                ) : (
                  <Link to="/login" onClick={() => setOpen(false)} className="font-mono text-xs uppercase tracking-widest text-[#FF2A00]" data-testid="mobile-login">Sign in with Google</Link>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
