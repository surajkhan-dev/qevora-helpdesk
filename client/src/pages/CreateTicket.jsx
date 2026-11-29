
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Ticket,
  FileText,
  Tag,
  AlertCircle,
  Send,
  LoaderCircle,
  ShieldCheck,
  MessageSquareText,
  Clock3,
  CheckCircle2,
} from "lucide-react";
import { createTicket } from "../services/ticketService";

const categories = [
  "Technical Support",
  "Billing",
  "Account Issues",
  "Other",
];

const priorities = [
  { value: "Low", description: "General request" },
  { value: "Medium", description: "Needs attention" },
  { value: "High", description: "Urgent issue" },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#2DD4BF] focus:bg-white focus:ring-4 focus:ring-[#2DD4BF]/10";

const labelClass = "mb-2.5 block text-sm font-semibold text-[#14213D]";

const CreateTicket = () => {
  const navigate = useNavigate();

  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedSubject = subject.trim();
    const trimmedDescription = description.trim();

    const newErrors = {};

    if (trimmedSubject.length < 5) {
      newErrors.subject = "Subject must contain at least 5 characters.";
    } else if (trimmedSubject.length > 100) {
      newErrors.subject = "Subject cannot exceed 100 characters.";
    }

    if (!category) {
      newErrors.category = "Please select a category.";
    }

    if (!["Low", "Medium", "High"].includes(priority)) {
      newErrors.priority = "Please select a valid priority.";
    }

    if (trimmedDescription.length < 10) {
      newErrors.description =
        "Description must contain at least 10 characters.";
    } else if (trimmedDescription.length > 1000) {
      newErrors.description =
        "Description cannot exceed 1000 characters.";
    }

    setErrors(newErrors);
    setSaveError("");

    if (Object.keys(newErrors).length > 0) return;

    const ticketData = {
      subject: trimmedSubject,
      category,
      priority,
      description: trimmedDescription,
    };

    try {
      setLoading(true);
      await createTicket(ticketData);
      navigate("/dashboard");
    } catch (error) {
      setSaveError(
        error.response?.data?.message ||
          "Unable to create ticket. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F7FA] px-4 py-8 sm:px-6 lg:py-10">
      <div className="mx-auto max-w-6xl">

        {/* Back navigation */}
        <Link
          to="/dashboard"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-[#14213D]"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        {/* Page heading */}
        <div className="relative mb-8 overflow-hidden rounded-2xl bg-[#14213D] px-6 py-8 shadow-lg shadow-[#14213D]/10 sm:px-9 sm:py-10">
          <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />
          <div className="pointer-events-none absolute -bottom-28 right-40 h-56 w-56 rounded-full border-[28px] border-[#2DD4BF]/[0.08]" />

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/20 bg-[#2DD4BF]/10 px-3 py-1.5 text-xs font-semibold text-[#2DD4BF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF]" />
                SUPPORT CENTER
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Create a Support Ticket
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
                Tell us what you need help with. Submit your request and
                our support team will assist you.
              </p>
            </div>

            <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-[#2DD4BF] sm:flex">
              <Ticket size={38} strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">

          {/* Ticket form */}
          <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm"
          >
            <div className="border-b border-slate-100 px-5 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14213D]/[0.06] text-[#14213D]">
                  <FileText size={20} />
                </div>

                <div>
                  <h2 className="font-bold text-[#14213D]">
                    Ticket Information
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Fields marked with * are required
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 p-5 sm:p-8">

              {/* Subject */}
              <div>
                <label htmlFor="subject" className={labelClass}>
                  Subject <span className="text-red-500">*</span>
                </label>

                <input
                  id="subject"
                  type="text"
                  required
                  minLength={5}
                  maxLength={100}
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    setErrors((prev) => ({ ...prev, subject: "" }));
                  }}
                  placeholder="Briefly describe your issue"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby="subject-error"
                  className={`${inputClass} ${
                    errors.subject
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                      : ""
                  }`}
                />

                <div className="mt-2 flex justify-between gap-3">
                  {errors.subject ? (
                    <p
                      id="subject-error"
                      className="text-xs text-red-600"
                    >
                      {errors.subject}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400">
                      Minimum 5 characters
                    </p>
                  )}

                  <span className="shrink-0 text-xs font-medium text-slate-400">
                    {subject.length}/100
                  </span>
                </div>
              </div>

              {/* Category and priority */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="category" className={labelClass}>
                    <span className="inline-flex items-center gap-2">
                      <Tag size={15} />
                      Category <span className="text-red-500">*</span>
                    </span>
                  </label>

                  <select
                    id="category"
                    value={category}
                    onChange={(e) => {
                      setCategory(e.target.value);
                      setErrors((prev) => ({
                        ...prev,
                        category: "",
                      }));
                    }}
                    required
                    aria-invalid={Boolean(errors.category)}
                    className={`${inputClass} ${
                      errors.category ? "border-red-400" : ""
                    }`}
                  >
                    <option value="">Select category</option>
                    {categories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>

                  {errors.category && (
                    <p className="mt-2 text-xs text-red-600">
                      {errors.category}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="priority" className={labelClass}>
                    <span className="inline-flex items-center gap-2">
                      <AlertCircle size={15} />
                      Priority
                    </span>
                  </label>

                  <select
                    id="priority"
                    value={priority}
                    onChange={(e) => {
                      setPriority(e.target.value);
                      setErrors((prev) => ({
                        ...prev,
                        priority: "",
                      }));
                    }}
                    className={inputClass}
                  >
                    {priorities.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.value} — {item.description}
                      </option>
                    ))}
                  </select>

                  {errors.priority && (
                    <p className="mt-2 text-xs text-red-600">
                      {errors.priority}
                    </p>
                  )}
                </div>
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className={labelClass}>
                  Description <span className="text-red-500">*</span>
                </label>

                <textarea
                  id="description"
                  rows={7}
                  required
                  minLength={10}
                  maxLength={1000}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    setErrors((prev) => ({
                      ...prev,
                      description: "",
                    }));
                  }}
                  placeholder="Explain your issue in detail. Include any relevant information that can help our support team..."
                  aria-invalid={Boolean(errors.description)}
                  className={`${inputClass} min-h-40 resize-y leading-6 ${
                    errors.description
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                      : ""
                  }`}
                />

                <div className="mt-2 flex justify-between gap-3">
                  {errors.description ? (
                    <p className="text-xs text-red-600">
                      {errors.description}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400">
                      Minimum 10 characters
                    </p>
                  )}

                  <span className="shrink-0 text-xs font-medium text-slate-400">
                    {description.length}/1000
                  </span>
                </div>
              </div>

              {/* API error */}
              {saveError && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  <AlertCircle
                    size={19}
                    className="mt-0.5 shrink-0"
                  />
                  <p>{saveError}</p>
                </div>
              )}

              {/* Form actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#14213D] px-7 py-3 text-sm font-semibold text-white shadow-md shadow-[#14213D]/10 transition hover:bg-[#1d3157] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <LoaderCircle
                        size={17}
                        className="animate-spin"
                      />
                      Creating Ticket...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      Submit Ticket
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Information sidebar */}
          <aside className="space-y-5">

            {/* Process card */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2DD4BF]/10 text-teal-700">
                  <MessageSquareText size={20} />
                </div>

                <div>
                  <h3 className="font-bold text-[#14213D]">
                    What happens next?
                  </h3>
                  <p className="text-xs text-slate-500">
                    After submitting your ticket
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#14213D]/[0.06] text-[#14213D]">
                    <Send size={15} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Submit your request
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Your issue will be recorded in the support system.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#14213D]/[0.06] text-[#14213D]">
                    <Clock3 size={15} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Team review
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      The support team can review your submitted request.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2DD4BF]/15 text-teal-700">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Track your ticket
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Visit your dashboard to check your ticket.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Security card */}
            <div className="rounded-2xl border border-[#2DD4BF]/20 bg-[#E9FBF8] p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm">
                  <ShieldCheck size={21} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#14213D]">
                    Your request is protected
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-slate-600">
                    Your ticket is associated with your account and can
                    be tracked from your dashboard.
                  </p>
                </div>
              </div>
            </div>

          </aside>
        </div>

        <p className="mt-7 text-center text-xs text-slate-400">
          Qevora Helpdesk · Support made simple
        </p>
      </div>
    </main>
  );
};

export default CreateTicket;
