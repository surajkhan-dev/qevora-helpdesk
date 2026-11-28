
import { BarChart3, Ticket, User } from "lucide-react";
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
      icon: User,
      title: "Ticket Status Tracking",
      description:
        "Track ticket progress across Open, In Progress and Resolved statuses from one centralized workspace.",
    },
    {
      icon: BarChart3,
      title: "Support Overview",
      description:
        "Monitor ticket statuses and get a clear overview of your support activities.",
    },
  ];

  return (
    <main>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-background px-6 py-24 md:py-32">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary">
              Customer Support Management
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-primary sm:text-5xl md:text-6xl">
              Manage customer support
              <span className="block text-accent">
                in one place.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-text-muted sm:text-lg">
              Qevora helps teams organize customer requests, manage
              support tickets and keep track of every conversation
              through one streamlined workspace.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-7 py-3.5 font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md"
              >
                Get Started
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-7 py-3.5 font-semibold text-primary transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-background"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* HERO HIGHLIGHTS */}
          <div className="mt-16 grid max-w-3xl gap-4 border-t border-border pt-8 sm:grid-cols-3">
            <div>
              <p className="text-lg font-bold text-primary">
                Organized
              </p>
              <p className="mt-1 text-sm text-text-muted">
                Support requests
              </p>
            </div>

            <div>
              <p className="text-lg font-bold text-primary">
                Centralized
              </p>
              <p className="mt-1 text-sm text-text-muted">
                Ticket workspace
              </p>
            </div>

            <div>
              <p className="text-lg font-bold text-primary">
                Transparent
              </p>
              <p className="mt-1 text-sm text-text-muted">
                Support progress
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Platform Features
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              What you can do with Qevora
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
      <section className="bg-background px-6 py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-2xl bg-primary px-8 py-10 sm:px-12 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Ready to organize your support?
            </h2>

            <p className="mt-3 leading-7 text-white/70">
              Get started with Qevora and manage your support
              requests from one place.
            </p>
          </div>

          <Link
            to="/register"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-accent px-7 py-3.5 font-semibold text-primary transition hover:bg-accent/90"
          >
            Create Account
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
