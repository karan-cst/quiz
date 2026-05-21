import { CheckCircle2, Circle, Clock, ChevronRight } from "lucide-react";
// import { modules } from "../../data/modules";

function ModuleItem({ mod, isActive, onClick }) {
  const isComplete = mod.progress?.is_complete;
  const status = mod.progress?.quiz_status ?? "not_started";
  const attempts = mod.progress?.total_attempts ?? 0;

  return (
    <button
      onClick={() => onClick(mod.id)}
      className={`
        w-full text-left px-4 py-3 flex items-start gap-3 transition-all duration-150
        border-l-2 group relative
        ${
          isActive
            ? "bg-surface-hover border-l-brand"
            : "border-l-transparent hover:bg-surface-hover/50 hover:border-l-surface-muted"
        }
      `}
    >
      {/* Status icon */}
      <div className="flex-shrink-0 mt-0.5">
        {isComplete ? (
          <CheckCircle2 size={18} className="text-success-text" />
        ) : isActive ? (
          <div className="w-[18px] h-[18px] rounded-full bg-brand flex items-center justify-center">
            <span className="text-[9px] font-bold text-surface">{mod.id}</span>
          </div>
        ) : (
          <div className="w-[18px] h-[18px] rounded-full border border-surface-muted flex items-center justify-center">
            <span className="text-[9px] font-medium text-ink-muted">
              {mod.id}
            </span>
          </div>
        )}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-[13px] font-medium leading-snug truncate ${isActive ? "text-ink-primary" : "text-ink-secondary group-hover:text-ink-primary"}`}
        >
          {mod.title}
        </p>
        <div className="flex items-center gap-1.5 mt-1">
          <Clock size={10} className="text-ink-muted" />
          <span className="text-[11px] text-ink-muted">
            {mod.video_duration_label}
          </span>
          {isComplete && (
            <span className="ml-1 text-[10px] font-semibold text-success-text bg-success-light border border-success/20 rounded px-1.5 py-0.5">
              Done
            </span>
          )}
          {!isComplete && status === "failed" && attempts > 0 && (
            <span className="text-[10px] font-semibold text-danger-text bg-danger-light border border-danger/20 rounded px-1.5 py-0.5">
              Attempted
            </span>
          )}
          {isActive && !isComplete && (
            <span className="ml-1 text-[10px] font-semibold text-brand bg-brand/10 border border-brand/20 rounded px-1.5 py-0.5">
              Active
            </span>
          )}
        </div>
      </div>

      {isActive && (
        <ChevronRight
          size={14}
          className="text-ink-muted flex-shrink-0 mt-0.5"
        />
      )}
    </button>
  );
}

export default function ModuleSidebar({
  modules,
  activeModuleId,
  onSelect,
  isOpen,
  onClose,
  completedCount,
  totalModules,
}) {
  console.log(totalModules, completedCount);
  const progressPercent = Math.round((completedCount / totalModules) * 100);
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed lg:relative top-14 lg:top-0 left-0 h-[calc(100dvh-56px)] lg:h-full max-h-full
          w-72 bg-surface border-r border-surface-border
          flex flex-col z-20 transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Header */}
        {/* <div className="px-4 py-4 border-b border-surface-border">
          <p className="text-[10px] font-semibold text-ink-muted tracking-[1.8px] uppercase">
            Course Modules
          </p>
          <p className="text-xs text-ink-muted mt-1">
            {modules.length} modules · Safety Certification
          </p>
        </div> */}

        {/* Module list */}
        <nav className=" overflow-y-auto py-2 ">
          {modules.map((mod) => (
            <ModuleItem
              key={mod.id}
              mod={mod}
              isActive={mod.id === activeModuleId}
              onClick={onSelect}
            />
          ))}
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-surface-border">
          <p className="text-[11px] text-ink-muted text-center">
            Complete all modules to earn your certificate
          </p>
        </div>
        <div className="flex items-center gap-3  justify-center border-t border-surface-border">
          {/* Progress bar (sm+) */}
          <div className=" mt-4 xhidden sm:flex items-center gap-2">
            <div className="w-28 h-1.5 bg-surface-border rounded-full overflow-hidden">
              <div
                className="h-full bg-brand rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs text-ink-muted whitespace-nowrap font-medium">
              {completedCount}/{totalModules}
            </span>
          </div>

          {/* Badge */}
          <div className="mt-4 flex items-center gap-1.5 bg-success-light border border-success/30 text-success-text rounded-full px-2.5 py-1">
            <div className="w-1.5 h-1.5 rounded-full bg-success-text animate-pulse" />
            <span className="text-[11px] font-semibold">
              {completedCount} done
            </span>
          </div>
        </div>
        {/* <div className="mt-auto px-4 py-3 border-t border-surface-border">
          <p className="text-[11px] text-ink-muted text-center">
            Dr. Karan S Jain
          </p>
        </div> */}
      </aside>
    </>
  );
}
