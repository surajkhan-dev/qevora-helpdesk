
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Clock, CircleCheck, CircleDot, Pencil } from "lucide-react";
import { getTickets, saveTickets } from "../services/ticketStorage";

const TicketDetails = () => {
  // ==========================================
  // 1. TICKET DATA & STATE
  // ==========================================

  const { id } = useParams();
  const navigate = useNavigate();

  const [tickets, setTickets] = useState(() => getTickets());

  const [ticket, setTicket] = useState(() =>
    tickets.find((item) => item.id === id),
  );

  const [saveError, setSaveError] = useState("");

  // ==========================================
  // 2. DATE & TIME FORMATTER
  // ==========================================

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

  // ==========================================
  // 3. UPDATE TICKET STATUS
  // ==========================================

  const handleStatusChange = (newStatus) => {
    if (!ticket || newStatus === ticket.status) return;

    const now = new Date().toISOString();

    const activity = {
      id: Date.now(),
      type: "status",
      message: `Status changed from ${ticket.status} to ${newStatus}`,
      date: now,
    };

    const updatedTicket = {
      ...ticket,
      status: newStatus,
      activity: [...(ticket.activity || []), activity],
    };

    const updatedTickets = tickets.map((item) =>
      item.id === id ? updatedTicket : item,
    );

    const isSaved = saveTickets(updatedTickets);

    if (!isSaved) {
      setSaveError("Unable to update ticket status. Please try again.");
      return;
    }

    setTickets(updatedTickets);
    setTicket(updatedTicket);
    setSaveError("");
  };

  // ==========================================
  // 4. DELETE TICKET
  // ==========================================

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this ticket?",
    );

    if (!confirmDelete) return;

    const updatedTickets = tickets.filter((item) => item.id !== id);

    const isSaved = saveTickets(updatedTickets);

    if (!isSaved) {
      setSaveError("Unable to delete ticket. Please try again.");
      return;
    }

    setTickets(updatedTickets);
    navigate("/dashboard");
  };

  // ==========================================
  // 5. HANDLE TICKET NOT FOUND
  // ==========================================

  if (!ticket) {
    return (
      <main className="min-h-screen bg-white px-6 py-10">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-2xl font-bold text-primary">
            Ticket Not Found
          </h1>

          <Link
            to="/dashboard"
            className="mt-4 inline-block text-primary hover:underline"
          >
            Back to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  // ==========================================
  // 6. PREPARE ACTIVITY HISTORY
  // ==========================================

  const activities = [...(ticket.activity || [])]
    .filter((activity) => activity.type !== "created")
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  // ==========================================
  // 7. RENDER TICKET DETAILS
  // ==========================================

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-4xl">

        {/* BACK TO DASHBOARD */}
        <Link
          to="/dashboard"
          className="text-sm font-medium text-primary hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-6 rounded-lg border border-border bg-white p-6">

          {/* TICKET HEADER & STATUS */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-text-muted">{ticket.id}</p>

              <h1 className="mt-2 text-2xl font-bold text-primary">
                {ticket.subject}
              </h1>
            </div>

            <select
              value={ticket.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="rounded-md border border-border bg-background px-4 py-2 text-sm font-medium"
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          {/* SAVE ERROR */}
          {saveError && (
            <p className="mt-4 text-sm text-red-500" role="alert">
              {saveError}
            </p>
          )}

          {/* TICKET INFORMATION */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-text-muted">Category</p>
              <p className="mt-1 font-medium capitalize text-text-main">
                {ticket.category}
              </p>
            </div>

            <div>
              <p className="text-sm text-text-muted">Priority</p>
              <p className="mt-1 font-medium capitalize text-text-main">
                {ticket.priority}
              </p>
            </div>
          </div>

          {/* TICKET DESCRIPTION */}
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

            <div className="mt-6 space-y-6">

              {/* TICKET CREATED EVENT */}
              <div className="flex gap-4">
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

              {/* OTHER ACTIVITY EVENTS */}
              {activities.length === 0 && (
                <p className="text-sm text-text-muted">
                  No additional activity yet.
                </p>
              )}

              {activities.map((activity) => (
                <div key={activity.id} className="flex gap-4">

                  {/* ACTIVITY ICON */}
                  {activity.type === "updated" ? (
                    <Pencil
                      className="mt-1 shrink-0 text-teal-600"
                      size={20}
                    />
                  ) : (
                    <CircleDot
                      className="mt-1 shrink-0 text-amber-600"
                      size={20}
                    />
                  )}

                  <div>
                    {/* ACTIVITY TYPE LABEL */}
                    <span
                      className={`text-xs font-semibold ${
                        activity.type === "updated"
                          ? "text-teal-600"
                          : "text-amber-600"
                      }`}
                    >
                      {activity.type === "updated"
                        ? "TICKET UPDATED"
                        : "STATUS CHANGED"}
                    </span>

                    {/* ACTIVITY MESSAGE */}
                    <p className="mt-1 font-medium text-text-main">
                      {activity.message}
                    </p>

                    {/* ACTIVITY DATE & TIME */}
                    <p className="mt-1 flex items-center gap-2 text-sm text-text-muted">
                      <Clock size={14} />
                      {formatDate(activity.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* EDIT & DELETE ACTIONS */}
          <div className="mt-8 flex justify-end gap-4 border-t border-border pt-6">
            <Link
              to={`/ticket/${ticket.id}/edit`}
              className="rounded-md bg-primary px-5 py-3 font-medium text-white hover:bg-primary/90"
            >
              Edit Ticket
            </Link>

            <button
              onClick={handleDelete}
              className="rounded-md bg-red-600 px-5 py-3 font-medium text-white hover:bg-red-700"
            >
              Delete Ticket
            </button>
          </div>

        </div>
      </div>
    </main>
  );
};

export default TicketDetails;
