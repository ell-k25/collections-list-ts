import { Skeleton } from '@/shared/ui/Skeleton';
import styles from './QuestionCardSkeleton.module.css';

export function QuestionCardSkeleton() {
  return (
    <article className={styles.card} aria-hidden="true">
      <div className={styles.question}>
        <Skeleton width="75%" height={18} />
        <Skeleton width={20} height={20} className={styles.arrow} />
      </div>
    </article>
  );
}
