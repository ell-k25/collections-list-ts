
import { Skeleton } from '@/shared/ui/Skeleton';
import styles from './QuestionDetailsSidebarSkeleton.module.css';

export function QuestionDetailsSidebarSkeleton() {
  return (
    <aside className={styles.sidebarCard} aria-hidden="true">
      {/* Уровень */}
      <div className={styles.section}>
        <Skeleton width={65} height={16} />

        <div className={styles.badges}>
          <div className={styles.badge}>
            <Skeleton width={55} height={14} />
            <Skeleton width={30} height={28} />
          </div>

          <div className={styles.badge}>
            <Skeleton width={75} height={14} />
            <Skeleton width={30} height={28} />
          </div>
        </div>
      </div>

      {/* Навыки */}
      <div className={styles.section}>
        <Skeleton width={65} height={16} />

        <div className={styles.tags}>
          <Skeleton width={90} height={30} />
          <Skeleton width={115} height={30} />
          <Skeleton width={75} height={30} />
          <Skeleton width={100} height={30} />
        </div>
      </div>

      {/* Ключевые слова */}
      <div className={styles.section}>
        <Skeleton width={120} height={16} />

        <div className={styles.keywords}>
          <Skeleton width={75} height={14} />
          <Skeleton width={95} height={14} />
          <Skeleton width={65} height={14} />
        </div>
      </div>

      {/* Автор */}
      <Skeleton width={140} height={15} />
    </aside>
  );
}
