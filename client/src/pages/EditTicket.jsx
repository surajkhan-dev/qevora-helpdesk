
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  FileText,
  Tag,
  Flag,
  Ticket,
  Save,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
  Type,
  MessageSquareText,
  X,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import {
  getTicketById,
  updateTicket,
} from "../services/ticketService";

const categories = [
  "Technical Support",
  "Billing",
  "Account Issues",
  "Other",
];

const EditTicket = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const isAdmin = user?.role === "admin";

  const [ticket, setTicket] = useState(null);
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [description, setDescription] = useState("");

  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch existing ticket
  useEffect(() => {
    let active = true;

    const fetchTicket = async () => {
      try {
        setLoading(true);
        setSaveError("");

        const result = await getTicketById(id);
        const existingTicket = result.data;

        if (!active) return;

        setTicket(existingTicket);
        setSubject(existingTicket.subject || "");
        setCategory(existingTicket.category || "");
        setPriority(existingTicket.priority || "Medium");
        setDescription(existingTicket.description || "");
      } catch (error) {
        if (!active) return;

        setTicket(null);
        setSaveError(
          error.response?.data?.message ||
            "Unable to load ticket. Please try again."
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchTicket();

    return () => {
      active = false;
    };
  }, [id]);

  // Check ticket ownership
  const ticketCreatorId =
    typeof ticket?.createdBy === "object"
      ? ticket.createdBy?._id
      : ticket?.createdBy;

  const currentUserId = user?._id || user?.id;

  const isOwner =
    Boolean(currentUserId) &&
    Boolean(ticketCreatorId) &&
    String(currentUserId) === String(ticketCreatorId);

  const canEdit = isAdmin || isOwner;

  const clearFieldError = (field) => {
    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  // Update ticket
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!ticket || !canEdit || saving) return;

    const trimmedSubject = subject.trim();
    const trimmedDescription = description.trim();

    const newErrors = {};

    if (trimmedSubject.length < 5) {
      newErrors.subject =
        "Subject must contain at least 5 characters.";
    } else if (trimmedSubject.length > 100) {
      newErrors.subject =
        "Subject cannot exceed 100 characters.";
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

    try {
      setSaving(true);

      const updatedData = {
        subject: trimmedSubject,
        category,
        priority,
        description: trimmedDescription,
      };

      await updateTicket(ticket._id, updatedData);

      navigate(`/ticket/${ticket._id}`);
    } catch (error) {
      setSaveError(
        error.response?.data?.message ||
          "Unable to update ticket. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <main className="min-h-screen bg-[#f3f6fb] px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-3xl animate-pulse space-y-5">
          <div className="h-5 w-40 rounded bg-slate-300" />
          <div className="h-36 rounded-2xl bg-slate-300" />
          <div className="h-[500px] rounded-2xl bg-white" />
        </div>
      </main>
    );
  }

  // Ticket not found
  if (!ticket) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f3f6fb] px-4 py-8">
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-lg">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-700">
            <AlertCircle size={28} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-slate-950">
            Ticket Not Found
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-700">
            {saveError || "The requested ticket could not be found."}
          </p>

          <Link
            to="/dashboard"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#14213d] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  // Unauthorized access
  if (!canEdit) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f3f6fb] px-4 py-8">
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-lg">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
            <ShieldCheck size={28} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-slate-950">
            Access Restricted
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-700">
            You do not have permission to edit this ticket.
            Only the ticket owner or an administrator can make changes.
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to={`/ticket/${id}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-100"
            >
              <ArrowLeft size={16} />
              Ticket Details
            </Link>

            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#14213d] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f3f6fb] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-5">

        {/* Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/ticket/${id}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 transition hover:text-teal-800"
          >
            <ArrowLeft size={17} />
            Back to Ticket
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-900">
            <ShieldCheck size={15} />
            Secure Ticket Editing
          </div>
        </div>

        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-2xl bg-[#14213d] shadow-lg">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl" />

          <div className="relative p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white">
                <Ticket size={15} />
                Support Ticket
              </span>

              <span className="rounded-full bg-teal-300 px-3 py-1.5 text-xs font-bold text-slate-950">
                Editing
              </span>
            </div>

            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-teal-300">
              Ticket Management
            </p>

            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Edit Ticket
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-200">
              Update your support request details and keep your information
              accurate.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-200">
              <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">
                Ticket ID: {ticket._id?.toUpperCase()}
              </span>

              <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">
                Status: {ticket.status}
              </span>
            </div>
          </div>
        </section>

        {/* Error Alert */}
        {saveError && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-semibold text-red-900"
          >
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
            <p>{saveError}</p>
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleUpdate}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
                <FileText size={19} />
              </div>

              <div>
                <h2 className="text-lg font-extrabold text-slate-950">
                  Ticket Information
                </h2>
                <p className="mt-0.5 text-xs font-medium text-slate-600">
                  Update the fields below
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5 p-5 sm:p-6">

            {/* Subject */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label
                  htmlFor="subject"
                  className="flex items-center gap-2 text-sm font-bold text-slate-800"
                >
                  <Type size={16} className="text-teal-700" />
                  Subject
                </label>

                <span className="text-xs font-medium text-slate-500">
                  {subject.length}/100
                </span>
              </div>

              <input
                id="subject"
                type="text"
                required
                minLength={5}
                maxLength={100}
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  clearFieldError("subject");
                }}
                placeholder="Enter a clear ticket subject"
                aria-invalid={Boolean(errors.subject)}
                className={`w-full rounded-lg border bg-white px-3.5 py-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:ring-2 ${
                  errors.subject
                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                    : "border-slate-300 focus:border-teal-600 focus:ring-teal-100"
                }`}
              />

              {errors.subject && (
                <p className="mt-1.5 text-xs font-semibold text-red-700">
                  {errors.subject}
                </p>
              )}
            </div>

            {/* Category and Priority */}
            <div className="grid gap-5 sm:grid-cols-2">

              {/* Category */}
              <div>
                <label
                  htmlFor="category"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800"
                >
                  <Tag size={16} className="text-teal-700" />
                  Category
                </label>

                <select
                  id="category"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    clearFieldError("category");
                  }}
                  required
                  aria-invalid={Boolean(errors.category)}
                  className={`w-full rounded-lg border bg-white px-3.5 py-3 text-sm font-medium text-slate-950 outline-none transition focus:ring-2 ${
                    errors.category
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                      : "border-slate-300 focus:border-teal-600 focus:ring-teal-100"
                  }`}
                >
                  <option value="">Select category</option>

                  {!categories.includes(category) && category && (
                    <option value={category}>{category}</option>
                  )}

                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                {errors.category && (
                  <p className="mt-1.5 text-xs font-semibold text-red-700">
                    {errors.category}
                  </p>
                )}
              </div>

              {/* Priority */}
              <div>
                <label
                  htmlFor="priority"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800"
                >
                  <Flag size={16} className="text-orange-700" />
                  Priority
                </label>

                <select
                  id="priority"
                  value={priority}
                  onChange={(e) => {
                    setPriority(e.target.value);
                    clearFieldError("priority");
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm font-medium text-slate-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>

                {errors.priority && (
                  <p className="mt-1.5 text-xs font-semibold text-red-700">
                    {errors.priority}
                  </p>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label
                  htmlFor="description"
                  className="flex items-center gap-2 text-sm font-bold text-slate-800"
                >
                  <MessageSquareText size={16} className="text-teal-700" />
                  Description
                </label>

                <span className="text-xs font-medium text-slate-500">
                  {description.length}/1000
                </span>
              </div>

              <textarea
                id="description"
                rows={6}
                required
                minLength={10}
                maxLength={1000}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  clearFieldError("description");
                }}
                placeholder="Describe your issue in detail..."
                aria-invalid={Boolean(errors.description)}
                className={`w-full resize-y rounded-lg border bg-white px-3.5 py-3 text-sm leading-6 text-slate-950 outline-none transition placeholder:text-slate-400 focus:ring-2 ${
                  errors.description
                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                    : "border-slate-300 focus:border-teal-600 focus:ring-teal-100"
                }`}
              />

              {errors.description && (
                <p className="mt-1.5 text-xs font-semibold text-red-700">
                  {errors.description}
                </p>
              )}
            </div>

            {/* Status Information */}
            <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
              <Sparkles
                size={18}
                className="mt-0.5 shrink-0 text-blue-800"
              />

              <p className="text-sm leading-6 text-blue-950">
                <strong>Ticket status:</strong> {ticket.status}. Status
                changes are managed separately by the support administrator.
              </p>
            </div>
          </div>

          {/* Form Footer */}
          <div className="flex flex-col-reverse justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <Link
              to={`/ticket/${id}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-100"
            >
              <X size={16} />
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#14213d] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  Saving Changes...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>

        {/* Footer Note */}
        <div className="flex items-center justify-center gap-2 py-1 text-xs font-medium text-slate-500">
          <CheckCircle2 size={15} className="text-teal-700" />
          Your ticket information is securely managed by Qevora Helpdesk.
        </div>
      </div>
    </main>
  );
};

export default EditTicket;
