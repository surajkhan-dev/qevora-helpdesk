
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  Mail,
  ShieldCheck,
  LockKeyhole,
  Save,
  X,
  Pencil,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, updateProfile } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setName(user?.name || "");
  }, [user?.name]);

  const handleEdit = () => {
    setName(user?.name || "");
    setMessage("");
    setError("");
    setEditing(true);
  };

  const handleCancel = () => {
    setName(user?.name || "");
    setEditing(false);
    setMessage("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = name.trim();

    if (trimmedName.length < 2 || trimmedName.length > 50) {
      setError("Name must be between 2 and 50 characters.");
      return;
    }

    if (trimmedName === user?.name) {
      setEditing(false);
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      await updateProfile({ name: trimmedName });

      setEditing(false);
      setMessage("Your profile has been updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update your profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const initials = (user?.name || "U")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const accountRole =
    user?.role === "admin" ? "Administrator" : "Customer";

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-6xl">

        {/* Back Navigation */}
        <Link
          to="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* Page Heading */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/10 px-3 py-1.5 text-xs font-semibold text-teal-700">
              <Sparkles size={13} />
              ACCOUNT SETTINGS
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              My Profile
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              Manage your personal information and keep your account details up to date.
            </p>
          </div>

          <div className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
            <ShieldCheck size={17} className="text-teal-600" />
            Account management
          </div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">

          {/* Profile Overview */}
          <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:col-span-4">

            <div className="relative h-28 overflow-hidden bg-primary">
              <div className="absolute -right-8 -top-16 h-48 w-48 rounded-full border-[28px] border-white/5" />
              <div className="absolute -bottom-20 left-8 h-36 w-36 rounded-full border-[24px] border-teal-400/10" />
              <div className="absolute right-8 top-7 h-3 w-3 rounded-full bg-teal-400/70" />
            </div>

            <div className="px-6 pb-6">
              <div className="-mt-12 flex flex-col items-center text-center">

                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-card bg-primary text-3xl font-bold text-white shadow-lg">
                  {initials}
                </div>

                <h2 className="mt-4 text-xl font-bold text-primary">
                  {user?.name || "User"}
                </h2>

                <p className="mt-1 max-w-full break-all text-sm text-muted-foreground">
                  {user?.email}
                </p>

                <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/10 px-3 py-1.5 text-xs font-semibold text-teal-700">
                  <ShieldCheck size={14} />
                  {accountRole}
                </span>
              </div>

              <div className="my-6 border-t border-border" />

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-muted-foreground">
                    Account type
                  </span>
                  <span className="text-sm font-semibold text-primary">
                    {accountRole}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-muted-foreground">
                    Profile
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600">
                    <CheckCircle2 size={15} />
                    Available
                  </span>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-border bg-background p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <UserRound size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary">
                      Personal account
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      Your account information is managed securely through Qevora.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Right Column */}
          <div className="space-y-6 lg:col-span-8">

            {/* Personal Information */}
            <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">

              <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-bold text-primary">
                    Personal Information
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Your basic account details.
                  </p>
                </div>

                {!editing && (
                  <button
                    type="button"
                    onClick={handleEdit}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-primary transition-all hover:border-teal-500/40 hover:bg-teal-500/5"
                  >
                    <Pencil size={15} />
                    Edit Profile
                  </button>
                )}
              </div>

              {/* Success Message */}
              {message && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-teal-500/20 bg-teal-500/10 p-4 text-sm text-teal-700"
                >
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                  <span>{message}</span>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-600"
                >
                  <AlertCircle size={19} className="mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Full Name */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-primary">
                    Full Name
                  </label>

                  <div className="relative">
                    <UserRound
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />

                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={!editing || saving}
                      maxLength={50}
                      className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 disabled:cursor-not-allowed disabled:bg-muted/60 disabled:opacity-90"
                      placeholder="Enter your full name"
                    />
                  </div>

                  {editing && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      Your name must contain between 2 and 50 characters.
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-primary">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />

                    <input
                      type="email"
                      value={user?.email || ""}
                      disabled
                      className="w-full cursor-not-allowed rounded-xl border border-border bg-muted/60 py-3.5 pl-11 pr-4 text-sm text-muted-foreground"
                    />
                  </div>

                  <p className="mt-2 text-xs text-muted-foreground">
                    Your registered email address cannot be changed here.
                  </p>
                </div>

                {/* Role */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-primary">
                    Account Role
                  </label>

                  <div className="relative">
                    <ShieldCheck
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />

                    <input
                      type="text"
                      value={accountRole}
                      disabled
                      className="w-full cursor-not-allowed rounded-xl border border-border bg-muted/60 py-3.5 pl-11 pr-4 text-sm text-muted-foreground"
                    />
                  </div>
                </div>

                {/* Actions */}
                {editing && (
                  <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={handleCancel}
                      disabled={saving}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <X size={16} />
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary/90 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Save size={16} />
                      {saving ? "Saving..." : "Save Changes"}
                    </button>
                  </div>
                )}
              </form>
            </section>

            {/* Security */}
            <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600">
                    <LockKeyhole size={23} />
                  </div>

                  <div>
                    <h2 className="font-bold text-primary">
                      Password & Security
                    </h2>

                    <p className="mt-1 max-w-md text-sm leading-6 text-muted-foreground">
                      Protect your account by keeping your password secure and updating it when necessary.
                    </p>
                  </div>
                </div>

                <Link
                  to="/forgot-password"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-primary transition-all hover:border-teal-500/40 hover:bg-teal-500/5"
                >
                  Reset Password
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </section>

          </div>
        </div>
      </div>
    </main>
  );
};

export default Profile;
