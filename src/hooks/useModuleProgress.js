import { useState, useCallback } from "react";

export function useModuleProgress(total) {
  const [completedIds, setCompletedIds] = useState(new Set());

  const markComplete = useCallback((moduleId) => {
    setCompletedIds((prev) => new Set([...prev, moduleId]));
  }, []);

  const isComplete = useCallback(
    (moduleId) => completedIds.has(moduleId),
    [completedIds]
  );

  const completedCount = completedIds.size;
  const progressPercent = Math.round((completedCount / total) * 100);

  return { completedIds, markComplete, isComplete, completedCount, progressPercent };
}
