import QuizPage from "./pages/QuizPage/QuizPage";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../src/pages/LoginPage/LoginPage.jsx";
import RegisterPage from "../src/pages/RegisterPage/RegisterPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminPage from "./pages/AdminPage/AdminPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        {/* <Route path="/admin" element={<AdminPage />} /> */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requireAdmin>
              <AdminPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quiz"
          element={
            <ProtectedRoute requireTerms>
              <QuizPage />
            </ProtectedRoute>
          }
        />

        <Route path="/" element={<Navigate to="/quiz" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
