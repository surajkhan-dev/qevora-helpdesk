
import { Link } from "react-router-dom";
import { Headset, MessageSquare, Ticket, ArrowRight } from "lucide-react";

const Contact = () => {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            <Headset size={16} />
            We're here to help
          </span>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Contact Us
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Have a question or need assistance? Our support system helps you
            report issues and track your requests.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
            <MessageSquare size={28} />
          </div>

          <h2 className="text-xl font-bold text-slate-900">
            Contact Support
          </h2>

          <p className="mt-3 leading-7 text-slate-600">
            To get help, create a support ticket from your Qevora account.
            You can describe your issue and follow its status from your
            dashboard.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/create-ticket"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              <Ticket size={18} />
              Create a Ticket
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Sign In
            </Link>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            You need to sign in to create and manage support tickets.
          </p>
        </div>
      </div>
    </main>
  );
};

export default Contact;
