import { Skeleton } from '@/shared/ui/Skeleton';
import styles from './QuestionHeaderSkeleton.module.css';

export function QuestionHeaderSkeleton() {
  return (
    <section className={styles.header} aria-hidden="true">
      <Skeleton width={160} height={160} className={styles.image} />

      <div className={styles.info}>
        <Skeleton width="75%" height={29} />
        <div className={styles.description}>
          <Skeleton width="100%" height={15} />
          <Skeleton width="90%" height={15} />
          <Skeleton width="65%" height={15} />
        </div>
      </div>
    </section>
  );
}
