import {
  Ticket,
  ChartNoAxesCombined,
  ArrowRight,
  CheckCircle2,
  Clock3,
  CircleDot,
  ShieldCheck,
  Plus,
  Search,
  Headset,
  Sparkles,
  Layers,
} from "lucide-react";
import { Link } from "react-router-dom";

const FEATURES = [
  {
    icon: Ticket,
    title: "Ticket Management",
    description:
      "Create, categorize, and manage incoming support requests from one clear, structured workspace.",
    badgeStyle:
      "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
    linkStyle: "text-indigo-600",
  },
  {
    icon: Layers,
    title: "Status Tracking",
    description:
      "Follow every ticket seamlessly across Open, In Progress, and Resolved stages without losing context.",
    badgeStyle:
      "bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white",
    linkStyle: "text-amber-600",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Support Overview",
    description:
      "Spot bottlenecks early, monitor response flow, and keep daily operations predictable.",
    badgeStyle:
      "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
    linkStyle: "text-emerald-600",
  },
];

const SAMPLE_TICKETS = [
  {
    id: "QV-1024",
    title: "Unable to access account",
    status: "Open",
    badgeClass: "bg-sky-50 text-sky-700 ring-1 ring-sky-200/80",
    icon: CircleDot,
  },
  {
    id: "QV-1023",
    title: "Password reset request",
    status: "In Progress",
    badgeClass: "bg-amber-50 text-amber-700 ring-1 ring-amber-200/80",
    icon: Clock3,
  },
  {
    id: "QV-1022",
    title: "Profile information update",
    status: "Resolved",
    badgeClass: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80",
    icon: CheckCircle2,
  },
];

const Home = () => {
  return (
    <main className="overflow-hidden bg-slate-50 text-slate-900">
      {/* HERO SECTION */}
      <section className="relative border-b border-slate-200/70 bg-gradient-to-b from-indigo-50/60 via-slate-50 to-white px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="pointer-events-none absolute -right-28 -top-24 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-violet-200/25 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* HERO CONTENT */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-700 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              Customer Support Workspace
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem]">
              Better Support.
              <span className="mt-1.5 block bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                Smarter Workflow.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Manage customer requests, organize support tickets, and track
              every issue with Qevora — a clean, focused helpdesk platform built
              for clarity and speed.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {/* Green Sign Up CTA */}
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:bg-emerald-700 hover:shadow-md hover:shadow-emerald-600/30"
              >
                <span>Sign Up Free</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
              >
                Explore Qevora
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200/80 pt-6 text-sm font-medium text-slate-600">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Structured ticket lifecycle
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-indigo-600" />
                Secure account access
              </span>
            </div>
          </div>

          {/* WORKSPACE PREVIEW CARD */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-indigo-500/10 via-violet-500/10 to-transparent blur-2xl" />

            <div className="relative rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-7">
              {/* Topbar */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/25">
                    <Headset className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Qevora Workspace
                    </p>
                    <h2 className="text-base font-bold text-slate-900">
                      Support Dashboard
                    </h2>
                  </div>
                </div>

                <span className="rounded-lg border border-indigo-100 bg-indigo-50/80 px-3 py-1 text-xs font-semibold text-indigo-700">
                  Live Preview
                </span>
              </div>

              {/* Section Header */}
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Ticket Overview
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Your support queue at a glance
                  </p>
                </div>

                <Link
                  to="/register"
                  aria-label="Create new ticket"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-2xs transition hover:bg-emerald-700"
                >
                  <Plus className="h-4 w-4" />
                </Link>
              </div>

              {/* Status Summary Tiles */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3">
                  <CircleDot className="h-4 w-4 text-sky-600" />
                  <p className="mt-2.5 text-xs font-bold text-slate-900">
                    Open
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    New requests
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3">
                  <Clock3 className="h-4 w-4 text-amber-600" />
                  <p className="mt-2.5 text-xs font-bold text-slate-900">
                    In Progress
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Active work
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <p className="mt-2.5 text-xs font-bold text-slate-900">
                    Resolved
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Closed items
                  </p>
                </div>
              </div>

              {/* Recent Tickets */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900">
                    Recent Tickets
                  </h3>
                  <span className="text-xs text-slate-400">Sample items</span>
                </div>

                <div className="mt-3 space-y-2.5">
                  {SAMPLE_TICKETS.map((ticket) => {
                    const StatusIcon = ticket.icon;
                    return (
                      <div
                        key={ticket.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/75 bg-white p-3 transition hover:border-indigo-200 hover:bg-slate-50/50"
                      >
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-slate-400">
                            #{ticket.id}
                          </p>
                          <p className="mt-0.5 truncate text-sm font-semibold text-slate-800">
                            {ticket.title}
                          </p>
                        </div>

                        <span
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${ticket.badgeClass}`}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {ticket.status}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer Strip */}
              <div className="mt-5 flex items-center gap-3 rounded-xl bg-slate-900 px-4 py-3.5 text-white">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-indigo-300">
                  <Search className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold sm:text-sm">
                    Everything in one organized place
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Clear visibility from intake to resolution
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section  id="features" className="bg-white px-4 py-20 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Platform Features
            </span>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to manage support
            </h2>

            <p className="mt-3.5 text-base leading-relaxed text-slate-600">
              Practical essentials designed to keep customer support organized,
              transparent, and easy to run.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200/80 bg-slate-50/40 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${feature.badgeStyle}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>

                  <span className="mt-6 block text-xs font-bold tracking-widest text-slate-400">
                    0{index + 1}
                  </span>

                  <h3 className="mt-1.5 text-lg font-bold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>

                  <div
                    className={`mt-5 inline-flex items-center gap-1.5 text-xs font-semibold ${feature.linkStyle}`}
                  >
                    <span>Built for clarity</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="border-t border-slate-200/70 bg-slate-50 px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 shadow-lg sm:px-12 md:py-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                Start With Qevora
              </span>

              <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ready to make support simpler?
              </h2>

              <p className="mt-3.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                Bring customer requests into one structured place and resolve
                issues with confidence.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Green Sign Up Button */}
              <Link
                to="/register"
                className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-500"
              >
                <span>Sign Up</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              {/* Blue Login Button */}
              <Link
                to="/login"
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-500"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;