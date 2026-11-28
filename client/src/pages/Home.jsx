
import {
  Ticket,
  ListChecks,
  ChartNoAxesCombined,
  ArrowRight,
  CheckCircle2,
  Clock3,
  CircleDot,
  ShieldCheck,
  Plus,
  Headset,
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Ticket,
    title: "Ticket Management",
    description:
      "Create, organize and manage customer support tickets from one centralized workspace.",
  },
  {
    icon: ListChecks,
    title: "Ticket Status Tracking",
    description:
      "Track every support request through Open, In Progress and Resolved statuses.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Support Overview",
    description:
      "Get a clear overview of support activities and keep your workflow organized.",
  },
];

const sampleTickets = [
  {
    id: "QV-1024",
    title: "Unable to access account",
    status: "Open",
    style: "bg-blue-50 text-blue-700",
    icon: CircleDot,
  },
  {
    id: "QV-1023",
    title: "Password reset request",
    status: "In Progress",
    style: "bg-amber-50 text-amber-700",
    icon: Clock3,
  },
  {
    id: "QV-1022",
    title: "Profile information update",
    status: "Resolved",
    style: "bg-emerald-50 text-emerald-700",
    icon: CheckCircle2,
  },
];

const Home = () => {
  return (
    <main className="overflow-hidden bg-background">

      {/* HERO SECTION */}
      <section className="relative px-6 py-20 md:py-28">
        <div className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-16">

          {/* Hero Content */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Customer Support Management
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Better Support.
              <span className="mt-2 block text-accent">
                Smarter Workflow.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-text-muted sm:text-lg">
              Manage customer requests, organize support tickets and
              track every issue with Qevora — a simple and organized
              helpdesk management platform.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-3.5 font-semibold text-white shadow-lg shadow-primary/15 transition duration-200 hover:-translate-y-1 hover:bg-primary/90 hover:shadow-xl"
              >
                Get Started
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-7 py-3.5 font-semibold text-primary transition duration-200 hover:border-primary hover:bg-background"
              >
                Explore Qevora
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-7 text-sm text-text-muted">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="shrink-0 text-accent" />
                Organized workflow
              </span>

              <span className="flex items-center gap-2">
                <ShieldCheck size={17} className="shrink-0 text-accent" />
                Secure account access
              </span>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-accent/20 via-transparent to-primary/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-2xl">

              {/* Dashboard Header */}
              <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
                    <Headset size={23} />
                  </div>

                  <div>
                    <p className="text-xs font-medium tracking-wide text-text-muted">
                      QEVORA WORKSPACE
                    </p>

                    <h2 className="mt-1 font-bold text-primary">
                      Support Dashboard
                    </h2>
                  </div>
                </div>

                <span className="rounded-lg bg-accent/10 px-3 py-2 text-xs font-semibold text-primary">
                  Preview
                </span>
              </div>

              <div className="p-5 sm:p-6">

                {/* Dashboard Heading */}
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-primary">
                      Ticket Overview
                    </h3>

                    <p className="mt-1 text-xs text-text-muted">
                      Your support workspace at a glance
                    </p>
                  </div>

                  <div className="rounded-lg bg-primary p-2.5 text-white">
                    <Plus size={19} />
                  </div>
                </div>

                {/* Status Cards */}
                <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                  <div className="rounded-xl border border-border bg-background p-2.5 sm:p-3">
                    <Ticket size={19} className="text-blue-600" />
                    <p className="mt-3 text-xs font-semibold text-primary">
                      Open
                    </p>
                    <p className="mt-1 text-[11px] text-text-muted">
                      Requests
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-background p-2.5 sm:p-3">
                    <Clock3 size={19} className="text-amber-600" />
                    <p className="mt-3 text-xs font-semibold text-primary">
                      In Progress
                    </p>
                    <p className="mt-1 text-[11px] text-text-muted">
                      Ongoing
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-background p-2.5 sm:p-3">
                    <CheckCircle2 size={19} className="text-emerald-600" />
                    <p className="mt-3 text-xs font-semibold text-primary">
                      Resolved
                    </p>
                    <p className="mt-1 text-[11px] text-text-muted">
                      Completed
                    </p>
                  </div>
                </div>

                {/* Recent Tickets */}
                <div className="mt-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-bold text-primary">
                      Recent Tickets
                    </h3>

                    <span className="rounded-full bg-background px-2.5 py-1 text-[11px] font-medium text-text-muted">
                      Demo data
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {sampleTickets.map((ticket) => {
                      const StatusIcon = ticket.icon;

                      return (
                        <div
                          key={ticket.id}
                          className="flex items-center justify-between gap-2 rounded-xl border border-border p-3 transition-colors duration-200 hover:border-accent/50"
                        >
                          <div className="min-w-0">
                            <p className="text-xs text-text-muted">
                              #{ticket.id}
                            </p>

                            <p className="mt-1 truncate text-sm font-semibold text-primary">
                              {ticket.title}
                            </p>
                          </div>

                          <span
                            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1.5 text-[10px] font-semibold sm:px-2.5 sm:text-xs ${ticket.style}`}
                          >
                            <StatusIcon size={12} />
                            {ticket.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Dashboard Footer */}
                <div className="mt-5 flex items-center gap-3 rounded-xl bg-primary p-4 text-white">
                  <div className="rounded-lg bg-white/10 p-2">
                    <Headset size={18} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Everything in one place
                    </p>

                    <p className="mt-1 text-xs text-white/65">
                      A more organized support experience
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="border-t border-border bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Platform Features
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Everything you need to manage support
            </h2>

            <p className="mt-4 leading-7 text-text-muted">
              Powerful essentials to keep customer support organized,
              manageable and efficient.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="group rounded-2xl border border-border bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-primary transition duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <span className="mt-7 block text-xs font-bold tracking-widest text-text-muted">
                    0{index + 1}
                  </span>

                  <h3 className="mt-2 text-xl font-bold text-primary">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-text-muted">
                    {feature.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary transition-colors group-hover:text-accent">
                    Built for better support
                    <ArrowRight size={16} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-background px-6 py-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-8 py-14 sm:px-12 md:py-16">

          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                Get Started With Qevora
              </span>

              <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Ready to make support simpler?
              </h2>

              <p className="mt-4 leading-7 text-white/70">
                Bring your support requests together and create a more
                organized way to manage customer issues.
              </p>
            </div>

            <Link
              to="/register"
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent px-7 py-3.5 font-semibold text-primary transition duration-200 hover:-translate-y-1 hover:bg-accent/90"
            >
              Create Account

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
