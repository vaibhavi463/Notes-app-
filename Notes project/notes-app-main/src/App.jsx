import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@components/core/theme";
import { PublicShell, AppShell } from "@components/core/shell";
import { LandingPage } from "@features/landing";
import LoginPage from "@features/auth/pages/LoginPage";
import NotesPage from "@features/notes/pages/NotesPage";

import { AuthProvider, useAuth } from "@features/auth/hooks/useAuth";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return null; // later: spinner
  if (!user) return <Navigate to="/" replace />;

  return children;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <PublicShell>
                  <LandingPage />
                </PublicShell>
              }
            />

            <Route
              path="/login"
              element={
                <PublicShell>
                  <LoginPage />
                </PublicShell>
              }
            />

            <Route
              path="/app"
              element={
                <ProtectedRoute>
                  <AppShell>
                    <NotesPage />
                  </AppShell>
                </ProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
