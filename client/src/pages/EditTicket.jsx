
import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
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
  Open: "bg-blue-500/10 text-blue-700 border-blue-500/20",
  "In Progress": "bg-amber-500/10 text-amber-700 border-amber-500/20",
  Resolved: "bg-teal-500/10 text-teal-700 border-teal-500/20",
};

const priorityStyles = {
  Low: "bg-slate-500/10 text-slate-600 border-slate-500/20",
  Medium: "bg-orange-500/10 text-orange-700 border-orange-500/20",
  High: "bg-red-500/10 text-red-700 border-red-500/20",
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

const InfoCard = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-4 transition-colors hover:border-teal-500/30">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-700">
      <Icon size={19} />
    </div>

    <div className="min-w-0">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-primary">
        {value}
      </p>
    </div>
  </div>
);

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
          "Unable to load ticket details. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchTicket();
  }, [fetchTicket]);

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
          "Unable to update ticket status. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!ticket || !canManageTicket || saving || deleting) return;

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this ticket?"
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
          "Unable to delete ticket. Please try again."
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
      <main className="min-h-screen bg-background px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-6xl animate-pulse space-y-5">
          <div className="h-5 w-44 rounded-lg bg-muted" />
          <div className="h-48 rounded-2xl bg-muted" />
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="h-80 rounded-2xl bg-card lg:col-span-2" />
            <div className="h-80 rounded-2xl bg-card" />
          </div>
        </div>
      </main>
    );
  }

  if (!ticket) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4 py-8">
        <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-7 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10 text-red-600">
            <AlertCircle size={28} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-primary">
            Unable to Load Ticket
          </h1>

          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {error || "The requested ticket could not be found."}
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={fetchTicket}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
            >
              <RefreshCw size={17} />
              Try Again
            </button>

            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-primary transition hover:bg-muted"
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
    ticket.createdBy?.name ||
    ticket.createdBy?.email ||
    "Ticket requester";

  const statusColor =
    statusStyles[ticket.status] ||
    "bg-muted text-muted-foreground border-border";

  const priorityColor =
    priorityStyles[ticket.priority] || priorityStyles.Medium;

  return (
    <main className="min-h-screen bg-background px-4 py-7 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-6xl space-y-6">

        {/* Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-primary"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/10 px-3 py-1.5 text-xs font-semibold text-teal-700">
            <ShieldCheck size={15} />
            Secure Ticket Workspace
          </span>
        </div>

        {/* Ticket Hero */}
        <section className="relative isolate overflow-hidden rounded-2xl bg-[#14213D] shadow-lg">
          <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-36 left-1/3 h-64 w-64 rounded-full border-[30px] border-teal-400/10" />

          <div className="relative p-5 sm:p-7 lg:p-8">
            <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-start">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
                    <Ticket size={15} />
                    Support Ticket
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full bg-teal-300 px-3 py-1.5 text-xs font-bold text-[#14213D]">
                    <Activity size={14} />
                    {ticket.status}
                  </span>
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-teal-300">
                  Ticket Details
                </p>

                <h1 className="mt-2 max-w-3xl break-words text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                  {ticket.subject}
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                  View your support request, review its information and follow
                  the latest ticket updates.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white">
                    <span className="text-slate-300">Ticket ID:</span>
                    <span className="break-all">{ticketId}</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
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
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-300 px-4 py-3 text-sm font-bold text-[#14213D] shadow-sm transition hover:bg-teal-200"
                  >
                    <Pencil size={16} />
                    Edit Ticket
                  </Link>

                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={saving || deleting}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-300/30 bg-red-500/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-500/30 disabled:cursor-not-allowed disabled:opacity-50"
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

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <CalendarDays size={15} className="text-teal-300" />
                Created {createdDate}
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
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
            className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-700"
          >
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Status and Priority */}
        <section className="grid gap-5 md:grid-cols-2">

          {/* Status */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:shadow-md sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-700">
                  <CircleDot size={21} />
                </div>

                <div>
                  <h2 className="font-bold text-primary">Ticket Status</h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Current progress
                  </p>
                </div>
              </div>

              <span className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${statusColor}`}>
                {ticket.status}
              </span>
            </div>

            {isAdmin ? (
              <div className="mt-6">
                <label
                  htmlFor="ticket-status"
                  className="mb-2 block text-sm font-semibold text-primary"
                >
                  Change ticket status
                </label>

                <div className="flex items-center gap-3">
                  <select
                    id="ticket-status"
                    value={ticket.status}
                    disabled={saving || deleting}
                    onChange={(e) => handleStatusChange(e.target.value)}
                    className="min-h-12 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 disabled:opacity-50"
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>

                  {saving && (
                    <LoaderCircle
                      size={20}
                      className="animate-spin text-teal-600"
                    />
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-6 rounded-xl bg-muted/60 p-4">
                <p className="text-sm leading-6 text-muted-foreground">
                  Ticket status is managed by the support administrator.
                </p>
              </div>
            )}
          </div>

          {/* Priority */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:shadow-md sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-orange-700">
                  <Flag size={21} />
                </div>

                <div>
                  <h2 className="font-bold text-primary">Priority Level</h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Ticket urgency
                  </p>
                </div>
              </div>

              <span className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${priorityColor}`}>
                {ticket.priority || "Medium"}
              </span>
            </div>

            <div className="mt-6 rounded-xl bg-muted/60 p-4">
              <p className="text-sm font-semibold text-primary">
                Priority Information
              </p>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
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

          {/* Left Content */}
          <div className="space-y-5 lg:col-span-2">

            {/* Description */}
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className="flex items-center justify-between border-b border-border px-5 py-5 sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-700">
                    <MessageSquareText size={19} />
                  </div>

                  <div>
                    <h2 className="font-bold text-primary">
                      Ticket Description
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Request details and information
                    </p>
                  </div>
                </div>

                <FileText size={20} className="text-muted-foreground" />
              </div>

              <div className="p-5 sm:p-6">
                <p className="whitespace-pre-wrap break-words text-sm leading-7 text-foreground sm:text-[15px]">
                  {ticket.description}
                </p>
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-700">
                  <Activity size={19} />
                </div>

                <div>
                  <h2 className="font-bold text-primary">
                    Activity Timeline
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Ticket activity overview
                  </p>
                </div>
              </div>

              <div className="relative ml-3 mt-8 space-y-8 border-l-2 border-border pl-7">
                <div className="relative">
                  <span className="absolute -left-[37px] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-teal-500/15 text-teal-700 ring-4 ring-card">
                    <CheckCircle2 size={15} />
                  </span>

                  <h3 className="text-sm font-bold text-primary">
                    Ticket Created
                  </h3>

                  <p className="mt-1.5 text-xs font-medium text-muted-foreground">
                    {createdDate}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    The support ticket was successfully created and submitted.
                  </p>
                </div>

                {isUpdated && (
                  <div className="relative">
                    <span className="absolute -left-[37px] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/15 text-blue-700 ring-4 ring-card">
                      <RefreshCw size={14} />
                    </span>

                    <h3 className="text-sm font-bold text-primary">
                      Ticket Updated
                    </h3>

                    <p className="mt-1.5 text-xs font-medium text-muted-foreground">
                      {updatedDate}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      The ticket information was modified.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-7 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle
                    size={18}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />

                  <p className="text-xs leading-6 text-muted-foreground">
                    This timeline displays the creation and last-update
                    timestamps available for this ticket.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-5">

            {/* Overview */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-700">
                  <FileText size={19} />
                </div>

                <h2 className="font-bold text-primary">Ticket Overview</h2>
              </div>

              <div className="mt-5 space-y-3">
                <InfoCard
                  icon={Tag}
                  label="Category"
                  value={ticket.category || "Not specified"}
                />

                <InfoCard
                  icon={CalendarDays}
                  label="Created On"
                  value={createdDate}
                />

                <InfoCard
                  icon={Clock}
                  label="Last Updated"
                  value={updatedDate}
                />
              </div>
            </div>

            {/* Requester */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <h2 className="font-bold text-primary">
                Requester Information
              </h2>

              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-base font-bold text-teal-300">
                  {getInitials(creatorName)}
                </div>

                <div className="min-w-0">
                  <p className="break-words text-sm font-semibold text-primary">
                    {creatorName}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    Ticket Requester
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-xl bg-muted/60 p-3 text-xs font-medium text-muted-foreground">
                <UserRound size={16} />
                Requester account
              </div>
            </div>

            {/* Help Card */}
            <div className="relative isolate overflow-hidden rounded-2xl bg-[#14213D] p-5 text-white shadow-md">
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full border-[20px] border-white/5" />

              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                  <ShieldCheck size={21} />
                </div>

                <h2 className="mt-4 text-lg font-bold">
                  Need assistance?
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Keep your ticket information handy and use its ID when
                  referring to this support request.
                </p>

                <button
                  type="button"
                  onClick={handleCopyId}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-300 px-3 py-3 text-sm font-bold text-[#14213D] transition hover:bg-teal-200"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Ticket ID Copied" : "Copy Ticket ID"}
                </button>
              </div>
            </div>
          </aside>
        </section>

        {/* Footer Navigation */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-5 shadow-sm sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold text-primary">
              Qevora Helpdesk
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Support ticket management workspace
            </p>
          </div>

          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
          >
            <ArrowLeft size={16} />
            Return to Dashboard
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </main>
  );
};

export default TicketDetails;
