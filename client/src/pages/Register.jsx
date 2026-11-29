
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Loader2,
  Ticket,
  ShieldCheck,
  Zap,
  Headset,
  ArrowRight,
  UserRound,
  Mail,
  LockKeyhole,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      await register(name.trim(), email.trim(), password);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden bg-[#F5F7FA] px-4 py-10 sm:px-6 lg:px-8">

      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl shadow-[#14213D]/10 lg:grid-cols-2">

        {/* Branding section */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-[#14213D] p-10 text-white lg:flex xl:p-14">

          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full border-[35px] border-[#2DD4BF]/[0.07]" />

          {/* Brand */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2DD4BF] text-[#14213D] shadow-lg shadow-black/10">
              <Ticket size={25} />
            </div>

            <span className="text-2xl font-bold tracking-tight">
              Qevora
            </span>
          </div>

          {/* Introduction */}
          <div className="relative z-10 my-12">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/20 bg-[#2DD4BF]/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#2DD4BF]">
              <span className="h-2 w-2 rounded-full bg-[#2DD4BF]" />
              YOUR SUPPORT WORKSPACE
            </span>

            <h2 className="max-w-md text-4xl font-bold leading-tight xl:text-5xl">
              Better support
              <span className="block text-[#2DD4BF]">
                starts here.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-7 text-slate-300">
              Create your account and experience a simpler way
              to manage support requests and stay organized.
            </p>

            {/* Benefits */}
            <div className="mt-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-[#2DD4BF]">
                  <Zap size={20} />
                </div>
                <div>
                  <p className="font-semibold">Simple Management</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Manage support requests with ease.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-[#2DD4BF]">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="font-semibold">Secure Account</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Protected authentication and access.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-[#2DD4BF]">
                  <Headset size={20} />
                </div>
                <div>
                  <p className="font-semibold">Organized Support</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Keep your support activity in one place.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6">
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} Qevora. All rights reserved.
            </p>
            <span className="text-xs font-medium text-[#2DD4BF]">
              Helpdesk Platform
            </span>
          </div>
        </section>

        {/* Registration section */}
        <section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12 xl:px-16">

          <div className="w-full max-w-md">

            {/* Mobile brand */}
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14213D] text-[#2DD4BF]">
                <Ticket size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-[#14213D]">
                Qevora
              </span>
            </div>

            {/* Heading */}
            <div className="mb-7">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#2DD4BF]/10 text-teal-700">
                <UserRound size={23} />
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
                Get Started
              </p>

              <h1 className="text-3xl font-bold tracking-tight text-[#14213D] sm:text-4xl">
                Create your account
              </h1>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Join Qevora and manage your support requests.
              </p>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-700"
              >
                <ShieldCheck size={18} className="mt-0.5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {/* Registration form */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2.5 block text-sm font-semibold text-[#14213D]"
                >
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#2DD4BF] focus:bg-white focus:ring-4 focus:ring-[#2DD4BF]/10"
                  />
                </div>
              </div>

              {/* Email */}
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
                    placeholder="name@example.com"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#2DD4BF] focus:bg-white focus:ring-4 focus:ring-[#2DD4BF]/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2.5 block text-sm font-semibold text-[#14213D]"
                >
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    autoComplete="new-password"
                    minLength={8}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-11 pr-12 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#2DD4BF] focus:bg-white focus:ring-4 focus:ring-[#2DD4BF]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#14213D]"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  Use at least 8 characters.
                </p>
              </div>

              {/* Confirm password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2.5 block text-sm font-semibold text-[#14213D]"
                >
                  Confirm Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-11 pr-12 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#2DD4BF] focus:bg-white focus:ring-4 focus:ring-[#2DD4BF]/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#14213D]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#14213D] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#14213D]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1d3158] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            {/* Security note */}
            <div className="mt-5 flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3">
              <CheckCircle2 size={16} className="shrink-0 text-teal-700" />
              <p className="text-xs leading-5 text-slate-500">
                Your account is protected with secure authentication.
              </p>
            </div>

            {/* Login link */}
            <div className="mt-7 border-t border-slate-100 pt-6 text-center">
              <p className="text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-teal-700 transition hover:text-teal-800 hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </div>

            <p className="mt-7 text-center text-xs text-slate-400">
              © {new Date().getFullYear()} Qevora Helpdesk
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Register;
