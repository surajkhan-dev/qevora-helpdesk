
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive
        ? "font-semibold text-primary"
        : "text-text-muted hover:text-primary"
    }`;

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/", { replace: true });
  };

  const renderNavLinks = (mobile = false) => (
    <>
      {isAuthenticated ? (
        <>
          <NavLink
            to="/dashboard"
            onClick={closeMenu}
            className={navLinkClass}
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/create-ticket"
            onClick={closeMenu}
            className={navLinkClass}
          >
            Create Ticket
          </NavLink>

          <span className="text-text-muted">
            {user?.name || user?.email}
          </span>

          <button
            type="button"
            onClick={handleLogout}
            className={`rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white transition hover:bg-red-700 ${
              mobile ? "w-full text-center" : ""
            }`}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={navLinkClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            onClick={closeMenu}
            className={navLinkClass}
          >
            About
          </NavLink>

          <NavLink
            to="/login"
            onClick={closeMenu}
            className={navLinkClass}
          >
            Login
          </NavLink>

          <Link
            to="/register"
            onClick={closeMenu}
            className="rounded-lg bg-primary px-5 py-2.5 text-center font-semibold text-white transition hover:bg-primary/90"
          >
            Get Started
          </Link>
        </>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          to="/"
          onClick={closeMenu}
          className="text-2xl font-bold tracking-tight text-primary"
        >
          Qevora<span className="text-accent">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 text-sm font-medium md:flex">
          {renderNavLinks()}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-lg p-2 text-primary transition hover:bg-gray-100 md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute left-0 top-full flex w-full flex-col gap-5 border-b border-border bg-white px-6 py-6 shadow-lg md:hidden">
            {renderNavLinks(true)}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
