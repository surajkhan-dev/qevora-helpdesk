
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Ticket,
  ShieldCheck,
  ArrowRight,
  Loader2,
  LockKeyhole,
} from "lucide-react";
import API from "../services/api";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const response = await API.post("/auth/forgot-password", {
        email: email.trim(),
      });

      setSuccess(
        response.data.message ||
          "If an account exists with this email, a password reset link will be sent."
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to process your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden bg-[#F5F7FA] px-4 py-12 sm:px-6">

      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="relative w-full max-w-md">

        {/* Brand */}
        <div className="mb-8 flex justify-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14213D] text-[#2DD4BF] shadow-md shadow-[#14213D]/10">
              <Ticket size={24} />
            </div>

            <span className="text-2xl font-bold tracking-tight text-[#14213D]">
              Qevora
            </span>
          </Link>
        </div>

        {/* Main card */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl shadow-[#14213D]/[0.07]">

          {/* Top accent */}
          <div className="h-1.5 bg-gradient-to-r from-[#14213D] via-[#2DD4BF] to-[#14213D]" />

          <div className="p-6 sm:p-9">

            {/* Icon */}
            <div className="mb-7 flex justify-center">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-[#2DD4BF]/10 text-teal-700">
                <div className="absolute inset-0 rounded-2xl border border-[#2DD4BF]/20" />
                <LockKeyhole size={34} strokeWidth={1.7} />
              </div>
            </div>

            {/* Heading */}
            <div className="mb-8 text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
                Account Recovery
              </p>

              <h1 className="text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
                Forgot Password?
              </h1>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                No worries. Enter your registered email address and
                we'll send you a link to reset your password.
              </p>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                <AlertCircle size={19} className="mt-0.5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {/* Success */}
            {success && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
              >
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0"
                />
                <p className="leading-6">{success}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2.5 block text-sm font-semibold text-[#14213D]"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your registered email"
                    autoComplete="email"
                    required
                    disabled={loading}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#2DD4BF] focus:bg-white focus:ring-4 focus:ring-[#2DD4BF]/10 disabled:cursor-not-allowed disabled:opacity-60"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#14213D] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#14213D]/15 transition-all hover:-translate-y-0.5 hover:bg-[#1d3158] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending Reset Link...
                  </>
                ) : (
                  <>
                    Send Reset Link
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            {/* Security note */}
            <div className="mt-6 flex items-start gap-3 rounded-xl bg-slate-50 p-4">
              <ShieldCheck
                size={19}
                className="mt-0.5 shrink-0 text-teal-700"
              />
              <p className="text-xs leading-5 text-slate-500">
                Your account recovery request is handled securely.
              </p>
            </div>

            {/* Back to login */}
            <div className="mt-7 border-t border-slate-100 pt-6 text-center">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition hover:text-teal-800 hover:underline"
              >
                <ArrowLeft size={16} />
                Back to Login
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-7 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Qevora Helpdesk
        </p>
      </div>
    </main>
  );
};

export default ForgotPassword;
