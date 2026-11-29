
import {
  Sparkles,
  Home,
  Info,
  Ticket,
  ChartNoAxesCombined,
  Mail,
  BriefcaseBusiness,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const linkStyle =
    "inline-flex items-center gap-2 text-sm text-slate-600 transition-colors duration-200 hover:text-indigo-600";

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-12">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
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
              <Link to="/" className={linkStyle}>
                <Home className="h-4 w-4" />
                Home
              </Link>

              <Link to="/about" className={linkStyle}>
                <Info className="h-4 w-4" />
                About Us
              </Link>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Product
            </h3>

            <div className="mt-4 flex flex-col gap-3">
              <Link to="/#features" className={linkStyle}>
                <Ticket className="h-4 w-4" />
                Ticket Management
              </Link>

              <Link to="/#features" className={linkStyle}>
                <ChartNoAxesCombined className="h-4 w-4" />
                Support Overview
              </Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Company
            </h3>

            <div className="mt-4 flex flex-col gap-3">
              <Link to="/contact" className={linkStyle}>
                <Mail className="h-4 w-4" />
                Contact Us
              </Link>

              <Link to="/careers" className={linkStyle}>
                <BriefcaseBusiness className="h-4 w-4" />
                Careers
              </Link>

              <Link to="/about" className={linkStyle}>
                Learn More
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">

          <p className="text-slate-500">
            © {currentYear} Qevora Helpdesk. All rights reserved.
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
