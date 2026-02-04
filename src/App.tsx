import { BrowserRouter, Route, Routes } from "react-router";

import LandingPage from "./pages/LandingPage/LandingPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import SignUpPage from "./pages/SignUpPage/SignUpPage";
import ProfileSetupPage from "./pages/ProfileSetupPage/ProfileSetupPage";
import ExpenseTrackerPage from "./pages/ExpenseTrackerPage/ExpenseTracker";
import WeeklyPlannerPage from "./pages/WeeklyPlannerPage/WeeklyPlannerPage";
import NoteListPage from "./pages/NoteListPage/NoteListPage";
import PageNotFound from "./pages/PageNotFound";
import { ProfileProvider } from "./context/ProfileContext";
import { ExpenseProvider } from "./context/ExpenseContext";
import { WeeklyPlannerProvider } from "./context/WeeklyPlannerContext";
import ArticlePage from "./pages/ArticlePage/ArticlePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<LandingPage />} />
        <Route path="signup" element={<SignUpPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route
          path="Profile-Setup"
          element={
            <ProfileProvider>
              <ProfileSetupPage />
            </ProfileProvider>
          }
        />
        <Route
          path="Expense-Tracker"
          element={
            <ExpenseProvider>
              <ExpenseTrackerPage />
            </ExpenseProvider>
          }
        />
        <Route
          path="Weekly-Planner"
          element={
            <WeeklyPlannerProvider>
              <WeeklyPlannerPage />
            </WeeklyPlannerProvider>
          }
        />
        <Route path="Note-List" element={<NoteListPage />} />
        <Route path="Articles" element={<ArticlePage />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
