import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { MainLayout } from "../layouts/main-layout/ui/MainLayout";

import { QuestionDetailsPageSkeleton } from "@/pages/QuestionDetailsPage/ui/QuestionDetailsPageSkeleton";
import { QuestionsListPageSkeleton } from "@/pages/QuestionsListPage/ui/QuestionsListPageSkeleton";
import { HomePage } from "@/pages/HomePage/ui/HomePage";
import { CollectionsPage } from "@/pages/CollectionsPage";
import { CollectionDetailsPage } from "@/pages/CollectionDetailsPage/ui/CollectionDetailsPage";
import { LoginPage } from "@/pages/LoginPage/ui/LoginPage";
import { NotFoundPage } from "@/pages/NotFoundPage/ui/NotFoundPage";

const QuestionsListPage = lazy(() =>
  import("@/pages/QuestionsListPage/ui/QuestionsListPage").then((module) => ({
    default: module.QuestionsListPage,
  })),
);

const QuestionDetailsPage = lazy(() =>
  import("@/pages/QuestionDetailsPage/ui/QuestionDetailsPage").then(
    (module) => ({ default: module.QuestionDetailsPage }),
  ),
);

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />

        <Route path="/collections" element={<CollectionsPage />} />
        <Route
          path="/collections/:collectionId"
          element={<CollectionDetailsPage />}
        />

        <Route
          path="/questions"
          element={
            <Suspense fallback={<QuestionsListPageSkeleton />}>
              <QuestionsListPage />
            </Suspense>
          }
        />

        <Route
          path="/questions/:questionId"
          element={
            <Suspense fallback={<QuestionDetailsPageSkeleton />}>
              <QuestionDetailsPage />
            </Suspense>
          }
        />

        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export const AppRouter = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);
