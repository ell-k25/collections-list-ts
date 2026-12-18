import { Skeleton } from "@/shared/ui/Skeleton";
import styles from "./SidebarSkeleton.module.css";

export function SidebarSkeleton() {
  return (
    <aside className={styles.sidebar} aria-hidden="true">
      {/* Поле поиска */}
      <Skeleton width="100%" height={42} className={styles.search} />

      {/* Специализации */}
      <section className={styles.filterSection}>
        <Skeleton width={110} height={16} />

        <div className={styles.options}>
          <Skeleton width={115} height={29} />
          <Skeleton width={90} height={29} />
          <Skeleton width={130} height={29} />
        </div>

        <Skeleton width={100} height={14} />
      </section>

      {/* Доступ */}
      <section className={styles.filterSection}>
        <Skeleton width={55} height={16} />

        <div className={styles.options}>
          <Skeleton width={125} height={28} />
          <Skeleton width={85} height={28} />
        </div>
      </section>
    </aside>
  );
}
