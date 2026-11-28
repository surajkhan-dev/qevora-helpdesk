import { AlertCircle, CheckCircle, Clock, Ticket } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllTickets } from "../services/ticketService";

const Dashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [sortOption, setSortOption] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);

  const ticketsPerPage = 5;

  // FETCH TICKETS FROM BACKEND
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getAllTickets();

        setTickets(Array.isArray(result) ? result : result.data || [],);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load tickets. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  // GET TICKET ID
  const getTicketId = (ticket) => ticket._id || ticket.id;

  // SEARCH AND FILTER
  const filteredTickets = tickets.filter((ticket) => {
    const subject = ticket.subject || "";
    const id = String(getTicketId(ticket) || "");

    const matchesSearch =
      subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || ticket.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" ||
      ticket.priority?.toLowerCase() === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // SORT TICKETS
  const priorityOrder = {
    high: 3,
    medium: 2,
    low: 1,
  };

  const sortedTickets = [...filteredTickets].sort((a, b) => {
    if (sortOption === "newest") {
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    }

    if (sortOption === "oldest") {
      return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
    }

    if (sortOption === "priority-high") {
      return (
        (priorityOrder[b.priority?.toLowerCase()] || 0) -
        (priorityOrder[a.priority?.toLowerCase()] || 0)
      );
    }

    if (sortOption === "priority-low") {
      return (
        (priorityOrder[a.priority?.toLowerCase()] || 0) -
        (priorityOrder[b.priority?.toLowerCase()] || 0)
      );
    }

    return 0;
  });

  // PAGINATION
  const totalPages = Math.ceil(sortedTickets.length / ticketsPerPage);

  const safeCurrentPage = Math.min(currentPage, Math.max(totalPages, 1));

  const startIndex = (safeCurrentPage - 1) * ticketsPerPage;

  const paginatedTickets = sortedTickets.slice(
    startIndex,
    startIndex + ticketsPerPage,
  );

  // RESET PAGE WHEN FILTERS CHANGE
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, priorityFilter, sortOption]);

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-6xl">
        {/* PAGE HEADING */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-primary">Dashboard</h1>

            <p className="mt-2 text-text-muted">
              Overview of your support tickets.
            </p>
          </div>

          <Link
            to="/create-ticket"
            className="rounded-md bg-primary px-5 py-3 text-center font-medium text-white hover:bg-primary/90"
          >
            + Create Ticket
          </Link>
        </div>

        {/* LOADING AND ERROR */}
        {loading && (
          <p className="mt-8 text-center text-text-muted">Loading tickets...</p>
        )}

        {!loading && error && (
          <p className="mt-8 rounded-md bg-red-50 p-4 text-center text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            {/* STATISTICS */}
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border border-border bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-text-muted">Total Tickets</p>
                  <Ticket size={20} className="text-primary" />
                </div>
                <h2 className="mt-3 text-2xl font-bold text-primary">
                  {tickets.length}
                </h2>
              </div>

              <div className="rounded-lg border border-border bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-text-muted">Open Tickets</p>
                  <AlertCircle size={20} className="text-red-500" />
                </div>
                <h2 className="mt-3 text-2xl font-bold text-primary">
                  {tickets.filter((ticket) => ticket.status === "Open").length}
                </h2>
              </div>

              <div className="rounded-lg border border-border bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-text-muted">In Progress</p>
                  <Clock size={20} className="text-yellow-600" />
                </div>
                <h2 className="mt-3 text-2xl font-bold text-primary">
                  {
                    tickets.filter((ticket) => ticket.status === "In Progress")
                      .length
                  }
                </h2>
              </div>

              <div className="rounded-lg border border-border bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-text-muted">Resolved</p>
                  <CheckCircle size={20} className="text-green-600" />
                </div>
                <h2 className="mt-3 text-2xl font-bold text-primary">
                  {
                    tickets.filter((ticket) => ticket.status === "Resolved")
                      .length
                  }
                </h2>
              </div>
            </div>

            {/* SEARCH, FILTERS AND SORTING */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <input
                type="text"
                placeholder="Search tickets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="rounded-md border border-border bg-white px-4 py-3 outline-none focus:border-primary"
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-md border border-border bg-white px-4 py-3"
              >
                <option value="All">All Status</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>

              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="rounded-md border border-border bg-white px-4 py-3"
              >
                <option value="All">All Priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>

              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="rounded-md border border-border bg-white px-4 py-3"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="priority-high">High Priority First</option>
                <option value="priority-low">Low Priority First</option>
              </select>
            </div>

            {/* FILTER RESULT COUNT */}
            <p className="mt-4 text-sm text-text-muted">
              Showing {filteredTickets.length} of {tickets.length} tickets
            </p>

            {/* RECENT TICKETS */}
            <section className="mt-6 rounded-lg border border-border bg-white">
              <div className="border-b border-border px-6 py-5">
                <h2 className="text-xl font-semibold text-primary">
                  Recent Tickets
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-background text-text-muted">
                    <tr>
                      <th className="px-6 py-4 font-medium">Ticket</th>
                      <th className="px-6 py-4 font-medium">Subject</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium">Priority</th>
                    </tr>
                  </thead>

                  <tbody>
                    {paginatedTickets.length > 0 ? (
                      paginatedTickets.map((ticket) => {
                        const id = getTicketId(ticket);
                        const priority = ticket.priority?.toLowerCase();

                        return (
                          <tr key={id} className="border-t border-border">
                            <td className="px-6 py-4 font-medium text-primary">
                              {String(id).slice(-6)}
                            </td>

                            <td className="px-6 py-4 text-text-main">
                              <Link
                                to={`/ticket/${id}`}
                                className="font-medium hover:text-primary hover:underline"
                              >
                                {ticket.subject}
                              </Link>
                            </td>

                            <td className="px-6 py-4">
                              <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                  ticket.status === "Open"
                                    ? "bg-blue-100 text-blue-700"
                                    : ticket.status === "In Progress"
                                      ? "bg-amber-100 text-amber-700"
                                      : "bg-green-100 text-green-700"
                                }`}
                              >
                                {ticket.status}
                              </span>
                            </td>

                            <td className="px-6 py-4 capitalize">
                              <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                  priority === "high"
                                    ? "bg-red-100 text-red-700"
                                    : priority === "medium"
                                      ? "bg-orange-100 text-orange-700"
                                      : "bg-gray-100 text-gray-700"
                                }`}
                              >
                                {ticket.priority}
                              </span>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td
                          colSpan="4"
                          className="px-6 py-10 text-center text-text-muted"
                        >
                          No matching tickets found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-between">
                <button
                  onClick={() => setCurrentPage(safeCurrentPage - 1)}
                  disabled={safeCurrentPage === 1}
                  className="rounded-md border border-border px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-sm text-text-muted">
                  Page {safeCurrentPage} of {totalPages}
                </span>

                <button
                  onClick={() => setCurrentPage(safeCurrentPage + 1)}
                  disabled={safeCurrentPage === totalPages}
                  className="rounded-md border border-border px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
};

export default Dashboard;
