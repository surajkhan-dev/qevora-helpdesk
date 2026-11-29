
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import API from "../services/api";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post(
        `/auth/reset-password/${token}`,
        { password }
      );

      setSuccess(response.data.message || "Password reset successfully.");

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to reset password. The link may have expired."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-[#F5F7FB] px-4 py-14">
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full border-[50px] border-[#14213D]/[0.035]" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full border-[60px] border-[#2DD4BF]/[0.08]" />

      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_20px_60px_-20px_rgba(20,33,61,0.18)]">
        <div className="relative overflow-hidden bg-[#14213D] px-8 py-9 text-center">
          <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full border-[22px] border-white/[0.07]" />
          <div className="pointer-events-none absolute -bottom-20 -left-8 h-36 w-36 rounded-full border-[20px] border-[#2DD4BF]/10" />

          <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#2DD4BF] shadow-lg">
            <LockKeyhole size={30} />
          </div>

          <p className="relative text-sm font-semibold tracking-[0.2em] text-[#2DD4BF]">
            QEVORA
          </p>

          <h1 className="relative mt-3 text-2xl font-bold text-white">
            Reset Password
          </h1>

          <p className="relative mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-300">
            Create a new secure password for your Qevora account.
          </p>
        </div>

        <div className="p-6 sm:p-8">
          {error && (
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={19} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {success && (
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
              <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
              <p>{success}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#14213D]">
                New Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  disabled={loading || !!success}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-12 text-sm text-[#14213D] outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#2DD4BF] focus:bg-white focus:ring-4 focus:ring-[#2DD4BF]/15 disabled:opacity-60"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#14213D]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              <p className="mt-2 text-xs text-slate-500">
                Use at least 8 characters.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#14213D]">
                Confirm New Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  disabled={loading || !!success}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-[#14213D] outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#2DD4BF] focus:bg-white focus:ring-4 focus:ring-[#2DD4BF]/15 disabled:opacity-60"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !!success}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#14213D] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#14213D]/15 transition hover:bg-[#1d3156] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Updating Password..." : "Update Password"}
              {!loading && <ArrowLeft size={17} className="rotate-180" />}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-100" />
            <span className="text-xs text-slate-400">OR</span>
            <div className="h-px flex-1 bg-slate-100" />
          </div>

          <Link
            to="/login"
            className="flex items-center justify-center gap-2 text-sm font-semibold text-[#14213D] transition hover:text-teal-600"
          >
            <ArrowLeft size={16} />
            Back to Login
          </Link>

          <div className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-500">
            <ShieldCheck size={17} className="shrink-0 text-teal-600" />
            Your account security matters to us.
          </div>
        </div>
      </div>
    </main>
  );
};

export default ResetPassword;
