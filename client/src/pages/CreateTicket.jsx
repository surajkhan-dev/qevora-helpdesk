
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
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-800";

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
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl">

        {/* Back navigation */}
        <Link
          to="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-teal-700"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        {/* Page heading */}
        <div className="mb-7">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#14213D] text-[#2DD4BF]">
            <Ticket size={24} />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
            Create a Support Ticket
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
            Tell us what you need help with. Our support team will review
            your request and assist you.
          </p>
        </div>

        {/* Form card */}
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="border-b border-slate-200 px-5 py-4 sm:px-7">
            <h2 className="text-lg font-bold text-slate-900">
              Ticket Information
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Complete the fields below to submit your request.
            </p>
          </div>

          <div className="space-y-6 p-5 sm:p-7">

            {/* Subject */}
            <div>
              <label htmlFor="subject" className={labelClass}>
                <span className="inline-flex items-center gap-2">
                  <FileText size={16} />
                  Subject <span className="text-red-500">*</span>
                </span>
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
                  errors.subject ? "border-red-400 focus:border-red-500" : ""
                }`}
              />

              <div className="mt-1.5 flex justify-between gap-3">
                {errors.subject ? (
                  <p id="subject-error" className="text-xs text-red-600">
                    {errors.subject}
                  </p>
                ) : (
                  <p className="text-xs text-slate-500">
                    Minimum 5 characters
                  </p>
                )}

                <span className="shrink-0 text-xs text-slate-500">
                  {subject.length}/100
                </span>
              </div>
            </div>

            {/* Category and Priority */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div>
                <label htmlFor="category" className={labelClass}>
                  <span className="inline-flex items-center gap-2">
                    <Tag size={16} />
                    Category <span className="text-red-500">*</span>
                  </span>
                </label>

                <select
                  id="category"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setErrors((prev) => ({ ...prev, category: "" }));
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
                  <p className="mt-1.5 text-xs text-red-600">
                    {errors.category}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="priority" className={labelClass}>
                  <span className="inline-flex items-center gap-2">
                    <AlertCircle size={16} />
                    Priority
                  </span>
                </label>

                <select
                  id="priority"
                  value={priority}
                  onChange={(e) => {
                    setPriority(e.target.value);
                    setErrors((prev) => ({ ...prev, priority: "" }));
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
                  <p className="mt-1.5 text-xs text-red-600">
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
                rows={6}
                required
                minLength={10}
                maxLength={1000}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  setErrors((prev) => ({ ...prev, description: "" }));
                }}
                placeholder="Explain your issue in detail. Include any relevant information that can help our support team..."
                aria-invalid={Boolean(errors.description)}
                className={`${inputClass} min-h-36 resize-y leading-6 ${
                  errors.description ? "border-red-400" : ""
                }`}
              />

              <div className="mt-1.5 flex justify-between gap-3">
                {errors.description ? (
                  <p className="text-xs text-red-600">
                    {errors.description}
                  </p>
                ) : (
                  <p className="text-xs text-slate-500">
                    Minimum 10 characters
                  </p>
                )}

                <span className="shrink-0 text-xs text-slate-500">
                  {description.length}/1000
                </span>
              </div>
            </div>

            {/* API error */}
            {saveError && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                <AlertCircle size={19} className="mt-0.5 shrink-0" />
                <p>{saveError}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#14213D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1d3157] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={17} className="animate-spin" />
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

        {/* Security note */}
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-teal-100 bg-teal-50/70 p-4">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-teal-700" />
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Your request is protected
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              Your ticket will be associated with your account and can be
              tracked from your dashboard.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
};

export default CreateTicket;
