
import { Link } from "react-router-dom";
import {
  Ticket,
  Users,
  ChartNoAxesCombined,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Ticket,
    title: "Ticket Management",
    description:
      "Create, organize, and track support tickets from one centralized workspace.",
  },
  {
    icon: Users,
    title: "Customer Support",
    description:
      "Keep support requests organized and make communication easier.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Track Progress",
    description:
      "Monitor ticket status and stay informed about ongoing support activities.",
  },
];

const benefits = [
  "Simple ticket creation and tracking",
  "Organized support workflow",
  "Real-time ticket status updates",
];

const Home = () => {
  return (
    <main className="bg-background">
      {/* Hero Section */}
      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-primary">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Smart Helpdesk Management
            </span>

            <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Support Management,
              <span className="text-accent"> Made Simple.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-text-muted sm:text-lg">
              Qevora helps you manage support requests, organize tickets,
              and track every issue through a simple and efficient
              helpdesk platform.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary/90"
              >
                Get Started
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/about"
                className="rounded-lg border border-border bg-white px-6 py-3 font-semibold text-primary transition hover:bg-gray-50"
              >
                Learn More
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-text-muted">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-accent" />
                Easy to use
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-accent" />
                Secure access
              </span>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="rounded-2xl border border-border bg-white p-5 shadow-xl sm:p-7">
            <div className="flex items-center justify-between border-b border-border pb-5">
              <div>
                <p className="text-sm text-text-muted">Workspace Overview</p>
                <h2 className="mt-1 text-xl font-bold text-primary">
                  Support Dashboard
                </h2>
              </div>
              <div className="rounded-xl bg-accent/10 p-3 text-accent">
                <ChartNoAxesCombined size={25} />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-background p-4">
                <Ticket className="text-primary" size={22} />
                <p className="mt-4 text-2xl font-bold text-primary">Tickets</p>
                <p className="mt-1 text-sm text-text-muted">Manage requests</p>
              </div>

              <div className="rounded-xl bg-background p-4">
                <Clock className="text-accent" size={22} />
                <p className="mt-4 text-2xl font-bold text-primary">Status</p>
                <p className="mt-1 text-sm text-text-muted">Track progress</p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-border p-5">
              <p className="font-semibold text-primary">Organized Workflow</p>
              <div className="mt-4 space-y-4">
                {["Open", "In Progress", "Resolved"].map((status, index) => (
                  <div key={status} className="flex items-center gap-3">
                    <span
                      className={`h-3 w-3 rounded-full ${
                        index === 0
                          ? "bg-blue-500"
                          : index === 1
                            ? "bg-amber-500"
                            : "bg-accent"
                      }`}
                    />
                    <span className="text-sm text-text-muted">{status}</span>
                    <span className="ml-auto text-xs text-text-muted">
                      {index === 0
                        ? "New requests"
                        : index === 1
                          ? "Being handled"
                          : "Completed"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              What Qevora Offers
            </p>
            <h2 className="mt-3 text-3xl font-bold text-primary sm:text-4xl">
              Everything You Need to Manage Support
            </h2>
            <p className="mt-4 leading-7 text-text-muted">
              Keep support operations organized with essential tools
              designed to simplify your workflow.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border p-7 transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="inline-flex rounded-xl bg-accent/10 p-3 text-accent">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-primary">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-text-muted">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Built for Better Support
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Bring Your Support Workflow Together
            </h2>
            <p className="mt-5 leading-7 text-text-muted">
              Spend less time managing scattered requests and more time
              resolving issues. Qevora gives you a clear place to manage
              your support activities.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-7">
            <h3 className="text-xl font-bold text-primary">
              Why Choose Qevora?
            </h3>

            <div className="mt-6 space-y-5">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <CheckCircle2 className="shrink-0 text-accent" size={20} />
                  <span className="text-text-muted">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-6xl rounded-2xl bg-primary px-7 py-14 text-center sm:px-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to Simplify Your Support?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-white/75">
            Get started with Qevora and manage your support tickets
            in one organized workspace.
          </p>

          <Link
            to="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-primary transition hover:opacity-90"
          >
            Create Your Account
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
