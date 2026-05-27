import { Menu, X, BookOpen } from "lucide-react";
import { selectUser } from "../../store/slices/authSlice";
import { useSelector } from "react-redux";

export default function Header({
  completedCount,
  totalModules,
  activeModule,
  onMenuToggle,
  isSidebarOpen,
}) {
  const user = useSelector(selectUser);
  const progressPercent = Math.round((completedCount / totalModules) * 100);

  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-surface-border h-16 flex items-center px-4 lg:px-6">
      {/* Left — Logo + mobile hamburger */}
      <div className="flex items-center gap-3 flex-1">
        <button
          onClick={onMenuToggle}
          className="btn-icon lg:hidden"
          aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
        >
          {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        <div className="flex items-center gap-2">
          {/* <div className="w-7 h-7 rounded-lg bg-brand flex items-center justify-center flex-shrink-0">
            <BookOpen size={14} className="text-surface" />
          </div> */}
          {/* <span className="font-syne font-800 text-base tracking-tight"> */}
          {/* <span className="text-brand font-extrabold">SAFE</span>
            <span className="text-ink-primary font-bold">LEARN</span> */}

          <img src="../../../public/logo.png" width={140} alt="" />
          {/* </span> */}
        </div>
      </div>

      {/* Center — Module title (md+) */}
      <div className="hidden md:flex flex-1 justify-center">
        <p className="text-xs text-ink-muted font-medium truncate max-w-[340px]">
          {activeModule
            ? `Module ${activeModule.id}: ${activeModule.title}`
            : "Course Overview"}
        </p>
      </div>

      {/* Right — Progress */}
      {/* <div className="flex items-center gap-3 flex-1 justify-end">
        <div className="hidden sm:flex items-center gap-2">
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
        <div className="flex items-center gap-1.5 bg-success-light border border-success/30 text-success-text rounded-full px-2.5 py-1">
          <div className="w-1.5 h-1.5 rounded-full bg-success-text animate-pulse" />
          <span className="text-[11px] font-semibold">
            {completedCount} done
          </span>
        </div>
      </div> */}
      <div className="px-4 py-3 flex flex-1 justify-end">
        <div className="gird gird-col-1">
          <p className="text-[16px] font-bold text-ink-muted text-end">
            {user?.full_name}
          </p>
          <p className="text-[13px] font-semibold text-ink-muted text-end">
            {user?.email}
          </p>
        </div>
      </div>
    </header>
  );
}
