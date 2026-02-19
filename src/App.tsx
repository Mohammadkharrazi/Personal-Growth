import { BrowserRouter, Route, Routes } from "react-router";
import { lazy, Suspense } from "react";
import { ProfileProvider } from "./context/ProfileContext";
import { ExpenseProvider } from "./context/ExpenseContext";
import { WeeklyPlannerProvider } from "./context/WeeklyPlannerContext";

const LandingPage = lazy(() => import("./pages/LandingPage/LandingPage"));
const LoginPage = lazy(() => import("./pages/LoginPage/LoginPage"));
const SignUpPage = lazy(() => import("./pages/SignUpPage/SignUpPage"));
const ProfileSetupPage = lazy(
  () => import("./pages/ProfileSetupPage/ProfileSetupPage")
);
const ExpenseTrackerPage = lazy(
  () => import("./pages/ExpenseTrackerPage/ExpenseTracker")
);
const WeeklyPlannerPage = lazy(
  () => import("./pages/WeeklyPlannerPage/WeeklyPlannerPage")
);
const NoteListPage = lazy(() => import("./pages/NoteListPage/NoteListPage"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));
const ArticlePage = lazy(() => import("./pages/ArticlePage/ArticlePage"));
const FullPageLoader = lazy(() => import("./components/Loader/FullPageLoader"));
const ProfilePage = lazy(() => import("./pages/ProfilePage/ProfilePage"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<FullPageLoader />}>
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
          <Route path="ProfilePage" element={<ProfilePage />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
