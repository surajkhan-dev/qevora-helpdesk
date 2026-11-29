
import {
  Headset,
  Mail,
  Phone,
} from "lucide-react";

const Contact = () => {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 lg:py-24">
        <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-80 w-80 rounded-full bg-indigo-600/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 -z-10 h-80 w-80 rounded-full bg-violet-600/20 blur-[100px]" />

        <div className="mx-auto max-w-3xl text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-indigo-300">
            <Headset size={27} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
            Contact Qevora
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Let's get in
            <span className="block bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
              touch.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Have a question or inquiry? We'd be happy to hear from you.
            Reach out to our team using the contact details below.
          </p>

        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-5xl">

          <div className="mx-auto max-w-xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
              Get in Touch
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Contact Information
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Choose your preferred way to reach our team.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">

            {/* EMAIL CARD */}
            <div className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-100">
                <Mail size={22} />
              </div>

              <h3 className="mt-6 text-lg font-bold text-slate-900">
                Email Support
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Send us your questions or general inquiries.
              </p>

              <a
                href="mailto:support@qevora.example"
                className="mt-5 inline-block break-all text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
              >
                support@qevora.example
              </a>

            </div>

            {/* PHONE CARD */}
            <div className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition group-hover:bg-violet-100">
                <Phone size={22} />
              </div>

              <h3 className="mt-6 text-lg font-bold text-slate-900">
                Phone Support
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Contact us directly for general assistance.
              </p>

              <a
                href="tel:+910000000000"
                className="mt-5 inline-block text-sm font-semibold text-violet-600 transition hover:text-violet-800"
              >
                +91 00000 00000
              </a>

            </div>

          </div>

          <p className="mt-7 text-center text-xs text-slate-400">
            Demo contact information. Official details will be updated later.
          </p>

        </div>
      </section>

    </main>
  );
};

export default Contact;
