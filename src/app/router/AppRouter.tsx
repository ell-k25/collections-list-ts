import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MainLayout } from "../layouts/main-layout/ui/MainLayout";
import { CollectionsPage } from "@/pages/CollectionsPage";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<CollectionsPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
