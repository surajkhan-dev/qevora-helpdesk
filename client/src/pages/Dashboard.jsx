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
  SlidersHorizontal,
} from "lucide-react";

import { getAllTickets } from "../services/ticketService";

const PAGE_LIMIT = 5;

const statusStyles = {
  Open: "bg-blue-500/10 text-blue-600 ring-blue-500/20",
  "In Progress": "bg-amber-500/10 text-amber-600 ring-amber-500/20",
  Resolved: "bg-teal-500/10 text-teal-700 ring-teal-500/20",
};

const priorityStyles = {
  Low: "bg-slate-100 text-slate-600",
  Medium: "bg-orange-500/10 text-orange-600",
  High: "bg-red-500/10 text-red-600",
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

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
      setCurrentPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [searchTerm]);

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
        },
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load tickets. Please try again.",
      );
      setTickets([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, debouncedSearch, statusFilter, priorityFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTickets();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchTickets, refreshKey]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchStats().catch(() => {});
    }, 0);

    return () => clearTimeout(timer);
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

      const priorityOrder = { High: 3, Medium: 2, Low: 1 };

      if (sortOption === "priority-high") {
        return (
          (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0)
        );
      }

      if (sortOption === "priority-low") {
        return (
          (priorityOrder[a.priority] || 0) - (priorityOrder[b.priority] || 0)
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
      description: "All support requests",
      icon: Ticket,
      iconStyle: "bg-primary/10 text-primary",
    },
    {
      title: "Open Tickets",
      value: stats.open,
      description: "Waiting for attention",
      icon: AlertCircle,
      iconStyle: "bg-blue-500/10 text-blue-600",
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      description: "Currently being handled",
      icon: Clock,
      iconStyle: "bg-amber-500/10 text-amber-600",
    },
    {
      title: "Resolved",
      value: stats.resolved,
      description: "Successfully completed",
      icon: CheckCircle2,
      iconStyle: "bg-teal-500/10 text-teal-700",
    },
  ];

  const hasActiveFilters = Boolean(
    searchTerm || statusFilter || priorityFilter,
  );

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Dashboard Header */}
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-teal-600">
              Workspace Overview
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Manage and track all your support tickets in one place.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-primary shadow-sm transition hover:bg-muted disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              to="/create-ticket"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90 hover:shadow-md"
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
                className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {card.title}
                    </p>

                    <p className="mt-3 text-3xl font-bold tracking-tight text-primary">
                      {card.value}
                    </p>
                  </div>

                  <div
                    className={`rounded-xl p-3 transition-transform duration-200 group-hover:scale-105 ${card.iconStyle}`}
                  >
                    <Icon size={22} />
                  </div>
                </div>

                <div className="mt-5 border-t border-border pt-4">
                  <p className="text-xs text-muted-foreground">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* Ticket Management */}
        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {/* Section Heading */}
          <div className="flex flex-col justify-between gap-3 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="text-lg font-bold text-primary">
                Support Tickets
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                View, search and manage your support requests.
              </p>
            </div>

            <span className="w-fit rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground">
              {pagination.totalTickets} Tickets Found
            </span>
          </div>

          {/* Search and Filters */}
          <div className="space-y-4 border-b border-border p-5 sm:p-6">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search tickets by subject, description or category..."
                className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <SlidersHorizontal size={15} />
                Filters
              </div>

              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="min-w-36 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10"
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
                className="min-w-36 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10"
              >
                <option value="">All Priorities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="min-w-40 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10"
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
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-500/10"
                >
                  <FilterX size={16} />
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="space-y-4 p-6">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-16 animate-pulse rounded-xl bg-muted"
                />
              ))}
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="flex flex-col items-center px-5 py-16 text-center">
              <div className="rounded-2xl bg-red-500/10 p-4 text-red-600">
                <AlertCircle size={32} />
              </div>

              <h3 className="mt-4 font-bold text-primary">
                Something went wrong
              </h3>

              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                {error}
              </p>

              <button
                type="button"
                onClick={handleRefresh}
                className="mt-5 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && sortedTickets.length === 0 && (
            <div className="flex flex-col items-center px-5 py-16 text-center">
              <div className="rounded-2xl bg-muted p-5 text-muted-foreground">
                <Ticket size={34} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-primary">
                No tickets found
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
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
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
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
                  <thead className="border-b border-border bg-muted/50">
                    <tr>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Ticket
                      </th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Category
                      </th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Priority
                      </th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Status
                      </th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Created
                      </th>
                      <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-border">
                    {sortedTickets.map((ticket) => (
                      <tr
                        key={ticket._id}
                        className="transition-colors hover:bg-muted/40"
                      >
                        <td className="px-6 py-5">
                          <p className="max-w-xs truncate text-sm font-semibold text-primary">
                            {ticket.subject}
                          </p>

                          <p className="mt-1 text-xs text-muted-foreground">
                            ID: {ticket._id?.slice(-8).toUpperCase()}
                          </p>
                        </td>

                        <td className="px-6 py-5 text-sm text-muted-foreground">
                          {ticket.category || "—"}
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                              priorityStyles[ticket.priority] ||
                              "bg-muted text-muted-foreground"
                            }`}
                          >
                            {ticket.priority || "Medium"}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${
                              statusStyles[ticket.status] ||
                              "bg-muted text-muted-foreground ring-border"
                            }`}
                          >
                            {ticket.status || "Open"}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-6 py-5 text-sm text-muted-foreground">
                          {formatDate(ticket.createdAt)}
                        </td>

                        <td className="px-6 py-5 text-right">
                          <Link
                            to={`/ticket/${ticket._id}`}
                            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-teal-700 transition hover:bg-teal-500/10"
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
              <div className="flex flex-col justify-between gap-4 border-t border-border px-5 py-5 sm:flex-row sm:items-center sm:px-6">
                <p className="text-sm text-muted-foreground">
                  Showing page{" "}
                  <span className="font-semibold text-primary">
                    {pagination.currentPage || currentPage}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-primary">
                    {pagination.totalPages || 1}
                  </span>{" "}
                  ({pagination.totalTickets || 0} total tickets)
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={!pagination.hasPrevPage || loading}
                    onClick={() =>
                      setCurrentPage((page) => Math.max(1, page - 1))
                    }
                    className="inline-flex items-center gap-1 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft size={16} />
                    Previous
                  </button>

                  <button
                    type="button"
                    disabled={!pagination.hasNextPage || loading}
                    onClick={() => setCurrentPage((page) => page + 1)}
                    className="inline-flex items-center gap-1 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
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
