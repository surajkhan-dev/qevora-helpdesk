
import {
  Sparkles,
  Home,
  Info,
  Ticket,
  ChartNoAxesCombined,
  Mail,
  BriefcaseBusiness,
  Headset,
  ArrowRight,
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

              <Link to="/contact" className={linkStyle}>
                <Mail className="h-4 w-4" />
                Contact Us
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

              <Link to="/create-ticket" className={linkStyle}>
                <Headset className="h-4 w-4" />
                Create a Ticket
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
                Get in Touch
              </Link>

              <Link to="/careers" className={linkStyle}>
                <BriefcaseBusiness className="h-4 w-4" />
                Careers
              </Link>
            </div>
          </div>
        </div>

        {/* Support CTA */}
        <div className="mt-12 flex flex-col gap-6 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-white to-violet-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20">
              <Headset className="h-6 w-6" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Need help with something?
              </h3>

              <p className="mt-1 max-w-lg text-sm leading-6 text-slate-600">
                Manage your support requests in one place.
                Create a ticket and keep track of its progress.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:text-indigo-600"
            >
              Contact Us
            </Link>

            <Link
              to="/create-ticket"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700"
            >
              Create a Ticket
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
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
