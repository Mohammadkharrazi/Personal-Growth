import { BrowserRouter, Route, Routes } from "react-router";
import { lazy, Suspense } from "react";
import { ExpenseProvider } from "./context/ExpenseContext";
import { WeeklyPlannerProvider } from "./context/WeeklyPlannerContext";

const LandingPage = lazy(() => import("./pages/LandingPage/LandingPage"));

const ExpenseTrackerPage = lazy(
  () => import("./pages/ExpenseTrackerPage/ExpenseTracker"),
);
const WeeklyPlannerPage = lazy(
  () => import("./pages/WeeklyPlannerPage/WeeklyPlannerPage"),
);
const NoteListPage = lazy(() => import("./pages/NoteListPage/NoteListPage"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));
const ArticlePage = lazy(() => import("./pages/ArticlePage/ArticlePage"));
const FullPageLoader = lazy(() => import("./components/Loader/FullPageLoader"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<FullPageLoader />}>
        <Routes>
          <Route index element={<LandingPage />} />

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
      </Suspense>
    </BrowserRouter>
  );
}
