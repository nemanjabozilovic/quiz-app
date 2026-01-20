import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { AdminRoute } from '@/components/auth/AdminRoute';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { QuizStartPage } from './pages/QuizStartPage';
import { QuizPage } from './pages/QuizPage';
import { QuizResultsPage } from './pages/QuizResultsPage';
import { ScoreboardPage } from './pages/ScoreboardPage';
import { AdminPage } from './pages/AdminPage';
import { AdminCategoriesPage } from './pages/AdminCategoriesPage';
import { AdminCategoryQuestionsPage } from './pages/AdminCategoryQuestionsPage';
import { AdminCreateQuestionPage } from './pages/AdminCreateQuestionPage';
import { AdminEditQuestionPage } from './pages/AdminEditQuestionPage';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      
      <Route
        path="/*"
        element={
          <AppShell>
            <Routes>
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Navigate to="/quiz/start" replace />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/quiz/start"
                element={
                  <ProtectedRoute>
                    <QuizStartPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/quiz/:attemptId"
                element={
                  <ProtectedRoute>
                    <QuizPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/quiz/results/:attemptId"
                element={
                  <ProtectedRoute>
                    <QuizResultsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/scoreboard"
                element={
                  <ProtectedRoute>
                    <ScoreboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <Navigate to="/admin/categories" replace />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/categories"
                element={
                  <AdminRoute>
                    <AdminCategoriesPage />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/categories/:category"
                element={
                  <AdminRoute>
                    <AdminCategoryQuestionsPage />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/questions/new"
                element={
                  <AdminRoute>
                    <AdminCreateQuestionPage />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/questions/:questionId/edit"
                element={
                  <AdminRoute>
                    <AdminEditQuestionPage />
                  </AdminRoute>
                }
              />
              <Route path="*" element={<Navigate to="/quiz/start" replace />} />
            </Routes>
          </AppShell>
        }
      />
    </Routes>
  );
}

