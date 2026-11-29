
import { Link } from "react-router-dom";
import { BriefcaseBusiness, Users, ArrowRight } from "lucide-react";

const Careers = () => {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            <BriefcaseBusiness size={16} />
            Careers at Qevora
          </span>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Grow With Us
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            We're building a better support experience through technology,
            simplicity, and collaboration.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
            <Users size={30} />
          </div>

          <h2 className="text-xl font-bold text-slate-900">
            No Current Openings
          </h2>

          <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
            There are no active job openings at the moment. Please check
            back later for future opportunities to work with Qevora.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            Back to Home
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Careers;
