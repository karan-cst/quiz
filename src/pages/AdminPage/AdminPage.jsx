import { useEffect, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Clock,
  BookOpen,
  CheckCircle2,
  Search,
  RefreshCw,
  LogOut,
  ShieldCheck,
  Mail,
  Phone,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
} from "lucide-react";

import {
  fetchAdminUsers,
  setFilter,
  setSearch,
  setSort,
  setPage,
  setLimit,
  selectAdminUsers,
  selectAdminStats,
  selectAdminPagination,
  selectAdminLoading,
  selectAdminError,
  selectAdminFilter,
  selectAdminSearch,
  selectAdminSort,
  selectAdminOrder,
  selectAdminPage,
  selectAdminLimit,
} from "../../store/slices/adminSlice.js";
import { logoutUser, selectUser } from "../../store/slices/authSlice.js";

// ─────────────────────────────────────────────────────────────────────────────
// STAT CARD
// ─────────────────────────────────────────────────────────────────────────────
function StatCard({ label, value, icon: Icon, color, isActive, onClick }) {
  const colors = {
    default: {
      ring: "ring-surface-muted",
      bg: "bg-surface-hover",
      icon: "text-ink-muted",
      val: "text-ink-primary",
    },
    pending: {
      ring: "ring-brand/40",
      bg: "bg-brand/10",
      icon: "text-brand",
      val: "text-brand",
    },
    ongoing: {
      ring: "ring-blue-500/40",
      bg: "bg-blue-500/10",
      icon: "text-blue-400",
      val: "text-blue-400",
    },
    completed: {
      ring: "ring-success/40",
      bg: "bg-success-light",
      icon: "text-success-text",
      val: "text-success-text",
    },
  };
  const c = colors[color] || colors.default;

  return (
    <button
      onClick={onClick}
      className={`card p-4 sm:p-5 text-left w-full transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]
        ${isActive ? `${c.bg} ring-1 ring-inset ${c.ring}` : "hover:border-surface-muted"}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[10px] font-semibold text-ink-muted uppercase tracking-widest mb-1.5">
            {label}
          </p>
          <p
            className={` font-extrabold text-2xl sm:text-3xl ${isActive ? c.val : "text-ink-primary"}`}
          >
            {value ?? "—"}
          </p>
        </div>
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border ${c.bg} ${c.ring.replace("ring-", "border-").replace("/40", "/30")}`}
        >
          <Icon size={16} className={isActive ? c.icon : "text-ink-muted"} />
        </div>
      </div>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STATUS BADGE
// ─────────────────────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const map = {
    pending: "bg-brand/10 text-brand border-brand/20",
    ongoing: "bg-blue-500/10 text-blue-400 border-blue-400/20",
    completed: "bg-success-light text-success-text border-success/20",
  };
  const labels = {
    pending: "Pending",
    ongoing: "Ongoing",
    completed: "Completed",
  };
  return (
    <span
      className={`inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-full border ${map[status] || map.pending}`}
    >
      {labels[status] || "Pending"}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PROGRESS BAR
// ─────────────────────────────────────────────────────────────────────────────
function ProgressBar({ percent }) {
  const pct = percent ?? 0;
  const color =
    pct === 100
      ? "bg-success"
      : pct >= 50
        ? "bg-blue-500"
        : pct > 0
          ? "bg-brand"
          : "bg-surface-muted";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-surface-border rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs text-ink-muted font-medium tabular-nums w-8 text-right">
        {pct}%
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SORT HEADER BUTTON
// ─────────────────────────────────────────────────────────────────────────────
function SortHeader({ label, field, currentSort, currentOrder, onSort }) {
  const isActive = currentSort === field;
  return (
    <button
      onClick={() => onSort(field)}
      className="flex items-center gap-1 text-[10px] font-semibold text-ink-muted uppercase tracking-widest hover:text-ink-primary transition-colors group"
    >
      {label}
      <span
        className={
          isActive
            ? "text-brand"
            : "text-ink-muted/40 group-hover:text-ink-muted"
        }
      >
        {isActive ? (
          currentOrder === "asc" ? (
            <ArrowUp size={11} />
          ) : (
            <ArrowDown size={11} />
          )
        ) : (
          <ArrowUpDown size={11} />
        )}
      </span>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGINATION CONTROLS
// ─────────────────────────────────────────────────────────────────────────────
function Pagination({ pagination, onPageChange }) {
  const { page, totalPages, total, limit, hasNext, hasPrev } = pagination;

  if (totalPages <= 1) return null;

  // Show at most 5 page buttons centred around the current page
  const getPageNumbers = () => {
    const delta = 2;
    const range = [];
    const left = Math.max(1, page - delta);
    const right = Math.min(totalPages, page + delta);

    for (let i = left; i <= right; i++) range.push(i);
    if (left > 1) range.unshift("...", 1);
    if (right < totalPages) range.push("...", totalPages);

    // Remove duplicate ellipsis
    return range.filter((v, i, a) => !(v === "..." && a[i - 1] === "..."));
  };

  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3 border-t border-surface-border">
      <p className="text-xs text-ink-muted">
        Showing{" "}
        <span className="font-semibold text-ink-secondary">
          {from}–{to}
        </span>{" "}
        of <span className="font-semibold text-ink-secondary">{total}</span>{" "}
        users
      </p>

      <div className="flex items-center gap-1">
        {/* First */}
        <button
          onClick={() => onPageChange(1)}
          disabled={!hasPrev}
          className="p-1.5 rounded-lg text-ink-muted hover:text-ink-primary hover:bg-surface-hover disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronsLeft size={14} />
        </button>

        {/* Prev */}
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={!hasPrev}
          className="p-1.5 rounded-lg text-ink-muted hover:text-ink-primary hover:bg-surface-hover disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft size={14} />
        </button>

        {/* Page numbers */}
        {getPageNumbers().map((p, i) =>
          p === "..." ? (
            <span key={`ellipsis-${i}`} className="px-1 text-xs text-ink-muted">
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all
                ${
                  p === page
                    ? "bg-brand text-surface"
                    : "text-ink-muted hover:text-ink-primary hover:bg-surface-hover"
                }`}
            >
              {p}
            </button>
          ),
        )}

        {/* Next */}
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={!hasNext}
          className="p-1.5 rounded-lg text-ink-muted hover:text-ink-primary hover:bg-surface-hover disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronRight size={14} />
        </button>

        {/* Last */}
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={!hasNext}
          className="p-1.5 rounded-lg text-ink-muted hover:text-ink-primary hover:bg-surface-hover disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronsRight size={14} />
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// USER ROW
// ─────────────────────────────────────────────────────────────────────────────
function UserRow({ user, index, globalIndex }) {
  const prog = user.progress;
  const status = prog?.quiz_status ?? "pending";
  const pct = prog?.course_progress_percent ?? 0;

  return (
    <tr className="border-b border-surface-border hover:bg-surface-hover/50 transition-colors duration-100">
      <td className="pl-5 pr-3 py-4 text-xs text-ink-muted tabular-nums w-10">
        {globalIndex}
      </td>

      <td className="px-3 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-brand/15 border border-brand/20 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-brand">
              {user.full_name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-ink-primary truncate max-w-[160px]">
              {user.full_name}
            </p>
            <p className="text-[11px] text-ink-muted mt-0.5">
              {new Date(user.created_at).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
      </td>

      <td className="px-3 py-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <Mail size={11} className="text-ink-muted flex-shrink-0" />
            <span className="text-xs text-ink-secondary truncate max-w-[180px]">
              {user.email}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Phone size={11} className="text-ink-muted flex-shrink-0" />
            <span className="text-xs text-ink-muted">{user.mobile}</span>
          </div>
        </div>
      </td>

      <td className="px-3 py-4">
        <StatusBadge status={status} />
      </td>

      <td className="px-3 pr-5 py-4 min-w-[160px]">
        <ProgressBar percent={pct} />
        <p className="text-[11px] text-ink-muted mt-1">
          {prog?.completed_modules ?? 0} / {prog?.total_modules ?? 0} modules
        </p>
      </td>
    </tr>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ADMIN PAGE
// ─────────────────────────────────────────────────────────────────────────────
export default function AdminPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const adminUser = useSelector(selectUser);

  const users = useSelector(selectAdminUsers);
  const stats = useSelector(selectAdminStats);
  const pagination = useSelector(selectAdminPagination);
  const isLoading = useSelector(selectAdminLoading);
  const error = useSelector(selectAdminError);
  const filter = useSelector(selectAdminFilter);
  const search = useSelector(selectAdminSearch);
  const sort = useSelector(selectAdminSort);
  const order = useSelector(selectAdminOrder);
  const page = useSelector(selectAdminPage);
  const limit = useSelector(selectAdminLimit);

  // Debounce timer ref for search
  const debounceRef = useRef(null);

  // Fetch whenever any param changes
  useEffect(() => {
    dispatch(fetchAdminUsers());
  }, [dispatch, page, limit, filter, sort, order]);
  // Note: search has its own debounced handler below

  // ── Handlers ─────────────────────────────────────────────────────────
  const handleFilterClick = useCallback(
    (key) => {
      dispatch(setFilter(key === filter ? "all" : key));
      // setFilter resets page to 1, then useEffect fires
    },
    [dispatch, filter],
  );

  const handleSearch = useCallback(
    (e) => {
      const val = e.target.value;
      dispatch(setSearch(val)); // update Redux immediately (for input display)
      clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        dispatch(fetchAdminUsers()); // API call after 400ms pause
      }, 400);
    },
    [dispatch],
  );

  const handleClearSearch = useCallback(() => {
    dispatch(setSearch(""));
    clearTimeout(debounceRef.current);
    dispatch(fetchAdminUsers());
  }, [dispatch]);

  const handleSort = useCallback(
    (field) => {
      const newOrder = sort === field && order === "desc" ? "asc" : "desc";
      dispatch(setSort({ sort: field, order: newOrder }));
      // useEffect fires on sort/order change
    },
    [dispatch, sort, order],
  );

  const handlePageChange = useCallback(
    (newPage) => {
      dispatch(setPage(newPage));
      // useEffect fires on page change
    },
    [dispatch],
  );

  const handleLimitChange = useCallback(
    (e) => {
      dispatch(setLimit(Number(e.target.value)));
    },
    [dispatch],
  );

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login", { replace: true });
  };

  const FILTERS = [
    { key: "all", label: "All", count: stats.total },
    { key: "pending", label: "Pending", count: stats.pending },
    { key: "ongoing", label: "Ongoing", count: stats.ongoing },
    { key: "completed", label: "Completed", count: stats.completed },
  ];

  const STAT_CARDS = [
    {
      key: "all",
      label: "Total Users",
      value: stats.total,
      icon: Users,
      color: "default",
    },
    {
      key: "pending",
      label: "Pending",
      value: stats.pending,
      icon: Clock,
      color: "pending",
    },
    {
      key: "ongoing",
      label: "Ongoing",
      value: stats.ongoing,
      icon: BookOpen,
      color: "ongoing",
    },
    {
      key: "completed",
      label: "Completed",
      value: stats.completed,
      icon: CheckCircle2,
      color: "completed",
    },
  ];

  // Global index (accounting for current page offset)
  const globalOffset = (page - 1) * limit;

  return (
    <div className="min-h-dvh bg-surface flex flex-col">
      {/* ── Header ──────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-surface-border h-16 flex items-center px-4 lg:px-6 gap-4">
        <div className="flex items-center gap-2 flex-1">
          4
          <img src="../../public/logo.png" width={140} alt="Logo" />
          {/* <div className="w-7 h-7 rounded-lg bg-brand flex items-center justify-center">
            <ShieldCheck size={14} className="text-surface" />
          </div>
          <span className="font-syne font-extrabold text-base tracking-tight">
            <span className="text-brand">SAFE</span>
            <span className="text-ink-primary">LEARN</span>
          </span>
          <span className="hidden sm:inline ml-2 text-[10px] font-semibold text-brand bg-brand/10 border border-brand/20 rounded-full px-2 py-0.5 uppercase tracking-widest">
            Admin
          </span> */}
        </div>

        <div className="hidden md:flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-surface-hover border border-surface-muted flex items-center justify-center">
            <span className="text-xs font-bold text-ink-muted">
              {adminUser?.full_name?.charAt(0) ?? "A"}
            </span>
          </div>
          <span className="text-xs text-ink-secondary font-medium">
            {adminUser?.full_name}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(fetchAdminUsers())}
            disabled={isLoading}
            className="btn-icon"
            title="Refresh"
          >
            <RefreshCw size={15} className={isLoading ? "animate-spin" : ""} />
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 py-1.5 px-3 text-xs font-semibold text-ink-muted hover:text-danger-text border border-surface-muted hover:border-danger/30 rounded-lg transition-all"
          >
            <LogOut size={13} /> Logout
          </button>
        </div>
      </header>

      {/* ── Main ────────────────────────────────────────────────────── */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
        <div className="mb-6">
          <h1 className="font-syne font-bold text-xl sm:text-2xl text-ink-primary">
            User Dashboard
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            Monitor learner progress across all 7 safety modules.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 p-4 bg-danger-light border border-danger/30 rounded-xl flex items-center justify-between gap-4 animate-fade-in">
            <p className="text-sm text-danger-text">{error}</p>
            <button
              onClick={() => dispatch(fetchAdminUsers())}
              className="text-xs font-semibold text-danger-text border border-danger/30 rounded-lg px-3 py-1.5 hover:bg-danger/10 transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Stat cards — clicking filters the table */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
          {STAT_CARDS.map((c) => (
            <StatCard
              key={c.key}
              {...c}
              isActive={filter === c.key}
              onClick={() => handleFilterClick(c.key)}
            />
          ))}
        </div>

        {/* Search + filter + rows-per-page */}
        <div className="flex flex-col sm:flex-row gap-3 mb-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search name, email or mobile…"
              value={search}
              onChange={handleSearch}
              className="w-full bg-surface-card border border-surface-border rounded-xl pl-9 pr-8 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted/50 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all"
            />
            {search && (
              <button
                onClick={handleClearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink-primary text-xs transition-colors"
              >
                ✕
              </button>
            )}
          </div>

          {/* Filter pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {FILTERS.map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => handleFilterClick(key)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-all whitespace-nowrap
                  ${
                    filter === key
                      ? "bg-brand text-surface border-brand"
                      : "bg-surface-card border-surface-border text-ink-muted hover:border-ink-muted hover:text-ink-secondary"
                  }`}
              >
                {label}
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full
                  ${filter === key ? "bg-surface/20 text-surface" : "bg-surface-border text-ink-muted"}`}
                >
                  {count}
                </span>
              </button>
            ))}
          </div>

          {/* Rows per page */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-xs text-ink-muted whitespace-nowrap">
              Rows:
            </span>
            <select
              value={limit}
              onChange={handleLimitChange}
              className="bg-surface-card border border-surface-border text-ink-secondary text-xs rounded-lg px-2 py-2 focus:outline-none focus:border-brand cursor-pointer"
            >
              {[10, 20, 50, 100].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Result count */}
        <p className="text-xs text-ink-muted mb-3">
          {isLoading ? (
            "Loading…"
          ) : (
            <>
              <span className="font-semibold text-ink-secondary">
                {pagination.total}
              </span>{" "}
              results
              {filter !== "all" && (
                <>
                  {" "}
                  ·{" "}
                  <span className="capitalize font-medium text-ink-secondary">
                    {filter}
                  </span>
                </>
              )}
              {search && (
                <>
                  {" "}
                  · matching "
                  <span className="font-medium text-ink-secondary">
                    {search}
                  </span>
                  "
                </>
              )}
              {pagination.totalPages > 1 && (
                <>
                  {" "}
                  · Page{" "}
                  <span className="font-medium text-ink-secondary">
                    {page}
                  </span>{" "}
                  of{" "}
                  <span className="font-medium text-ink-secondary">
                    {pagination.totalPages}
                  </span>
                </>
              )}
            </>
          )}
        </p>

        {/* Table */}
        <div className="card overflow-hidden relative">
          {/* Loading overlay — only on subsequent fetches, not initial */}
          {isLoading && users.length > 0 && (
            <div className="absolute inset-0 bg-surface-card/70 backdrop-blur-[1px] z-10 flex items-center justify-center rounded-xl">
              <div className="flex items-center gap-2 bg-surface-card border border-surface-border rounded-xl px-4 py-2.5 shadow-lg">
                <div className="w-4 h-4 border-2 border-brand border-t-transparent rounded-full animate-spin" />
                <span className="text-xs text-ink-muted">Updating…</span>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-surface-border bg-surface-hover/30">
                  <th className="pl-5 pr-3 py-3 text-left w-10">
                    <span className="text-[10px] font-semibold text-ink-muted uppercase tracking-widest">
                      #
                    </span>
                  </th>
                  <th className="px-3 py-3 text-left">
                    <SortHeader
                      label="User"
                      field="full_name"
                      currentSort={sort}
                      currentOrder={order}
                      onSort={handleSort}
                    />
                  </th>
                  <th className="px-3 py-3 text-left">
                    <span className="text-[10px] font-semibold text-ink-muted uppercase tracking-widest">
                      Contact
                    </span>
                  </th>
                  <th className="px-3 py-3 text-left">
                    <span className="text-[10px] font-semibold text-ink-muted uppercase tracking-widest">
                      Status
                    </span>
                  </th>
                  <th className="px-3 pr-5 py-3 text-left">
                    <SortHeader
                      label="Progress"
                      field="course_progress_percent"
                      currentSort={sort}
                      currentOrder={order}
                      onSort={handleSort}
                    />
                  </th>
                </tr>
              </thead>

              <tbody>
                {isLoading && users.length === 0 ? (
                  // Initial skeleton
                  [...Array(5)].map((_, i) => (
                    <tr key={i} className="border-b border-surface-border">
                      {[...Array(5)].map((_, j) => (
                        <td key={j} className="px-3 py-4">
                          <div
                            className="h-4 bg-surface-hover rounded animate-pulse"
                            style={{ width: `${60 + Math.random() * 30}%` }}
                          />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : users.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-16">
                      <div className="flex flex-col items-center gap-3 text-ink-muted">
                        <Users size={32} className="opacity-30" />
                        <p className="text-sm font-medium">
                          {search
                            ? `No users match "${search}"`
                            : `No ${filter !== "all" ? filter : ""} users found`}
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  users.map((user, i) => (
                    <UserRow
                      key={user.id}
                      user={user}
                      index={i}
                      globalIndex={globalOffset + i + 1}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <Pagination pagination={pagination} onPageChange={handlePageChange} />
        </div>
      </main>
    </div>
  );
}
