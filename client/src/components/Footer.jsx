
import {
  Sparkles,
  Home,
  Info,
  LogIn,
  UserPlus,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-12">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* Brand Section */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight text-slate-900"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
                <Sparkles className="h-4 w-4" />
              </span>
              Qevora<span className="text-indigo-600">.</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-600">
              A simple and organized customer support platform
              designed to make ticket management easier.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Quick Links
            </h3>

            <div className="mt-4 flex flex-col gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm text-slate-600 transition hover:text-indigo-600"
              >
                <Home className="h-4 w-4" />
                Home
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm text-slate-600 transition hover:text-indigo-600"
              >
                <Info className="h-4 w-4" />
                About
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Account Links */}
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Get Started
            </h3>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              Access your account or create a new one to get started.
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Link>

              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                <UserPlus className="h-4 w-4" />
                Sign Up
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-500">
            © {new Date().getFullYear()} Qevora Helpdesk.
            All rights reserved.
          </p>

          <p className="text-slate-500">
            Built with care by{" "}
            <span className="font-bold text-slate-800">
              SURAJ KHAN
            </span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
