
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Clock, CircleCheck } from "lucide-react";
import {
  getTicketById,
  updateTicket,
  deleteTicket,
} from "../services/ticketService";

const TicketDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // FETCH SINGLE TICKET FROM BACKEND
  useEffect(() => {
    const fetchTicket = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getTicketById(id);
        setTicket(result.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load ticket details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [id]);

  // FORMAT DATE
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

  // UPDATE TICKET STATUS
  const handleStatusChange = async (newStatus) => {
    if (!ticket || newStatus === ticket.status) return;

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
          "Unable to update ticket status."
      );
    } finally {
      setSaving(false);
    }
  };

  // DELETE TICKET
  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (!confirmDelete) return;

    try {
      setSaving(true);
      setError("");

      await deleteTicket(ticket._id);

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete ticket."
      );
      setSaving(false);
    }
  };

  // LOADING STATE
  if (loading) {
    return (
      <main className="min-h-screen bg-background px-6 py-10">
        <p className="text-text-muted">
          Loading ticket details...
        </p>
      </main>
    );
  }

  // ERROR / NOT FOUND STATE
  if (error && !ticket) {
    return (
      <main className="min-h-screen bg-background px-6 py-10">
        <h1 className="text-2xl font-bold text-primary">
          Unable to Load Ticket
        </h1>

        <p className="mt-3 text-red-500">{error}</p>

        <Link
          to="/dashboard"
          className="mt-4 inline-block text-primary hover:underline"
        >
          Back to Dashboard
        </Link>
      </main>
    );
  }

  if (!ticket) {
    return (
      <main className="min-h-screen bg-background px-6 py-10">
        <h1 className="text-2xl font-bold text-primary">
          Ticket Not Found
        </h1>

        <Link
          to="/dashboard"
          className="mt-4 inline-block text-primary hover:underline"
        >
          Back to Dashboard
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-4xl">

        <Link
          to="/dashboard"
          className="text-sm font-medium text-primary hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-6 rounded-lg border border-border bg-white p-6">

          {/* TICKET HEADER */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-text-muted">
                {ticket._id}
              </p>

              <h1 className="mt-2 text-2xl font-bold text-primary">
                {ticket.subject}
              </h1>
            </div>

            <select
              value={ticket.status}
              disabled={saving}
              onChange={(e) =>
                handleStatusChange(e.target.value)
              }
              className="rounded-md border border-border bg-background px-4 py-2 text-sm font-medium disabled:opacity-50"
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          {error && (
            <p
              className="mt-4 text-sm text-red-500"
              role="alert"
            >
              {error}
            </p>
          )}

          {/* TICKET INFORMATION */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-text-muted">
                Category
              </p>

              <p className="mt-1 font-medium text-text-main">
                {ticket.category}
              </p>
            </div>

            <div>
              <p className="text-sm text-text-muted">
                Priority
              </p>

              <p className="mt-1 font-medium text-text-main">
                {ticket.priority}
              </p>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="mt-8 border-t border-border pt-6">
            <h2 className="text-lg font-semibold text-primary">
              Description
            </h2>

            <p className="mt-3 whitespace-pre-wrap text-text-main">
              {ticket.description}
            </p>
          </div>

          {/* ACTIVITY HISTORY */}
          <div className="mt-8 border-t border-border pt-6">
            <h2 className="text-lg font-semibold text-primary">
              Activity History
            </h2>

            <div className="mt-6 flex gap-4">
              <CircleCheck
                className="mt-1 shrink-0 text-green-600"
                size={20}
              />

              <div>
                <p className="font-medium text-text-main">
                  Ticket Created
                </p>

                <p className="mt-1 flex items-center gap-2 text-sm text-text-muted">
                  <Clock size={14} />
                  {formatDate(ticket.createdAt)}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm text-text-muted">
              Additional activity history will be available
              after we implement activity tracking in the backend.
            </p>
          </div>

          {/* TICKET ACTIONS */}
          <div className="mt-8 flex justify-end gap-3 border-t border-border pt-6">

            <Link
              to={`/ticket/${ticket._id}/edit`}
              className="rounded-md bg-primary px-5 py-3 font-medium text-white hover:opacity-90"
            >
              Edit Ticket
            </Link>

            <button
              onClick={handleDelete}
              disabled={saving}
              className="rounded-md bg-red-600 px-5 py-3 font-medium text-white hover:bg-red-700 disabled:opacity-50"
            >
              {saving ? "Please wait..." : "Delete Ticket"}
            </button>

          </div>

        </div>
      </div>
    </main>
  );
};

export default TicketDetails;
