import { BrowserRouter, Route, Routes} from "react-router-dom";
import { MainLayout } from "../layouts/main-layout/ui/MainLayout";
import { CollectionsPage } from "@/pages/CollectionsPage";
import { CollectionDetailsPage } from "@/pages/CollectionDetailsPage/ui/CollectionDetailsPage";
import { QuestionDetailsPage } from "@/pages/QuestionDetailsPage/ui/QuestionDetailsPage";
import { NotFoundPage } from "@/pages/NotFoundPage/ui/NotFoundPage";
import { LoginPage } from "@/pages/LoginPage/ui/LoginPage";
import { QuestionsListPage } from "@/pages/QuestionsListPage/ui/QuestionsListPage";
import { HomePage } from "@/pages/HomePage/ui/HomePage";

function AppRoutes() {

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/collections"
          element={<CollectionsPage />}
        />

        <Route
          path="/collections/:collectionId"
          element={<CollectionDetailsPage />}
        />

        <Route path="/questions" element={<QuestionsListPage />} />

        <Route
          path="/questions/:questionId"
          element={<QuestionDetailsPage />}
        />

        <Route path="/login" element={<LoginPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};