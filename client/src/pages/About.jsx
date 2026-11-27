
import { ShieldCheck, Ticket, Users } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const features = [
    {
      icon: Ticket,
      title: "Ticket Management",
      description:
        "Create, assign and manage customer support requests through an organized ticketing workflow.",
    },
    {
      icon: Users,
      title: "User Management",
      description:
        "Support customers, agents and administrators with organized user management and role-based access.",
    },
    {
      icon: ShieldCheck,
      title: "Access Control",
      description:
        "Provide users with access according to their roles and responsibilities.",
    },
  ];

  return (
    <main className="bg-white">
      {/* INTRODUCTION SECTION */}
      <section className="relative overflow-hidden bg-background px-6 py-20 md:py-28">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <span className="inline-flex rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary">
            About Our Platform
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl">
            About Qevora
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-text-muted sm:text-lg">
            Qevora is a customer support management platform designed
            to help businesses handle customer requests in an
            organized way. It brings customers, support agents and
            administrators together in one centralized system.
          </p>
        </div>
      </section>

      {/* PLATFORM OVERVIEW */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Platform Overview
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              What does Qevora do?
            </h2>

            <p className="mt-5 leading-8 text-text-muted">
              Customers can create support tickets and follow their
              progress. Support agents can manage assigned tickets
              and respond to customers. Administrators can oversee
              users and monitor support activities.
            </p>
          </div>

          {/* FEATURE CARDS */}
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

      {/* OUR MISSION */}
      <section className="bg-background px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Our Mission
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Making customer support more organized.
            </h2>

            <p className="mt-5 leading-8 text-text-muted">
              Our goal is to simplify the way support requests are
              handled by providing a centralized platform where
              customer issues can be created, managed and tracked
              efficiently.
            </p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 rounded-2xl bg-primary px-8 py-10 sm:px-12 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Ready to get started?
            </h2>

            <p className="mt-3 leading-7 text-white/70">
              Start organizing your customer support experience
              with Qevora.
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

export default About;
