import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  selectIsAuthenticated,
  selectHasAcceptedTerms,
  selectUser,
} from "../store/slices/authSlice.js";

/** Spinner shown while fetchMe is in flight on app boot */
function FullPageSpinner() {
  return (
    <div className="min-h-dvh bg-surface flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-ink-muted">Loading…</p>
      </div>
    </div>
  );
}

/**
 * Wraps any route that requires the user to be logged in.
 * Optionally requires T&C acceptance too (requireTerms prop).
 *
 * Usage:
 *   <Route path="/quiz" element={<ProtectedRoute><QuizPage /></ProtectedRoute>} />
 *   <Route path="/quiz" element={<ProtectedRoute requireTerms><QuizPage /></ProtectedRoute>} />
 */
export default function ProtectedRoute({
  children,
  requireTerms = false,
  requireAdmin = false,
}) {
  const location = useLocation();
  // const isInitialized = useSelector(selectIsInitialized);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const hasAcceptedTerms = useSelector(selectHasAcceptedTerms);
  const user = useSelector(selectUser);
  // Still bootstrapping — show spinner instead of flashing login
  // if (!isInitialized) return <FullPageSpinner />;

  // Not logged in → go to login, remember where they were trying to go
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Admin-only route — non-admins go to /quiz
  if (requireAdmin && user?.role !== "admin") {
    return <Navigate to="/quiz" replace />;
  }

  // Regular user hitting /admin → redirect to /quiz
  if (!requireAdmin && user?.role === "admin") {
    return <Navigate to="/admin" replace />;
  }

  // Must accept T&C first
  // if (requireTerms && !hasAcceptedTerms) {
  //   return <Navigate to="/terms" state={{ from: location }} replace />;
  // }

  // Logged in but hasn't accepted terms → redirect to terms page
  // if (requireTerms && !hasAcceptedTerms) {
  //   return <Navigate to="/terms" state={{ from: location }} replace />;
  // }

  return children;
}
