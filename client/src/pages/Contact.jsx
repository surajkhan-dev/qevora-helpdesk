
import { Link } from "react-router-dom";
import {
  Headset,
  Ticket,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  ClipboardList,
  CircleHelp,
  ChevronRight,
  LifeBuoy,
  UserRound,
  Mail,
  Phone,
} from "lucide-react";

const Contact = () => {
  return (
    <main className="overflow-hidden bg-slate-50 text-slate-900">

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/25 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-violet-600/20 blur-[100px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
              <LifeBuoy size={15} />
              Help & Support
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              We're here to
              <span className="block bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
                help you.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Need assistance or facing an issue? Qevora makes it
              simple to submit a support request and manage your
              conversations in one place.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/create-ticket"
                className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition duration-300 hover:-translate-y-1 hover:bg-indigo-500"
              >
                Create a Ticket
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-white/10"
              >
                Sign In
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-7">
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <ShieldCheck size={17} className="text-emerald-400" />
                Organized Support
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-300">
                <Ticket size={17} className="text-indigo-400" />
                Ticket Management
              </div>
            </div>
          </div>

          {/* SUPPORT PREVIEW */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 via-violet-500/10 to-cyan-500/20 blur-2xl" />

            <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-xl sm:p-8">

              <div className="flex items-center gap-3 border-b border-white/10 pb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300">
                  <Headset size={25} />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    Qevora Support
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Your helpdesk workspace
                  </p>
                </div>
              </div>

              <div className="py-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-600/20">
                  <MessageSquare size={30} />
                </div>

                <h2 className="mt-6 text-2xl font-bold text-white">
                  How can we help?
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Submit a support request and keep your helpdesk
                  activities organized through Qevora.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
                    <Ticket size={19} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Create a Ticket
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Submit your support request
                    </p>
                  </div>

                  <ChevronRight size={17} className="ml-auto text-slate-500" />
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
                    <ClipboardList size={19} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Manage Requests
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Access your support dashboard
                    </p>
                  </div>

                  <ChevronRight size={17} className="ml-auto text-slate-500" />
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-slate-400">
                <ShieldCheck size={15} className="text-emerald-400" />
                Support requests organized in one place.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT OPTIONS */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
              Support Options
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Get the help you need
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Choose the option that best matches what you need.
              Qevora keeps your support requests organized and accessible.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">

            {/* CREATE TICKET */}
            <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-900/5 sm:p-9">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-indigo-50 transition-transform duration-500 group-hover:scale-150" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 transition duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                  <Ticket size={25} />
                </div>

                <h3 className="mt-7 text-xl font-bold text-slate-900">
                  Create a Support Ticket
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">
                  Have a question or facing a problem? Submit a
                  support ticket with the details of your issue.
                </p>

                <Link
                  to="/create-ticket"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-indigo-600 transition hover:text-indigo-800"
                >
                  Submit a Ticket
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* ACCOUNT SUPPORT */}
            <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-900/5 sm:p-9">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet-50 transition-transform duration-500 group-hover:scale-150" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 transition duration-300 group-hover:bg-violet-600 group-hover:text-white">
                  <UserRound size={25} />
                </div>

                <h3 className="mt-7 text-xl font-bold text-slate-900">
                  Your Support Dashboard
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">
                  Sign in to access your account and manage your
                  support requests through your dashboard.
                </p>

                <Link
                  to="/login"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-violet-600 transition hover:text-violet-800"
                >
                  Sign In to Qevora
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY CONTACT */}
      <section className="border-y border-slate-200 bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
              Company Contact
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Connect with Qevora
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Have a general inquiry? Find our company contact
              information below.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl gap-6 md:grid-cols-2">

            {/* EMAIL */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 transition hover:border-indigo-200 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                <Mail size={23} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Email Support
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                For general company inquiries.
              </p>

              <a
                href="mailto:support@qevora.example"
                className="mt-4 inline-block break-all text-sm font-semibold text-indigo-600 hover:text-indigo-800"
              >
                support@qevora.example
              </a>
            </div>

            {/* PHONE */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 transition hover:border-violet-200 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                <Phone size={23} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Phone Support
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                For general company inquiries.
              </p>

              <a
                href="tel:+910000000000"
                className="mt-4 inline-block text-sm font-semibold text-violet-600 hover:text-violet-800"
              >
                +91 00000 00000
              </a>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            Demo contact information. Official contact channels
            will be announced when available.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-b border-slate-200 bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
              Simple Process
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              How support works
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Get started with Qevora in a few simple steps.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">

            <div className="relative rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <span className="text-sm font-extrabold text-indigo-600">
                01
              </span>

              <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                <UserRound size={23} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Sign In
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                Access your Qevora account to use the support system.
              </p>
            </div>

            <div className="relative rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <span className="text-sm font-extrabold text-indigo-600">
                02
              </span>

              <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                <Ticket size={23} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Submit a Ticket
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                Describe your issue and submit a support request.
              </p>
            </div>

            <div className="relative rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <span className="text-sm font-extrabold text-indigo-600">
                03
              </span>

              <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <ClipboardList size={23} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Manage Your Request
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                Access your dashboard to manage your support requests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ / CTA */}
      <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
            <CircleHelp size={27} />
          </div>

          <h2 className="mt-6 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Still need assistance?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600">
            We're here to make your support experience simple.
            Sign in to your account and submit a ticket whenever
            you need help.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/create-ticket"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-indigo-500"
            >
              Create a Ticket
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
            >
              About Qevora
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
