import {
  ArrowRight,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const PILLARS = [
  {
    icon: Compass,
    title: "Clarity Over Clutter",
    description:
      "Support tools shouldn't slow teams down. Qevora keeps ticket states, priorities, and updates easy to scan at a glance.",
  },
  {
    icon: Layers,
    title: "Predictable Workflow",
    description:
      "Every request follows a clear path—from Open to In Progress to Resolved—so nothing slips through unnoticed.",
  },
  {
    icon: ShieldCheck,
    title: "Account & Data Integrity",
    description:
      "Built with clean access boundaries and organized records so teams can focus on helping customers.",
  },
];

const HIGHLIGHTS = [
  "Centralized ticket intake and status visibility",
  "Clean, distraction-free interface for daily operations",
  "Designed to scale smoothly as your support volume grows",
  "Quick onboarding for both support staff and end users",
];

const About = () => {
  return (
    <main className="overflow-hidden bg-slate-50 text-slate-900">
      {/* HEADER / INTRO SECTION */}
      <section className="relative border-b border-slate-200/70 bg-gradient-to-b from-indigo-50/60 via-slate-50 to-white px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-700 shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
            About Qevora
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Built to bring calm and order to{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              customer support
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Qevora is a helpdesk and support management workspace focused on
            helping teams track requests, stay aligned on status, and resolve
            customer issues without unnecessary complexity.
          </p>
        </div>
      </section>

      {/* MISSION & WHAT YOU GET */}
      <section className="bg-white px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Our Approach
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900">
              Why we built Qevora
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              When support requests are scattered across notes, chats, or
              inboxes, teams lose time figuring out what needs attention next.
              Qevora gives you a single source of truth where every ticket has a
              clear owner and current state.
            </p>
            <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Whether you are handling everyday account questions or tracking
              ongoing technical issues, the goal stays the same: fast answers
              and a reliable experience.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    What Qevora Focuses On
                  </h3>
                  <p className="text-xs text-slate-500">
                    Practical structure for everyday support
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5">
                {HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-medium text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CORE PILLARS */}
      <section className="border-t border-slate-200/70 bg-slate-50 px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Core Principles
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
              Designed around real support habits
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-2xs transition-all duration-200 hover:border-indigo-200 hover:shadow-md hover:shadow-slate-900/5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA Banner */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Want to try the workspace?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Create an account to get started or sign in to your existing
                workspace.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Green Sign Up Button */}
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <span>Sign Up</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              {/* Blue Login Button */}
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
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

export default About;