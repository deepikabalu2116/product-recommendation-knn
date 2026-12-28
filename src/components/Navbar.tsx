import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { User } from "../App";

interface NavbarProps {
  user: User | null;
  setUser: (user: User | null) => void;
}

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Recommend", to: "/recommend" },
  { label: "Wishlist", to: "/wishlist" },
  { label: "About", to: "/about" },
];

export default function Navbar({ user, setUser }: NavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST", credentials: "include" });
    setUser(null);
    setMobileOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0C0F]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-2xl font-semibold tracking-tight text-[#F5F2EB] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
        >
          Product Recommender
        </Link>

        {/* Zone 2: Primary Nav Links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                  active
                    ? "text-[#D4AF37] border-[#D4AF37]"
                    : "text-[#A8A298] border-transparent hover:text-[#F5F2EB]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action Area */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-[#9E988E] whitespace-nowrap">
                Welcome, <span className="text-[#F5F2EB] font-semibold">{user.username}</span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2 text-xs font-semibold tracking-wide rounded-lg border border-white/15 text-[#F5F2EB] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="px-5 py-2 text-xs font-semibold tracking-wide rounded-lg bg-[#D4AF37] text-[#0B0C0F] hover:bg-[#E6C86E] transition-colors whitespace-nowrap shrink-0"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="md:hidden p-2 rounded-lg border border-white/10 text-[#F5F2EB] hover:border-[#D4AF37]/50 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0B0C0F] px-4 py-4 space-y-3">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#14161B] text-[#D4AF37]"
                      : "text-[#A8A298] hover:text-[#F5F2EB] hover:bg-[#14161B]/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-white/10 flex items-center justify-between">
            {user ? (
              <>
                <span className="text-sm text-[#9E988E]">
                  Welcome, <strong className="text-[#F5F2EB]">{user.username}</strong>
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-white/15 text-[#F5F2EB] hover:border-[#D4AF37]"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3 w-full">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#D4AF37] text-[#0B0C0F]"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center px-4 py-2.5 text-xs font-semibold rounded-lg border border-white/15 text-[#F5F2EB]"
                >
                  Create Account
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
