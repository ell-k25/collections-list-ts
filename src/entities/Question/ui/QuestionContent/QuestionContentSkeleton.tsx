import { Skeleton } from '@/shared/ui/Skeleton';
import styles from './QuestionContentSkeleton.module.css';

export function QuestionContentSkeleton() {
  return (
    <>
      <section className={styles.section} aria-hidden="true">
        <Skeleton width={130} height={22} />
        <div className={styles.answer}>
          <Skeleton width="100%" height={14} />
          <Skeleton width="95%" height={14} />
          <Skeleton width="80%" height={14} />
        </div>
      </section>

      <section className={styles.section} aria-hidden="true">
        <Skeleton width={170} height={22} />
        <div className={styles.answer}>
          <Skeleton width="100%" height={14} />
          <Skeleton width="100%" height={14} />
          <Skeleton width="95%" height={14} />
          <Skeleton width="90%" height={14} />
          <Skeleton width="75%" height={14} />
          <Skeleton width="60%" height={14} />
        </div>
        <Skeleton width={100} height={16} className={styles.expand} />
      </section>
    </>
  );
}
