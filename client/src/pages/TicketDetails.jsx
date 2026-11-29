import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileText,
  Tag,
  Flag,
  Ticket,
  Pencil,
  Trash2,
  RefreshCw,
  LoaderCircle,
  CircleDot,
  Copy,
  Check,
  ShieldCheck,
  UserRound,
  Sparkles,
  ArrowUpRight,
  Activity,
  MessageSquareText,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import {
  getTicketById,
  updateTicket,
  deleteTicket,
} from "../services/ticketService";

const statusStyles = {
  Open: "bg-blue-100 text-blue-900 border-blue-200",
  "In Progress": "bg-amber-100 text-amber-950 border-amber-200",
  Resolved: "bg-emerald-100 text-emerald-950 border-emerald-200",
};

const priorityStyles = {
  Low: "bg-slate-100 text-slate-800 border-slate-300",
  Medium: "bg-orange-100 text-orange-950 border-orange-200",
  High: "bg-red-100 text-red-950 border-red-200",
};

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "U";

const InfoCard = ({ icon: Icon, label, value, accent = "teal" }) => {
  const accents = {
    teal: "bg-teal-50 text-teal-800",
    blue: "bg-blue-50 text-blue-800",
    violet: "bg-violet-50 text-violet-800",
  };

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:border-teal-200 hover:shadow-md">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accents[accent]}`}
        >
          <Icon size={19} />
        </div>

        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-slate-600">{label}</p>
          <p className="mt-1 break-words text-sm font-bold text-slate-950">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
};

const TicketDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const isAdmin = user?.role === "admin";

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [copied, setCopied] = useState(false);

  const fetchTicket = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getTicketById(id);
      setTicket(result.data);
    } catch (err) {
      setTicket(null);
      setError(
        err.response?.data?.message ||
          "Unable to load ticket details. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTicket();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchTicket]);

  // Check whether the logged-in customer owns this ticket.
  const ticketCreatorId =
    typeof ticket?.createdBy === "object"
      ? ticket.createdBy?._id
      : ticket?.createdBy;

  const currentUserId = user?._id || user?.id;

  const isOwner =
    Boolean(currentUserId) &&
    Boolean(ticketCreatorId) &&
    String(currentUserId) === String(ticketCreatorId);

  const canManageTicket = isAdmin || isOwner;

  const handleStatusChange = async (newStatus) => {
    if (
      !isAdmin ||
      !ticket ||
      newStatus === ticket.status ||
      saving ||
      deleting
    ) {
      return;
    }

    try {
      setSaving(true);
      setError("");

      const result = await updateTicket(ticket._id, {
        status: newStatus,
      });

      setTicket(result.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update ticket status. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!ticket || !canManageTicket || saving || deleting) return;

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this ticket?",
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");

      await deleteTicket(ticket._id);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete ticket. Please try again.",
      );
      setDeleting(false);
    }
  };

  const handleCopyId = async () => {
    if (!ticket?._id) return;

    try {
      await navigator.clipboard.writeText(ticket._id);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Unable to copy ticket ID. Please copy it manually.");
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-100 px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-6xl animate-pulse space-y-5">
          <div className="h-5 w-44 rounded-lg bg-slate-300" />
          <div className="h-48 rounded-2xl bg-slate-300" />
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="h-80 rounded-2xl bg-white lg:col-span-2" />
            <div className="h-80 rounded-2xl bg-white" />
          </div>
        </div>
      </main>
    );
  }

  if (!ticket) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-lg">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-700">
            <AlertCircle size={28} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-slate-950">
            Unable to Load Ticket
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-700">
            {error || "The requested ticket could not be found."}
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={fetchTicket}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700"
            >
              <RefreshCw size={17} />
              Try Again
            </button>

            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-100"
            >
              <ArrowLeft size={17} />
              Dashboard
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const ticketId = ticket._id?.toUpperCase();
  const createdDate = formatDate(ticket.createdAt);
  const updatedDate = formatDate(ticket.updatedAt);

  const createdTimestamp = new Date(ticket.createdAt).getTime();
  const updatedTimestamp = new Date(ticket.updatedAt).getTime();

  const isUpdated =
    Number.isFinite(createdTimestamp) &&
    Number.isFinite(updatedTimestamp) &&
    updatedTimestamp > createdTimestamp + 1000;

  const creatorName =
    ticket.createdBy?.name || ticket.createdBy?.email || "Ticket requester";

  const statusColor =
    statusStyles[ticket.status] ||
    "bg-slate-100 text-slate-800 border-slate-300";

  const priorityColor =
    priorityStyles[ticket.priority] || priorityStyles.Medium;

  return (
    <main className="min-h-screen bg-[#f3f6fb] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-lg text-sm font-bold text-slate-700 transition hover:text-teal-800"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-900">
            <ShieldCheck size={15} />
            Secure Ticket Workspace
          </div>
        </div>

        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-2xl bg-[#14213d] shadow-lg">
          <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-36 left-1/3 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />

          <div className="relative p-5 sm:p-6 lg:p-7">
            <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-start">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white">
                    <Ticket size={15} />
                    Support Ticket
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full bg-teal-300 px-3 py-1.5 text-xs font-bold text-slate-950">
                    <Activity size={14} />
                    {ticket.status}
                  </span>
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-teal-300">
                  Ticket Details
                </p>

                <h1 className="mt-2 max-w-3xl break-words text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                  {ticket.subject}
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200">
                  View the support request, review its information, and follow
                  the latest ticket updates.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
                    <span className="text-slate-300">Ticket ID:</span>
                    <span className="break-all">{ticketId}</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/20"
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? "Copied" : "Copy ID"}
                  </button>
                </div>
              </div>

              {canManageTicket && (
                <div className="flex shrink-0 flex-wrap gap-2">
                  <Link
                    to={`/ticket/${ticket._id}/edit`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-300 px-4 py-2.5 text-sm font-bold text-slate-950 shadow-md transition hover:bg-teal-200"
                  >
                    <Pencil size={16} />
                    Edit Ticket
                  </Link>

                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={saving || deleting}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-300/40 bg-red-500/15 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-500/30 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {deleting ? (
                      <LoaderCircle size={16} className="animate-spin" />
                    ) : (
                      <Trash2 size={16} />
                    )}
                    {deleting ? "Deleting..." : "Delete"}
                  </button>
                </div>
              )}
            </div>

            {/* Hero Footer */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                <CalendarDays size={15} className="text-teal-300" />
                Created {createdDate}
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                <Clock size={15} className="text-teal-300" />
                Updated {updatedDate}
              </div>
            </div>
          </div>
        </section>

        {/* Error Alert */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-semibold text-red-900"
          >
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Status and Priority */}
        <section className="grid gap-4 md:grid-cols-2">
          {/* Status */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                  <CircleDot size={21} />
                </div>

                <div>
                  <h2 className="text-base font-extrabold text-slate-950">
                    Ticket Status
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-slate-600">
                    Current progress
                  </p>
                </div>
              </div>

              <span
                className={`rounded-full border px-3 py-1.5 text-xs font-extrabold ${statusColor}`}
              >
                {ticket.status}
              </span>
            </div>

            {isAdmin ? (
              <div className="mt-5">
                <label
                  htmlFor="ticket-status"
                  className="mb-2 block text-sm font-bold text-slate-800"
                >
                  Change ticket status
                </label>

                <div className="flex items-center gap-3">
                  <select
                    id="ticket-status"
                    value={ticket.status}
                    disabled={saving || deleting}
                    onChange={(e) => handleStatusChange(e.target.value)}
                    className="min-h-11 min-w-0 flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100 disabled:opacity-50"
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>

                  {saving && (
                    <LoaderCircle
                      size={20}
                      className="animate-spin text-teal-700"
                    />
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-lg bg-slate-50 p-3">
                <p className="text-sm leading-6 text-slate-700">
                  Ticket status is managed by the support administrator.
                </p>
              </div>
            )}
          </div>

          {/* Priority */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-800">
                  <Flag size={21} />
                </div>

                <div>
                  <h2 className="text-base font-extrabold text-slate-950">
                    Priority Level
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-slate-600">
                    Ticket urgency
                  </p>
                </div>
              </div>

              <span
                className={`rounded-full border px-3 py-1.5 text-xs font-extrabold ${priorityColor}`}
              >
                {ticket.priority || "Medium"}
              </span>
            </div>

            <div className="mt-5 rounded-lg bg-slate-50 p-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                <Sparkles size={17} className="text-orange-600" />
                Priority Information
              </div>

              <p className="mt-2 text-sm leading-6 text-slate-700">
                {ticket.priority === "High"
                  ? "This ticket has high priority and needs attention."
                  : ticket.priority === "Low"
                    ? "This ticket has low priority."
                    : "This ticket has a standard priority level."}
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="grid items-start gap-5 lg:grid-cols-3">
          {/* Left Column */}
          <div className="space-y-5 lg:col-span-2">
            {/* Description */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
                    <MessageSquareText size={19} />
                  </div>

                  <div>
                    <h2 className="text-lg font-extrabold text-slate-950">
                      Ticket Description
                    </h2>
                    <p className="mt-0.5 text-xs font-medium text-slate-600">
                      Request details and information
                    </p>
                  </div>
                </div>

                <FileText size={20} className="text-slate-400" />
              </div>

              <div className="p-5">
                <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-800 sm:text-[15px]">
                  {ticket.description}
                </p>
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-800">
                  <Activity size={19} />
                </div>

                <div>
                  <h2 className="text-lg font-extrabold text-slate-950">
                    Activity Timeline
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-slate-600">
                    Ticket activity overview
                  </p>
                </div>
              </div>

              <div className="relative ml-3 mt-7 space-y-7 border-l-2 border-slate-200 pl-7">
                <div className="relative">
                  <span className="absolute -left-[37px] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 ring-4 ring-white">
                    <CheckCircle2 size={15} />
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-extrabold text-slate-950">
                      Ticket Created
                    </h3>

                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-900">
                      Submitted
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs font-semibold text-slate-600">
                    {createdDate}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    The support ticket was successfully created and submitted.
                  </p>
                </div>

                {isUpdated && (
                  <div className="relative">
                    <span className="absolute -left-[37px] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-teal-100 text-teal-900 ring-4 ring-white">
                      <RefreshCw size={14} />
                    </span>

                    <h3 className="text-sm font-extrabold text-slate-950">
                      Ticket Updated
                    </h3>

                    <p className="mt-1.5 text-xs font-semibold text-slate-600">
                      {updatedDate}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      The ticket information was modified.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-7 rounded-xl border border-blue-200 bg-blue-50 p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle
                    size={18}
                    className="mt-0.5 shrink-0 text-blue-800"
                  />

                  <p className="text-sm leading-6 text-blue-950">
                    <strong>Activity tracking:</strong> This timeline displays
                    creation and last-update timestamps. A complete
                    status-change history requires a dedicated backend activity
                    log.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-5">
            {/* Overview */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
                  <FileText size={19} />
                </div>

                <h2 className="text-lg font-extrabold text-slate-950">
                  Overview
                </h2>
              </div>

              <div className="mt-5 space-y-3">
                <InfoCard
                  icon={Tag}
                  label="Category"
                  value={ticket.category || "Not specified"}
                  accent="teal"
                />

                <InfoCard
                  icon={CalendarDays}
                  label="Created On"
                  value={createdDate}
                  accent="blue"
                />

                <InfoCard
                  icon={Clock}
                  label="Last Updated"
                  value={updatedDate}
                  accent="violet"
                />
              </div>
            </div>

            {/* Requester */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-extrabold text-slate-950">
                Requester Information
              </h2>

              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#14213d] text-base font-extrabold text-teal-300">
                  {getInitials(creatorName)}
                </div>

                <div className="min-w-0">
                  <p className="break-words text-sm font-bold text-slate-950">
                    {creatorName}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    Ticket Requester
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-lg bg-slate-50 p-3 text-xs font-semibold text-slate-700">
                <UserRound size={16} />
                Requester account
              </div>
            </div>

            {/* Help Card */}
            <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#14213d] to-[#203b63] p-5 text-white shadow-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                <ShieldCheck size={21} />
              </div>

              <h2 className="mt-4 text-lg font-extrabold">Need assistance?</h2>

              <p className="mt-2 text-sm leading-6 text-slate-200">
                Keep your ticket information updated and use its ID when
                referring to this support request.
              </p>

              <button
                type="button"
                onClick={handleCopyId}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-300 px-3 py-2.5 text-sm font-extrabold text-slate-950 transition hover:bg-teal-200"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Ticket ID Copied" : "Copy Ticket ID"}
                {!copied && <ArrowUpRight size={16} />}
              </button>
            </div>
          </aside>
        </section>

        {/* Bottom Navigation */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-extrabold text-slate-950">
              Qevora Helpdesk
            </p>
            <p className="mt-1 text-xs font-medium text-slate-600">
              Support ticket management workspace
            </p>
          </div>

          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#14213d] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800"
          >
            <ArrowLeft size={16} />
            Return to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
};

export default TicketDetails;
