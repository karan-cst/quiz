import { useState } from "react";
import Header from "../../components/Header/Header";
import ModuleSidebar from "../../components/ModuleSidebar/ModuleSidebar";
import ModuleView from "../../components/ModuleView/ModuleView";
import { modules } from "../../data/modules";
import { useModuleProgress } from "../../hooks/useModuleProgress";

export default function QuizPage() {
  const [activeModuleId, setActiveModuleId] = useState(modules[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { markComplete, isComplete, completedCount } = useModuleProgress(
    modules.length,
  );

  const activeIndex = modules.findIndex((m) => m.id === activeModuleId);
  const activeMod = modules[activeIndex];
  const hasNextModule = activeIndex < modules.length - 1;

  const handleNextModule = () => {
    if (hasNextModule) {
      setActiveModuleId(modules[activeIndex + 1].id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSelectModule = (id) => {
    setActiveModuleId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // min-h-dvh
  //add min-h-0 in second div
  return (
    <div className="flex flex-col h-dvh overflow-hidden bg-surface">
      <Header
        completedCount={completedCount}
        totalModules={modules.length}
        activeModule={activeMod}
        onMenuToggle={() => setIsSidebarOpen((o) => !o)}
        isSidebarOpen={isSidebarOpen}
      />

      <div className="flex flex-1 overflow-hidden min-h-0">
        <ModuleSidebar
          activeModuleId={activeModuleId}
          isComplete={isComplete}
          onSelect={handleSelectModule}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          completedCount={completedCount}
          totalModules={modules.length}
        />
        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
            <ModuleView
              key={activeModuleId} // remount on module change to reset quiz state
              mod={activeMod}
              isComplete={isComplete(activeModuleId)}
              onComplete={markComplete}
              onNextModule={handleNextModule}
              hasNextModule={hasNextModule}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
