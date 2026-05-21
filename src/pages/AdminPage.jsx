import { useState, useMemo } from "react";
import {
  Users,
  Clock,
  PlayCircle,
  CheckCircle2,
  Search,
  Download,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
} from "lucide-react";
import Header from "../components/Header/Header";

// ── Mock data – replace with your real data source ──────────────────────────
const MOCK_USERS = [
  {
    id: 1,
    name: "Aarav Shah",
    email: "aarav.shah@gmail.com",
    phone: "+91 9876543210",
    status: "completed",
    progress: 100,
  },
  {
    id: 2,
    name: "Priya Mehta",
    email: "priya.mehta@yahoo.com",
    phone: "+91 9765432109",
    status: "ongoing",
    progress: 68,
  },
  {
    id: 3,
    name: "Rohan Patel",
    email: "rohan.patel@outlook.com",
    phone: "+91 9654321098",
    status: "pending",
    progress: 0,
  },
  {
    id: 4,
    name: "Sneha Desai",
    email: "sneha.desai@gmail.com",
    phone: "+91 9543210987",
    status: "ongoing",
    progress: 42,
  },
  {
    id: 5,
    name: "Kiran Joshi",
    email: "kiran.joshi@gmail.com",
    phone: "+91 9432109876",
    status: "completed",
    progress: 100,
  },
  {
    id: 6,
    name: "Ananya Iyer",
    email: "ananya.iyer@yahoo.com",
    phone: "+91 9321098765",
    status: "pending",
    progress: 0,
  },
  {
    id: 7,
    name: "Vikram Nair",
    email: "vikram.nair@outlook.com",
    phone: "+91 9210987654",
    status: "ongoing",
    progress: 55,
  },
  {
    id: 8,
    name: "Deepika Reddy",
    email: "deepika.reddy@gmail.com",
    phone: "+91 9109876543",
    status: "completed",
    progress: 100,
  },
  {
    id: 9,
    name: "Arjun Gupta",
    email: "arjun.gupta@gmail.com",
    phone: "+91 9098765432",
    status: "pending",
    progress: 0,
  },
  {
    id: 10,
    name: "Meera Singh",
    email: "meera.singh@yahoo.com",
    phone: "+91 8987654321",
    status: "ongoing",
    progress: 81,
  },
  {
    id: 11,
    name: "Siddharth Rao",
    email: "siddharth.rao@gmail.com",
    phone: "+91 8876543210",
    status: "completed",
    progress: 100,
  },
  {
    id: 12,
    name: "Kavya Pillai",
    email: "kavya.pillai@outlook.com",
    phone: "+91 8765432109",
    status: "pending",
    progress: 0,
  },
  {
    id: 13,
    name: "Aditya Kumar",
    email: "aditya.kumar@gmail.com",
    phone: "+91 8654321098",
    status: "ongoing",
    progress: 29,
  },
  {
    id: 14,
    name: "Pooja Sharma",
    email: "pooja.sharma@yahoo.com",
    phone: "+91 8543210987",
    status: "completed",
    progress: 100,
  },
  {
    id: 15,
    name: "Nikhil Verma",
    email: "nikhil.verma@gmail.com",
    phone: "+91 8432109876",
    status: "ongoing",
    progress: 73,
  },
  {
    id: 16,
    name: "Ishaan Malhotra",
    email: "ishaan.m@outlook.com",
    phone: "+91 8321098765",
    status: "pending",
    progress: 0,
  },
  {
    id: 17,
    name: "Riya Bose",
    email: "riya.bose@gmail.com",
    phone: "+91 8210987654",
    status: "completed",
    progress: 100,
  },
  {
    id: 18,
    name: "Tanvi Choudhary",
    email: "tanvi.c@yahoo.com",
    phone: "+91 8109876543",
    status: "ongoing",
    progress: 47,
  },
];

const PER_PAGE = 8;

const AVATAR_COLORS = [
  { bg: "bg-blue-900/80", text: "text-white" },
  { bg: "bg-violet-900/80", text: "text-white" },
  { bg: "bg-emerald-900/80", text: "text-white" },
  { bg: "bg-orange-900/80", text: "text-white" },
  { bg: "bg-cyan-900/80", text: "text-white" },
  { bg: "bg-pink-900/80", text: "text-white" },
  { bg: "bg-amber-900/80", text: "text-white" },
];

function initials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

// ── Stat card ────────────────────────────────────────────────────────────────
function StatCard({ label, value, sub, icon: Icon, accent }) {
  const accents = {
    default: {
      card: "border-surface-border",
      icon: "text-ink-muted",
      value: "text-ink-primary",
    },
    amber: {
      card: "border-amber-800/40",
      icon: "text-amber-500/20",
      value: "text-amber-400",
    },
    blue: {
      card: "border-blue-800/40",
      icon: "text-blue-500/20",
      value: "text-blue-400",
    },
    emerald: {
      card: "border-emerald-800/40",
      icon: "text-emerald-500/20",
      value: "text-emerald-400",
    },
  };
  const a = accents[accent] ?? accents.default;

  return (
    <div className={`card relative overflow-hidden border ${a.card} p-2`}>
      <p className="text-[11px] uppercase tracking-widest text-ink-muted mb-1">
        {label}
      </p>
      <p className={`text-3xl font-semibold leading-none ${a.value}`}>
        {value}
      </p>
      <p className="text-[12px] text-ink-muted mt-1.5">{sub}</p>
      <Icon
        size={52}
        strokeWidth={1.2}
        className={`absolute -right-2 top-1/2 -translate-y-1/2 ${a.icon}`}
      />
    </div>
  );
}

// ── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const map = {
    pending: {
      label: "Pending",
      cls: "bg-amber-900/80 text-white", //text-amber-400
      dot: "bg-amber-400",
    },
    ongoing: {
      label: "Ongoing",
      cls: "bg-blue-900/80 text-white", //text-blue-400
      dot: "bg-blue-400",
    },
    completed: {
      label: "Completed",
      cls: "bg-emerald-900/80 text-white", //text-emerald-400
      dot: "bg-emerald-400",
    },
  };
  const { label, cls, dot } = map[status] ?? map.pending;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${cls}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}

// ── Progress bar ─────────────────────────────────────────────────────────────
function ProgressBar({ value, status }) {
  const colors = {
    pending: "bg-ink-muted/40",
    ongoing: "bg-blue-500",
    completed: "bg-emerald-500",
  };
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex-1 h-1.5 rounded-full bg-surface-border overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colors[status]}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-[12px] text-ink-muted w-8 text-right">
        {value}%
      </span>
    </div>
  );
}

// ── Filter button ─────────────────────────────────────────────────────────────
function FilterBtn({ label, active, onClick, count }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-colors ${
        active
          ? "bg-brand/10 border-brand/30 text-brand"
          : "bg-surface-card border-surface-border text-ink-muted hover:text-ink-primary"
      }`}
    >
      {label}
      <span
        className={`px-1.5 py-0.5 rounded-md text-[10px] font-semibold ${
          active ? "bg-brand/20 text-brand" : "bg-surface-border text-ink-muted"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function AdminPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);

  // Stats (always from full dataset)
  const total = MOCK_USERS.length;
  const pending = MOCK_USERS.filter((u) => u.status === "pending").length;
  const ongoing = MOCK_USERS.filter((u) => u.status === "ongoing").length;
  const completed = MOCK_USERS.filter((u) => u.status === "completed").length;

  // Filtered + searched rows
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return MOCK_USERS.filter((u) => {
      const matchFilter = filter === "all" || u.status === filter;
      const matchSearch =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.phone.includes(q);
      return matchFilter && matchSearch;
    });
  }, [search, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const rows = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const handleFilter = (f) => {
    setFilter(f);
    setPage(1);
  };
  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const exportCSV = () => {
    const header = "Name,Email,Phone,Status,Progress";
    const body = MOCK_USERS.map(
      (u) => `${u.name},${u.email},${u.phone},${u.status},${u.progress}%`,
    ).join("\n");
    const blob = new Blob([`${header}\n${body}`], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "users.csv";
    a.click();
  };

  return (
    <div className="flex flex-col h-dvh overflow-hidden bg-surface">
      <Header />
      <div className="flex-1 overflow-y-auto bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Page header */}
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h1 className="text-lg font-semibold text-ink-primary">
                User management
              </h1>
              <p className="text-[13px] text-ink-muted mt-0.5">
                Course enrollment overview
              </p>
            </div>
            <button
              onClick={exportCSV}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-surface-border bg-surface-card text-ink-secondary text-[13px] hover:text-ink-primary transition-colors"
            >
              <Download size={14} />
              Export CSV
            </button>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard
              label="Total users"
              value={total}
              sub="Enrolled"
              icon={Users}
              accent="default"
            />
            <StatCard
              label="Pending"
              value={pending}
              sub={`${Math.round((pending / total) * 100)}% of total`}
              icon={Clock}
              accent="amber"
            />
            <StatCard
              label="Ongoing"
              value={ongoing}
              sub={`${Math.round((ongoing / total) * 100)}% of total`}
              icon={PlayCircle}
              accent="blue"
            />
            <StatCard
              label="Completed"
              value={completed}
              sub={`${Math.round((completed / total) * 100)}% of total`}
              icon={CheckCircle2}
              accent="emerald"
            />
          </div>

          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search name, email or phone…"
                value={search}
                onChange={handleSearch}
                className="w-full pl-8 pr-3 py-2 rounded-lg border border-surface-border bg-surface-card text-[13px] text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-brand/50 transition-colors"
              />
            </div>

            {/* Status filters */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <FilterBtn
                label="All"
                active={filter === "all"}
                onClick={() => handleFilter("all")}
                count={MOCK_USERS.length}
              />
              <FilterBtn
                label="Pending"
                active={filter === "pending"}
                onClick={() => handleFilter("pending")}
                count={pending}
              />
              <FilterBtn
                label="Ongoing"
                active={filter === "ongoing"}
                onClick={() => handleFilter("ongoing")}
                count={ongoing}
              />
              <FilterBtn
                label="Completed"
                active={filter === "completed"}
                onClick={() => handleFilter("completed")}
                count={completed}
              />
            </div>
          </div>

          {/* Table */}
          <div className="card overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-surface-border">
                    {["Name", "Contact", "Status", "Progress"].map((h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 text-[11px] uppercase tracking-widest text-ink-muted font-medium bg-surface"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="text-center py-12 text-ink-muted"
                      >
                        No users match your search.
                      </td>
                    </tr>
                  ) : (
                    rows.map((user, i) => {
                      const color =
                        AVATAR_COLORS[(user.id - 1) % AVATAR_COLORS.length];
                      return (
                        <tr
                          key={user.id}
                          className="border-b border-surface-border last:border-0 hover:bg-surface-card/60 transition-colors"
                        >
                          {/* Name */}
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2.5">
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-semibold flex-shrink-0 ${color.bg} ${color.text}`}
                              >
                                {initials(user.name)}
                              </div>
                              <span className="text-ink-primary font-medium whitespace-nowrap">
                                {user.name}
                              </span>
                            </div>
                          </td>

                          {/* Contact */}
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1.5 text-ink-secondary">
                              <Mail
                                size={11}
                                className="flex-shrink-0 text-ink-muted"
                              />
                              <span className="truncate max-w-[160px]">
                                {user.email}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-ink-muted mt-0.5">
                              <Phone size={11} className="flex-shrink-0" />
                              <span>{user.phone}</span>
                            </div>
                          </td>

                          {/* Status */}
                          <td className="px-4 py-3">
                            <StatusBadge status={user.status} />
                          </td>

                          {/* Progress */}
                          <td className="px-4 py-3 min-w-[140px]">
                            <ProgressBar
                              value={user.progress}
                              status={user.status}
                            />
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-surface-border">
              <p className="text-[12px] text-ink-muted">
                {filtered.length === 0
                  ? "No results"
                  : `${Math.min((safePage - 1) * PER_PAGE + 1, filtered.length)}–${Math.min(safePage * PER_PAGE, filtered.length)} of ${filtered.length} users`}
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={safePage === 1}
                  className="p-1.5 rounded-md border border-surface-border text-ink-muted hover:text-ink-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={14} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`min-w-[28px] h-7 px-1 rounded-md text-[12px] border transition-colors ${
                        p === safePage
                          ? "bg-brand/10 border-brand/30 text-brand font-medium"
                          : "border-surface-border text-ink-muted hover:text-ink-primary"
                      }`}
                    >
                      {p}
                    </button>
                  ),
                )}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={safePage === totalPages}
                  className="p-1.5 rounded-md border border-surface-border text-ink-muted hover:text-ink-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
