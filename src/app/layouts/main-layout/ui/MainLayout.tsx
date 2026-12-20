import { useState } from "react";
import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";
import { Outlet, useLocation } from "react-router-dom";

import styles from "./MainLayout.module.css";

function LayoutContent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className={styles.layout}>
      <Header onToggleSidebar={toggleSidebar} />

      <main className={styles.main}>
        <Outlet
          context={{
            isSidebarOpen,
            closeSidebar,
          }}
        />
      </main>

      <Footer />
    </div>
  );
}

export function MainLayout() {
  const location = useLocation();

  return <LayoutContent key={location.pathname} />;
}