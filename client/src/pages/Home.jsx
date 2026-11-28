
import {
  Ticket,
  ListChecks,
  ChartNoAxesCombined,
  ArrowRight,
  Search,
  Plus,
  Clock3,
  CircleCheck,
  CircleDot,
} from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const features = [
    {
      icon: Ticket,
      title: "Ticket Management",
      description:
        "Create, organize and track customer support tickets from one centralized workspace.",
    },
    {
      icon: ListChecks,
      title: "Ticket Status Tracking",
      description:
        "Track ticket progress across Open, In Progress and Resolved statuses.",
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
      id: "#QV-1024",
      title: "Unable to access account",
      status: "Open",
      color: "bg-blue-50 text-blue-700",
      icon: CircleDot,
    },
    {
      id: "#QV-1023",
      title: "Password reset request",
      status: "In Progress",
      color: "bg-amber-50 text-amber-700",
      icon: Clock3,
    },
    {
      id: "#QV-1022",
      title: "Profile information update",
      status: "Resolved",
      color: "bg-emerald-50 text-emerald-700",
      icon: CircleCheck,
    },
  ];

  return (
    <main className="overflow-hidden bg-background">
      {/* HERO SECTION */}
      <section className="relative px-6 py-20 md:py-28">
        <div className="pointer-events-none absolute -right-32 -top-20 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
          {/* Hero Content */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Customer Support Management
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Manage customer support
              <span className="mt-1 block text-accent">
                in one place.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-text-muted sm:text-lg">
              Simplify the way you handle support requests. Qevora
              brings ticket management, status tracking and support
              activities together in one organized workspace.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-3.5 font-semibold text-white shadow-sm transition duration-200 hover:bg-primary/90 hover:shadow-md"
              >
                Get Started
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-7 py-3.5 font-semibold text-primary transition duration-200 hover:border-primary hover:bg-background"
              >
                Explore Qevora
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-border pt-7 text-sm text-text-muted">
              <span className="flex items-center gap-2">
                <CircleCheck size={17} className="text-accent" />
                Organized workflow
              </span>
              <span className="flex items-center gap-2">
                <CircleCheck size={17} className="text-accent" />
                Easy ticket tracking
              </span>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-3xl bg-accent/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-2xl">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
                <div>
                  <p className="text-xs font-medium text-text-muted">
                    QEVORA WORKSPACE
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-primary">
                    Support Dashboard
                  </h2>
                </div>

                <div className="rounded-lg bg-accent/10 p-2.5 text-primary">
                  <ChartNoAxesCombined size={22} />
                </div>
              </div>

              <div className="p-5 sm:p-6">
                {/* Dashboard Overview */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-primary">
                      Ticket Overview
                    </h3>
                    <p className="mt-1 text-xs text-text-muted">
                      Manage your support activities
                    </p>
                  </div>

                  <span className="rounded-full bg-background px-3 py-1.5 text-xs font-medium text-text-muted">
                    Example preview
                  </span>
                </div>

                {/* Status Cards */}
                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-border p-3">
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Ticket size={17} />
                    </div>
                    <p className="text-xs text-text-muted">Open</p>
                    <p className="mt-1 text-sm font-bold text-primary">
                      Tickets
                    </p>
                  </div>

                  <div className="rounded-xl border border-border p-3">
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                      <Clock3 size={17} />
                    </div>
                    <p className="text-xs text-text-muted">In Progress</p>
                    <p className="mt-1 text-sm font-bold text-primary">
                      Tickets
                    </p>
                  </div>

                  <div className="rounded-xl border border-border p-3">
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                      <CircleCheck size={17} />
                    </div>
                    <p className="text-xs text-text-muted">Resolved</p>
                    <p className="mt-1 text-sm font-bold text-primary">
                      Tickets
                    </p>
                  </div>
                </div>

                {/* Ticket List */}
                <div className="mt-7">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-primary">
                      Recent Tickets
                    </h3>
                    <span className="text-xs font-medium text-accent">
                      Workspace preview
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {sampleTickets.map((ticket) => {
                      const StatusIcon = ticket.icon;

                      return (
                        <div
                          key={ticket.id}
                          className="flex items-center justify-between gap-3 rounded-xl border border-border p-3"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-text-muted">
                              {ticket.id}
                            </p>
                            <p className="mt-1 truncate text-sm font-semibold text-primary">
                              {ticket.title}
                            </p>
                          </div>

                          <span
                            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${ticket.color}`}
                          >
                            <StatusIcon size={12} />
                            <span className="hidden sm:inline">
                              {ticket.status}
                            </span>
                            <span className="sm:hidden">
                              {ticket.status === "In Progress"
                                ? "Progress"
                                : ticket.status}
                            </span>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Dashboard Footer */}
                <div className="mt-6 flex items-center justify-between rounded-xl bg-background p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-primary">
                    <Search size={17} />
                    Organized support workspace
                  </div>
                  <Plus size={19} className="text-accent" />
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
              Everything you need for better support
            </h2>

            <p className="mt-4 leading-7 text-text-muted">
              Essential tools to keep customer support organized,
              manageable and efficient.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="group rounded-xl border border-border bg-white p-7 transition duration-200 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-primary transition duration-200 group-hover:bg-primary group-hover:text-white">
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
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA SECTION */}
      <section className="bg-background px-6 py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-7 rounded-2xl bg-primary px-8 py-12 sm:px-12 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Get Started With Qevora
            </span>

            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Ready to organize your support?
            </h2>

            <p className="mt-3 leading-7 text-white/70">
              Bring your support requests into one place and make
              ticket management simpler.
            </p>
          </div>

          <Link
            to="/register"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent px-7 py-3.5 font-semibold text-primary transition hover:bg-accent/90"
          >
            Create Account
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
