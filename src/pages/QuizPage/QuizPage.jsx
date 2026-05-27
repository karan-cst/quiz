import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../components/Header/Header";
import ModuleSidebar from "../../components/ModuleSidebar/ModuleSidebar";
import ModuleView from "../../components/ModuleView/ModuleView";
import {
  fetchModules,
  setActiveModule,
  selectModules,
  selectActiveModule,
  selectActiveModuleId,
  selectModulesLoading,
  selectCompletedCount,
  selectCourseProgress,
} from "../../store/slices/moduleSlice.js";
import { resetQuiz } from "../../store/slices/quizSlice.js";
// import { modules } from "../../data/modules";

export default function QuizPage() {
  const dispatch = useDispatch();
  const modules = useSelector(selectModules);
  const activeMod = useSelector(selectActiveModule);
  const activeModuleId = useSelector(selectActiveModuleId);
  const isLoading = useSelector(selectModulesLoading);
  const progress = useSelector(selectCourseProgress);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchModules());
  }, [dispatch]);

  const activeIndex = modules.findIndex((m) => m.id === activeModuleId);
  const hasNextModule = activeIndex < modules.length - 1;

  // const handleNextModule = () => {
  //   if (hasNextModule) {
  //     setActiveModuleId(modules[activeIndex + 1].id);
  //     window.scrollTo({ top: 0, behavior: "smooth" });
  //   }
  // };

  const handleSelectModule = (id) => {
    if (id === activeModuleId) return;
    dispatch(resetQuiz());
    dispatch(setActiveModule(id));
    setIsSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNextModule = () => {
    if (!hasNextModule) return;
    dispatch(resetQuiz());
    dispatch(setActiveModule(modules[activeIndex + 1].id));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading && modules.length === 0) {
    return (
      <div className="flex flex-col h-dvh bg-surface">
        <div className="h-14 border-b border-surface-border" />
        <div className="flex flex-1 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin" />
            <p className="text-xs text-ink-muted">Loading modules…</p>
          </div>
        </div>
      </div>
    );
  }

  // min-h-dvh
  //add min-h-0 in second div
  return (
    <div className="flex flex-col h-dvh overflow-hidden bg-surface">
      <Header
        completedCount={progress?.completed_modules}
        totalModules={modules.length}
        activeModule={activeMod}
        onMenuToggle={() => setIsSidebarOpen((o) => !o)}
        isSidebarOpen={isSidebarOpen}
      />
      {modules.length > 0 && (
        <div className="flex flex-1 overflow-hidden min-h-0">
          <ModuleSidebar
            activeModuleId={activeModuleId}
            onSelect={handleSelectModule}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
            completedCount={progress?.completed_modules}
            totalModules={modules?.length || 0}
            modules={modules}
          />
          {/* Main content */}
          <main className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3">
              <ModuleView
                key={activeModuleId} // remount on module change to reset quiz state
                mod={activeMod}
                hasNextModule={hasNextModule}
                onNextModule={handleNextModule}
              />
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
