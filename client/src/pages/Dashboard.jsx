
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FilterX,
  Plus,
  RefreshCw,
  Search,
  Ticket,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
} from "lucide-react";
import { getAllTickets } from "../services/ticketService";

const PAGE_LIMIT = 5;

const statusStyles = {
  Open: "bg-blue-50 text-blue-700 ring-blue-200",
  "In Progress": "bg-amber-50 text-amber-700 ring-amber-200",
  Resolved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

const priorityStyles = {
  Low: "bg-slate-100 text-slate-700",
  Medium: "bg-orange-50 text-orange-700",
  High: "bg-red-50 text-red-700",
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const Dashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [sortOption, setSortOption] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);

  const [pagination, setPagination] = useState({
    totalTickets: 0,
    totalPages: 1,
    currentPage: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
      setCurrentPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch dashboard statistics
  const fetchStats = useCallback(async () => {
    const [all, open, inProgress, resolved] = await Promise.all([
      getAllTickets({ limit: 1 }),
      getAllTickets({ status: "Open", limit: 1 }),
      getAllTickets({ status: "In Progress", limit: 1 }),
      getAllTickets({ status: "Resolved", limit: 1 }),
    ]);

    setStats({
      total: all?.pagination?.totalTickets ?? 0,
      open: open?.pagination?.totalTickets ?? 0,
      inProgress: inProgress?.pagination?.totalTickets ?? 0,
      resolved: resolved?.pagination?.totalTickets ?? 0,
    });
  }, []);

  // Fetch tickets using backend search, filters and pagination
  const fetchTickets = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = {
        page: currentPage,
        limit: PAGE_LIMIT,
      };

      if (debouncedSearch) params.search = debouncedSearch;
      if (statusFilter) params.status = statusFilter;
      if (priorityFilter) params.priority = priorityFilter;

      const result = await getAllTickets(params);

      setTickets(Array.isArray(result?.data) ? result.data : []);
      setPagination(
        result?.pagination || {
          totalTickets: 0,
          totalPages: 1,
          currentPage: 1,
          hasNextPage: false,
          hasPrevPage: false,
        }
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load tickets. Please try again."
      );
      setTickets([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, debouncedSearch, statusFilter, priorityFilter]);

  // Load dashboard data
  useEffect(() => {
    fetchTickets();
  }, [fetchTickets, refreshKey]);

  useEffect(() => {
    fetchStats().catch(() => {
      // Statistics are supplementary; ticket list remains usable.
    });
  }, [fetchStats, refreshKey]);

  const handleRefresh = () => {
    setRefreshing(true);
    setRefreshKey((previous) => previous + 1);
    setTimeout(() => setRefreshing(false), 500);
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setDebouncedSearch("");
    setStatusFilter("");
    setPriorityFilter("");
    setCurrentPage(1);
    setSortOption("newest");
  };

  const sortedTickets = useMemo(() => {
    const result = [...tickets];

    result.sort((a, b) => {
      if (sortOption === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }

      if (sortOption === "priority-high") {
        const priorityOrder = { High: 3, Medium: 2, Low: 1 };
        return (
          (priorityOrder[b.priority] || 0) -
          (priorityOrder[a.priority] || 0)
        );
      }

      if (sortOption === "priority-low") {
        const priorityOrder = { High: 3, Medium: 2, Low: 1 };
        return (
          (priorityOrder[a.priority] || 0) -
          (priorityOrder[b.priority] || 0)
        );
      }

      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return result;
  }, [tickets, sortOption]);

  const statCards = [
    {
      title: "Total Tickets",
      value: stats.total,
      icon: Ticket,
      iconStyle: "bg-indigo-50 text-indigo-600",
      description: "All your support tickets",
    },
    {
      title: "Open Tickets",
      value: stats.open,
      icon: AlertCircle,
      iconStyle: "bg-blue-50 text-blue-600",
      description: "Waiting for attention",
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      icon: Clock,
      iconStyle: "bg-amber-50 text-amber-600",
      description: "Currently being handled",
    },
    {
      title: "Resolved",
      value: stats.resolved,
      icon: CheckCircle2,
      iconStyle: "bg-emerald-50 text-emerald-600",
      description: "Successfully completed",
    },
  ];

  const hasActiveFilters =
    searchTerm || statusFilter || priorityFilter;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-teal-600">
              Workspace
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage and track all your support tickets in one place.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              to="/create-ticket"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-teal-400"
            >
              <Plus size={17} />
              Create Ticket
            </Link>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {card.title}
                    </p>
                    <p className="mt-3 text-3xl font-bold text-slate-900">
                      {card.value}
                    </p>
                  </div>

                  <div className={`rounded-xl p-3 ${card.iconStyle}`}>
                    <Icon size={22} />
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-400">
                  {card.description}
                </p>
              </div>
            );
          })}
        </section>

        {/* Ticket Section */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Section Header */}
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Support Tickets
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View, search and manage your tickets.
              </p>
            </div>

            <span className="w-fit rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
              {pagination.totalTickets} Tickets Found
            </span>
          </div>

          {/* Search and Filters */}
          <div className="space-y-4 border-b border-slate-100 p-5">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by subject, description, category..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-50"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-teal-400"
              >
                <option value="">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>

              <select
                value={priorityFilter}
                onChange={(e) => {
                  setPriorityFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-teal-400"
              >
                <option value="">All Priorities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-teal-400"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="priority-high">Highest Priority</option>
                <option value="priority-low">Lowest Priority</option>
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <FilterX size={16} />
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="space-y-4 p-6">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-16 animate-pulse rounded-xl bg-slate-100"
                />
              ))}
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="flex flex-col items-center px-5 py-14 text-center">
              <AlertCircle size={40} className="text-red-500" />
              <h3 className="mt-4 font-semibold text-slate-900">
                Something went wrong
              </h3>
              <p className="mt-2 text-sm text-slate-500">{error}</p>

              <button
                type="button"
                onClick={handleRefresh}
                className="mt-5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && sortedTickets.length === 0 && (
            <div className="flex flex-col items-center px-5 py-16 text-center">
              <div className="rounded-2xl bg-slate-100 p-4 text-slate-400">
                <Ticket size={32} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                No tickets found
              </h3>

              <p className="mt-2 max-w-sm text-sm text-slate-500">
                {hasActiveFilters
                  ? "Try changing your search or filters to find tickets."
                  : "You haven't created any support tickets yet."}
              </p>

              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-5 text-sm font-semibold text-teal-600 hover:text-teal-700"
                >
                  Clear all filters
                </button>
              ) : (
                <Link
                  to="/create-ticket"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-400"
                >
                  <Plus size={16} />
                  Create your first ticket
                </Link>
              )}
            </div>
          )}

          {/* Tickets Table */}
          {!loading && !error && sortedTickets.length > 0 && (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Ticket</th>
                      <th className="px-6 py-4 font-semibold">Category</th>
                      <th className="px-6 py-4 font-semibold">Priority</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold">Created</th>
                      <th className="px-6 py-4 text-right font-semibold">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {sortedTickets.map((ticket) => (
                      <tr
                        key={ticket._id}
                        className="transition hover:bg-slate-50"
                      >
                        <td className="px-6 py-5">
                          <p className="max-w-xs truncate text-sm font-semibold text-slate-900">
                            {ticket.subject}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            ID: {ticket._id?.slice(-8).toUpperCase()}
                          </p>
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-600">
                          {ticket.category || "—"}
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                              priorityStyles[ticket.priority] ||
                              "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {ticket.priority || "Medium"}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${
                              statusStyles[ticket.status] ||
                              "bg-slate-100 text-slate-600 ring-slate-200"
                            }`}
                          >
                            {ticket.status || "Open"}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-500">
                          {formatDate(ticket.createdAt)}
                        </td>

                        <td className="px-6 py-5 text-right">
                          <Link
                            to={`/ticket/${ticket._id}`}
                            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-teal-700 transition hover:bg-teal-50"
                          >
                            View
                            <ArrowRight size={15} />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex flex-col justify-between gap-4 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
                <p className="text-sm text-slate-500">
                  Showing page{" "}
                  <span className="font-semibold text-slate-800">
                    {pagination.currentPage || currentPage}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-slate-800">
                    {pagination.totalPages || 1}
                  </span>
                  {" "}({pagination.totalTickets || 0} total tickets)
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={!pagination.hasPrevPage || loading}
                    onClick={() =>
                      setCurrentPage((page) => Math.max(1, page - 1))
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft size={16} />
                    Previous
                  </button>

                  <button
                    type="button"
                    disabled={!pagination.hasNextPage || loading}
                    onClick={() => setCurrentPage((page) => page + 1)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
};

export default Dashboard;
