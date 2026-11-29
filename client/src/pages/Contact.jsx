
import { Link } from "react-router-dom";
import {
  Headset,
  MessageSquare,
  Ticket,
  ArrowRight,
  Mail,
  Phone,
  Clock3,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  ChevronRight,
  LifeBuoy,
} from "lucide-react";

// Replace with official Qevora contact details
const SUPPORT_EMAIL = "support@yourdomain.com";
const SUPPORT_PHONE = "+91XXXXXXXXXX";

const Contact = () => {
  return (
    <main className="overflow-hidden bg-slate-50 text-slate-900">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">

        {/* Background Effects */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/25 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-violet-600/20 blur-[100px]" />

        <div className="relative mx-auto max-w-6xl">

          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* Hero Content */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-indigo-300 backdrop-blur">
                <Sparkles size={14} />
                We're here to help
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Let's start a
                <span className="block bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
                  conversation.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                Have a question, facing an issue, or need assistance?
                We're here to help you get the support you need.
                Connect with the Qevora support team.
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
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-white/10"
                >
                  About Qevora
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-7">
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <ShieldCheck size={17} className="text-emerald-400" />
                  Secure Support
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <LifeBuoy size={17} className="text-indigo-400" />
                  Dedicated Helpdesk
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative mx-auto w-full max-w-md">

              <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 via-violet-500/10 to-cyan-500/20 blur-2xl" />

              <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-xl sm:p-8">

                <div className="flex items-center justify-between border-b border-white/10 pb-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300">
                      <Headset size={25} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-white">
                        Qevora Support
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Support Workspace
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                    Help Center
                  </span>
                </div>

                <div className="py-8">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-600/20">
                    <MessageCircle size={30} />
                  </div>

                  <h2 className="mt-6 text-2xl font-bold text-white">
                    How can we help?
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    Choose a support channel or create a ticket to
                    communicate your issue with our helpdesk.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
                      <Ticket size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-white">
                        Create a Support Ticket
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Report and track your issues
                      </p>
                    </div>

                    <ChevronRight size={17} className="ml-auto text-slate-500" />
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
                      <Mail size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-white">
                        Email Assistance
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Get in touch with our team
                      </p>
                    </div>

                    <ChevronRight size={17} className="ml-auto text-slate-500" />
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-slate-400">
                  <ShieldCheck size={15} className="text-emerald-400" />
                  Your support experience matters to us.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT OPTIONS */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
              Get in touch
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Choose how to reach us
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Connect with Qevora through your preferred support channel.
              We're always happy to hear from you.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">

            {/* EMAIL CARD */}
            <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-900/5 sm:p-9">

              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-indigo-50 transition-transform duration-500 group-hover:scale-150" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 transition duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                  <Mail size={25} />
                </div>

                <h3 className="mt-7 text-xl font-bold text-slate-900">
                  Email Support
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">
                  Have a question or need assistance? Send us an email
                  and tell us how we can help.
                </p>

                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="mt-7 inline-flex items-center gap-2 break-all text-sm font-bold text-indigo-600 transition hover:text-indigo-800"
                >
                  {SUPPORT_EMAIL}
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>

            {/* PHONE CARD */}
            <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 sm:p-9">

              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-50 transition-transform duration-500 group-hover:scale-150" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 transition duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                  <Phone size={25} />
                </div>

                <h3 className="mt-7 text-xl font-bold text-slate-900">
                  Phone Support
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">
                  Prefer speaking directly? Call our support contact
                  for assistance.
                </p>

                <a
                  href={`tel:${SUPPORT_PHONE.replace(/[^+\d]/g, "")}`}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-emerald-600 transition hover:text-emerald-800"
                >
                  {SUPPORT_PHONE}
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TICKET SUPPORT SECTION */}
      <section className="border-y border-slate-200 bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
              Helpdesk Assistance
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Need help with a specific issue?
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Create a support ticket through your Qevora account.
              Describe your problem, submit your request, and track
              its progress from your dashboard.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <ShieldCheck size={18} className="text-emerald-600" />
                Organized support requests
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-700">
                <Clock3 size={18} className="text-indigo-600" />
                Track ticket progress
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-700">
                <MessageSquare size={18} className="text-violet-600" />
                Keep your support requests in one place
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 p-8 text-white shadow-xl shadow-indigo-900/15 sm:p-10">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <Ticket size={27} />
            </div>

            <h3 className="mt-7 text-2xl font-bold">
              Submit a Support Request
            </h3>

            <p className="mt-3 text-sm leading-7 text-indigo-100">
              Sign in to your account to create and manage your
              support tickets.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <Link
                to="/create-ticket"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50"
              >
                Create a Ticket
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Sign In to Qevora
              </Link>
            </div>

            <p className="mt-5 text-center text-xs text-indigo-200">
              Sign in is required to create and manage tickets.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
            <Headset size={23} />
          </div>

          <h2 className="mt-5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            We're always ready to listen.
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">
            Your feedback and questions help us make Qevora better.
            Get in touch and let us know how we can assist.
          </p>

          <Link
            to="/about"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-indigo-600 transition hover:text-indigo-800"
          >
            Learn more about Qevora
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Contact;
