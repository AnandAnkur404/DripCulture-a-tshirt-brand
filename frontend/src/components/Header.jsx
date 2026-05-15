import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ShoppingBag, Heart, User, Menu, X, Leaf } from "lucide-react";
import { useState } from "react";
import { logout } from "../store/slices/authSlice";

export default function Header() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartCount = useSelector((s) => s.cart.items.reduce((sum, i) => sum + i.quantity, 0));
  const wishCount = useSelector((s) => s.wishlist.ids.length);
  const user = useSelector((s) => s.auth.user);

  const links = [
    { to: "/", label: "Home" },
    { to: "/shop", label: "Shop" },
    { to: "/wishlist", label: "Wishlist" },
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 glass-header border-b border-[#E5E7EB]/60" data-testid="site-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2" data-testid="logo-link">
          <Leaf className="w-6 h-6 text-[#1A4331]" strokeWidth={1.8} />
          <span className="font-display text-2xl font-bold text-[#1A4331] tracking-tight">Verdant</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={`nav-${l.label.toLowerCase()}`}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors ${
                  isActive ? "text-[#1A4331]" : "text-[#4B5563] hover:text-[#1A4331]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <Link to="/wishlist" className="relative p-2 rounded-full hover:bg-[#849C8D]/10 transition-colors" data-testid="wishlist-icon-btn">
            <Heart className="w-5 h-5 text-[#1A4331]" strokeWidth={1.5} />
            {wishCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#C25934] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center" data-testid="wishlist-count">{wishCount}</span>
            )}
          </Link>
          <Link to="/cart" className="relative p-2 rounded-full hover:bg-[#849C8D]/10 transition-colors" data-testid="cart-icon-btn">
            <ShoppingBag className="w-5 h-5 text-[#1A4331]" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#C25934] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center" data-testid="cart-count">{cartCount}</span>
            )}
          </Link>

          {user ? (
            <div className="hidden md:flex items-center gap-3">
              <span className="text-sm text-[#4B5563]" data-testid="user-greeting">Hi, {user.name.split(' ')[0]}</span>
              <button onClick={handleLogout} data-testid="logout-btn"
                className="text-sm font-medium text-[#1A4331] hover:text-[#C25934] transition-colors">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1A4331] text-white text-sm font-medium hover:bg-[#133224] transition-all hover:shadow-lg active:scale-95" data-testid="login-link">
              <User className="w-4 h-4" strokeWidth={1.8} /> Sign in
            </Link>
          )}

          <button onClick={() => setOpen(!open)} className="md:hidden p-2" data-testid="mobile-menu-btn">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#E5E7EB]/60 bg-[#FAF9F6]" data-testid="mobile-menu">
          <div className="px-6 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-base text-[#1F2937] font-medium" data-testid={`mobile-nav-${l.label.toLowerCase()}`}>
                {l.label}
              </Link>
            ))}
            {user ? (
              <button onClick={() => { handleLogout(); setOpen(false); }} className="text-base text-[#C25934] font-medium text-left" data-testid="mobile-logout">Logout</button>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="text-base text-[#1A4331] font-medium" data-testid="mobile-login">Sign in</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
