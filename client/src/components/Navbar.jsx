import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Home,
  Info,
  Headset,
  LogIn,
  UserPlus,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Home", to: "/", end: true, icon: Home },
  { label: "About", to: "/about", end: false, icon: Info },
  { label: "Contact", to: "/contact", end: false, icon: Headset },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    if (isMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  const getDesktopLinkClass = ({ isActive }) =>
    `group inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-bold transition-all duration-200 ${
      isActive
        ? "bg-indigo-50 text-indigo-600"
        : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-900"
    }`;

  const getMobileLinkClass = ({ isActive }) =>
    `flex items-center justify-between rounded-xl px-4 py-3 text-base font-bold transition-all duration-200 ${
      isActive
        ? "bg-indigo-50 text-indigo-600 ring-1 ring-indigo-200/80"
        : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-900"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? "border-slate-200/90 bg-white/95 shadow-sm shadow-slate-900/5 backdrop-blur-lg"
          : "border-slate-200/60 bg-white/80 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group inline-flex items-center gap-2.5 text-2xl font-extrabold tracking-tight text-slate-900 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-600/25 transition-transform duration-200 group-hover:scale-105">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="text-slate-900">
            Qevora<span className="text-indigo-600">.</span>
          </span>
        </Link>

        {/* Desktop Center Navigation */}
        <ul className="hidden items-center gap-1.5 md:flex">
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={getDesktopLinkClass}
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={`h-4 w-4 transition-colors ${
                          isActive
                            ? "text-indigo-600"
                            : "text-slate-500 group-hover:text-slate-900"
                        }`}
                      />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>

        {/* Desktop Right Action Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Blue Login Button */}
          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-all duration-200 hover:bg-blue-700 hover:shadow-md hover:shadow-blue-600/30 active:scale-[0.99]"
          >
            <LogIn className="h-4 w-4" />
            <span>Login</span>
          </Link>

          {/* Green Sign Up Button */}
          <Link
            to="/register"
            className="group inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4.5 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:bg-emerald-700 hover:shadow-md hover:shadow-emerald-600/30 active:scale-[0.99]"
          >
            <UserPlus className="h-4 w-4" />
            <span>Sign Up</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>

        {/* Mobile Dropdown Navigation */}
        {isMenuOpen && (
          <div className="absolute left-0 top-full w-full border-b border-slate-200 bg-white/98 px-4 pb-6 pt-4 shadow-xl shadow-slate-900/10 backdrop-blur-lg sm:px-6 md:hidden">
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={closeMenu}
                    className={getMobileLinkClass}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-indigo-600" />
                      <span>{item.label}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </NavLink>
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
              {/* Mobile Blue Login Button */}
              <Link
                to="/login"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition hover:bg-blue-700"
              >
                <LogIn className="h-4 w-4" />
                <span>Login</span>
              </Link>

              {/* Mobile Green Sign Up Button */}
              <Link
                to="/register"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition hover:bg-emerald-700"
              >
                <UserPlus className="h-4 w-4" />
                <span>Sign Up</span>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;